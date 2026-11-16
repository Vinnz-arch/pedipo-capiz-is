<?php

namespace Tests\Feature;

use App\Enums\UserRole;
use App\Models\Admin;
use App\Models\User;
use App\Models\UserInvitation;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class UserInvitationTest extends TestCase
{
    use RefreshDatabase;

    private function createAdmin(): Admin
    {
        return Admin::create([
            'name' => 'System Admin',
            'email' => 'admin@pedipo.com',
            'password' => Hash::make('password123'),
        ]);
    }

    private function createStaff(): User
    {
        return User::create([
            'fullname' => 'Maria Staff',
            'username' => 'mariastaff',
            'email' => 'staff@pedipo.com',
            'password' => 'password123',
            'role' => UserRole::STAFF->value,
        ]);
    }

    public function test_admin_and_staff_can_generate_user_registration_links(): void
    {
        $admin = $this->createAdmin();
        Sanctum::actingAs($admin);

        // Admin creates user invitation
        $response = $this->postJson('/api/v1/invitations', [
            'email' => 'investor@example.com',
            'role' => 'user',
            'expires_in_hours' => 24,
        ]);

        $response->assertCreated()
            ->assertJsonPath('invitation.email', 'investor@example.com')
            ->assertJsonPath('invitation.role', 'user')
            ->assertJsonStructure(['invitation', 'registration_url']);

        $token = $response->json('invitation.token');
        $this->assertDatabaseHas('user_invitations', [
            'token' => $token,
            'role' => 'user',
            'status' => 'pending',
        ]);

        // Staff creates user invitation
        $staff = $this->createStaff();
        Sanctum::actingAs($staff);

        $staffResponse = $this->postJson('/api/v1/invitations', [
            'role' => 'user',
            'expires_in_hours' => 48,
        ]);

        $staffResponse->assertCreated();

        // Staff cannot generate staff invitation (privilege escalation blocked)
        $staffBlocked = $this->postJson('/api/v1/invitations', [
            'role' => 'staff',
        ]);
        $staffBlocked->assertForbidden();
    }

    public function test_admin_can_revoke_an_invitation(): void
    {
        $admin = $this->createAdmin();
        Sanctum::actingAs($admin);

        $invitation = UserInvitation::create([
            'token' => 'test-revoke-token-12345678901234567890123456789012345678901234567890',
            'role' => 'user',
            'expires_at' => now()->addDays(2),
            'status' => 'pending',
        ]);

        $response = $this->deleteJson("/api/v1/invitations/{$invitation->id}");
        $response->assertOk()
            ->assertJsonPath('invitation.status', 'revoked');

        $this->assertDatabaseHas('user_invitations', [
            'id' => $invitation->id,
            'status' => 'revoked',
        ]);
    }

    public function test_public_verification_of_invitation_tokens(): void
    {
        $validInvitation = UserInvitation::create([
            'token' => 'valid-token-1234567890123456789012345678901234567890123456789012',
            'email' => 'client@capiz.gov.ph',
            'role' => 'user',
            'expires_at' => now()->addDays(2),
            'status' => 'pending',
        ]);

        $expiredInvitation = UserInvitation::create([
            'token' => 'expired-token-12345678901234567890123456789012345678901234567890',
            'role' => 'user',
            'expires_at' => now()->subHour(),
            'status' => 'pending',
        ]);

        // Valid token verify
        $this->getJson("/api/v1/invitations/verify?token={$validInvitation->token}")
            ->assertOk()
            ->assertJsonPath('valid', true)
            ->assertJsonPath('email', 'client@capiz.gov.ph');

        // Expired token verify
        $this->getJson("/api/v1/invitations/verify?token={$expiredInvitation->token}")
            ->assertStatus(422)
            ->assertJsonPath('valid', false);

        // Non-existent token verify
        $this->getJson("/api/v1/invitations/verify?token=non-existent-token")
            ->assertStatus(404)
            ->assertJsonPath('valid', false);
    }

    public function test_user_can_register_using_valid_invitation_and_token_becomes_single_use(): void
    {
        $invitation = UserInvitation::create([
            'token' => 'unique-register-token-123456789012345678901234567890123456789012',
            'email' => 'juan@example.com',
            'role' => 'user',
            'expires_at' => now()->addDays(2),
            'status' => 'pending',
        ]);

        $payload = [
            'token' => $invitation->token,
            'fullname' => 'Juan Dela Cruz',
            'username' => 'juandelacruz',
            'email' => 'juan@example.com',
            'password' => 'SecurePass123!',
            'password_confirmation' => 'SecurePass123!',
        ];

        $response = $this->postJson('/api/v1/invitations/register', $payload);
        $response->assertCreated()
            ->assertJsonStructure(['access_token', 'user', 'message']);

        // Assert user was created
        $this->assertDatabaseHas('users', [
            'email' => 'juan@example.com',
            'username' => 'juandelacruz',
            'role' => 'user',
        ]);

        // Assert invitation was marked completed
        $this->assertDatabaseHas('user_invitations', [
            'id' => $invitation->id,
            'status' => 'completed',
        ]);

        // Second registration attempt with the same token MUST FAIL
        $retryResponse = $this->postJson('/api/v1/invitations/register', $payload);
        $retryResponse->assertStatus(422);
    }

    public function test_registration_with_mismatched_email_fails_when_invitation_is_email_bound(): void
    {
        $invitation = UserInvitation::create([
            'token' => 'targeted-email-token-1234567890123456789012345678901234567890123',
            'email' => 'intended@example.com',
            'role' => 'user',
            'expires_at' => now()->addDays(2),
            'status' => 'pending',
        ]);

        $payload = [
            'token' => $invitation->token,
            'fullname' => 'Intruder User',
            'username' => 'intruder',
            'email' => 'impostor@example.com', // Mismatched email
            'password' => 'SecurePass123!',
            'password_confirmation' => 'SecurePass123!',
        ];

        $response = $this->postJson('/api/v1/invitations/register', $payload);
        $response->assertStatus(422)
            ->assertJsonValidationErrors(['email']);
    }
}
