<?php

namespace App\Http\Controllers\API\v1;

use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Models\Admin;
use App\Models\User;
use App\Models\UserInvitation;
use App\Models\UserLog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class InvitationController extends Controller
{
    /**
     * Resolve the frontend base URL for generating links.
     */
    private function getFrontendBaseUrl(Request $request): string
    {
        $origin = $request->header('Origin') ?: $request->header('Referer');
        if ($origin) {
            $parsed = parse_url($origin);
            if (!empty($parsed['scheme']) && !empty($parsed['host'])) {
                $port = !empty($parsed['port']) ? ':' . $parsed['port'] : '';
                return $parsed['scheme'] . '://' . $parsed['host'] . $port;
            }
        }

        return env('FRONTEND_URL', 'http://localhost:5173');
    }

    /**
     * List all generated invitations (Admin & Staff).
     */
    public function index(Request $request): JsonResponse
    {
        $status = $request->query('status', 'all');
        $perPage = (int) $request->query('per_page', 15);

        $query = UserInvitation::with('usedByUser:id,fullname,username,email')
            ->latest();

        if ($status !== 'all') {
            if ($status === 'expired') {
                $query->where('status', 'pending')->where('expires_at', '<=', now());
            } elseif ($status === 'pending') {
                $query->where('status', 'pending')->where('expires_at', '>', now());
            } else {
                $query->where('status', $status);
            }
        }

        $invitations = $query->paginate($perPage);

        $baseUrl = $this->getFrontendBaseUrl($request);

        $invitations->getCollection()->transform(function ($invitation) use ($baseUrl) {
            $invitation->registration_url = rtrim($baseUrl, '/') . '/register?token=' . $invitation->token;
            if ($invitation->status === 'pending' && $invitation->expires_at->isPast()) {
                $invitation->computed_status = 'expired';
            } else {
                $invitation->computed_status = $invitation->status;
            }
            return $invitation;
        });

        return response()->json($invitations);
    }

    /**
     * Generate a new registration invitation link (Admin & Staff).
     */
    public function store(Request $request): JsonResponse
    {
        $user = $request->user();
        $isAdmin = $user instanceof Admin;

        $validated = $request->validate([
            'email' => [
                'nullable',
                'string',
                'email',
                'max:255',
                'unique:users,email',
            ],
            'role' => [
                'required',
                'string',
                Rule::in([UserRole::USER->value, UserRole::STAFF->value]),
            ],
            'expires_in_hours' => [
                'nullable',
                'integer',
                'min:1',
                'max:720',
            ],
        ]);

        // Prevent staff from generating staff invitations
        if (!$isAdmin && $validated['role'] === UserRole::STAFF->value) {
            return response()->json([
                'message' => 'Only administrators can generate invitations for PEDIPO Staff accounts.',
            ], 403);
        }

        $expiresInHours = $validated['expires_in_hours'] ?? 48;
        $token = bin2hex(random_bytes(32)); // 64 hex characters

        $invitation = UserInvitation::create([
            'token' => $token,
            'email' => !empty($validated['email']) ? strtolower(trim($validated['email'])) : null,
            'role' => $validated['role'],
            'invited_by_type' => $isAdmin ? 'admin' : 'staff',
            'invited_by_id' => $user->id,
            'expires_at' => now()->addHours($expiresInHours),
            'status' => 'pending',
        ]);

        $baseUrl = $this->getFrontendBaseUrl($request);
        $registrationUrl = rtrim($baseUrl, '/') . '/register?token=' . $invitation->token;

        return response()->json([
            'message' => 'Registration link generated successfully.',
            'invitation' => $invitation,
            'registration_url' => $registrationUrl,
        ], 201);
    }

    /**
     * Revoke an active invitation (Admin & Staff).
     */
    public function revoke(int $id): JsonResponse
    {
        $invitation = UserInvitation::findOrFail($id);

        if ($invitation->status === 'completed') {
            return response()->json([
                'message' => 'Cannot revoke an invitation that has already been used.',
            ], 400);
        }

        $invitation->update(['status' => 'revoked']);

        return response()->json([
            'message' => 'Registration link revoked successfully.',
            'invitation' => $invitation,
        ]);
    }

    /**
     * Public verification of an invitation token.
     */
    public function verify(Request $request): JsonResponse
    {
        $token = $request->query('token');

        if (empty($token) || !is_string($token)) {
            return response()->json([
                'valid' => false,
                'message' => 'Missing registration token. Registration requires an official invitation link.',
            ], 400);
        }

        $invitation = UserInvitation::where('token', $token)->first();

        if (!$invitation) {
            return response()->json([
                'valid' => false,
                'message' => 'This registration link is invalid. Please request a new invitation link from PEDIPO.',
            ], 404);
        }

        if ($invitation->status === 'revoked') {
            return response()->json([
                'valid' => false,
                'message' => 'This registration link has been revoked by administration.',
            ], 422);
        }

        if ($invitation->used_at !== null || $invitation->status === 'completed') {
            return response()->json([
                'valid' => false,
                'message' => 'This registration link has already been used to create an account.',
            ], 422);
        }

        if ($invitation->expires_at->isPast()) {
            if ($invitation->status === 'pending') {
                $invitation->update(['status' => 'expired']);
            }

            return response()->json([
                'valid' => false,
                'message' => 'This registration link expired on ' . $invitation->expires_at->format('M d, Y h:i A') . '. Please request a new invitation link from PEDIPO.',
            ], 422);
        }

        return response()->json([
            'valid' => true,
            'email' => $invitation->email,
            'role' => $invitation->role,
            'expires_at' => $invitation->expires_at->toIso8601String(),
        ]);
    }

    /**
     * Complete user registration using a verified invitation token.
     */
    public function register(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'token' => 'required|string',
            'fullname' => 'required|string|max:255|regex:/^[a-zA-Z\s]+$/',
            'username' => 'required|string|max:255|unique:users,username',
            'email' => 'required|string|email|max:255|unique:users,email',
            'password' => 'required|string|min:8|confirmed',
        ]);

        return DB::transaction(function () use ($validated, $request) {
            $invitation = UserInvitation::where('token', $validated['token'])
                ->lockForUpdate()
                ->first();

            if (!$invitation || !$invitation->isValid()) {
                throw ValidationException::withMessages([
                    'token' => ['This registration link is invalid, expired, or has already been used.'],
                ]);
            }

            // If the invitation was issued for a specific email, enforce match
            if ($invitation->email && strtolower(trim($invitation->email)) !== strtolower(trim($validated['email']))) {
                throw ValidationException::withMessages([
                    'email' => ['This invitation was issued specifically for ' . $invitation->email . '.'],
                ]);
            }

            // Create user with the role designated by the invitation
            $user = User::create([
                'fullname' => $validated['fullname'],
                'username' => $validated['username'],
                'email' => strtolower(trim($validated['email'])),
                'password' => $validated['password'], // Hashed via model cast
                'role' => $invitation->role,
            ]);

            // Mark invitation as completed
            $invitation->update([
                'status' => 'completed',
                'used_at' => now(),
                'used_by_id' => $user->id,
            ]);

            // Log activity
            UserLog::create([
                'user_id' => $user->id,
                'action' => 'register_via_invitation',
                'ip_address' => $request->ip(),
                'user_agent' => $request->userAgent(),
            ]);

            // Issue Sanctum token
            $tokenName = $user->isStaff() ? 'staff_auth_token' : 'user_auth_token';
            $accessToken = $user->createToken($tokenName)->plainTextToken;

            return response()->json([
                'message' => 'Account created successfully! Welcome to PEDIPO Capiz.',
                'access_token' => $accessToken,
                'token_type' => 'Bearer',
                'user' => $user,
                'client' => $user, // compatibility with frontend auth handlers
            ], 201);
        });
    }
}
