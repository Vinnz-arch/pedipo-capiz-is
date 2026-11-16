<?php

use App\Http\Controllers\API\v1\AuthController;
use App\Http\Controllers\API\v1\UserAuthController;
use App\Http\Controllers\API\v1\UserController;
use App\Http\Controllers\API\v1\UserLogController;
use App\Http\Controllers\API\v1\OpportunityController;
use App\Http\Controllers\API\v1\InquiryController;
use App\Http\Controllers\API\v1\LandingPageController;
use App\Http\Controllers\API\v1\NewsController;
use App\Http\Controllers\API\v1\MunicipalityController;
use App\Http\Controllers\API\v1\MsmeAssistanceRequestController;
use App\Http\Controllers\API\v1\ComparisonController;
use App\Http\Controllers\API\v1\IndicatorController;
use App\Http\Controllers\API\v1\SourceHistoryController;
use App\Http\Controllers\API\v1\AdminManualUploadController;
use App\Http\Controllers\API\v1\AdminDashboardController;
use App\Http\Controllers\API\v1\MsmeController;
use App\Http\Controllers\API\v1\ParentOpportunityController;
use App\Http\Controllers\API\v1\NotificationController;
use App\Http\Controllers\API\v1\InvitationController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


// This is the login route
// We use 'throttle:5,1' to allow only 5 attempts per minute (Security!)
Route::post('/v1/login', [AuthController::class, 'login'])->middleware('throttle:5,1');
Route::post('/v1/user/login', [UserAuthController::class, 'login'])->middleware('throttle:5,1');

// Invitation Verification & Registration (Anti-unauthorized public endpoints)
Route::get('/v1/invitations/verify', [InvitationController::class, 'verify'])->middleware('throttle:10,1');
Route::post('/v1/invitations/register', [InvitationController::class, 'register'])->middleware('throttle:10,1');

// Public/Dashboard read endpoints
Route::get('/v1/parent-opportunities', [ParentOpportunityController::class, 'index']);
Route::get('/v1/portal/parent-opportunities', [ParentOpportunityController::class, 'publicIndex']);
Route::get('/v1/parent-opportunities/{parentOpportunity}', [ParentOpportunityController::class, 'show']);
Route::get('/v1/parent-opportunities/{id}/operators-and-production', [ParentOpportunityController::class, 'getOperatorsAndProduction']);
Route::get('/v1/portal/parent-opportunities/{id}/operators-and-production', [ParentOpportunityController::class, 'getOperatorsAndProduction']);
Route::get('/v1/parent-opportunities/{id}/operators-and-production/spreadsheet/download', [ParentOpportunityController::class, 'downloadSpreadsheet']);
Route::get('/v1/portal/parent-opportunities/{id}/operators-and-production/spreadsheet/download', [ParentOpportunityController::class, 'downloadSpreadsheet']);
Route::get('/v1/parent-opportunities/{id}/annual-reports/{fileId}/download', [ParentOpportunityController::class, 'downloadAnnualReportFile']);
Route::get('/v1/portal/parent-opportunities/{id}/annual-reports/{fileId}/download', [ParentOpportunityController::class, 'downloadAnnualReportFile']);
Route::get('/v1/parent-opportunities/{id}/documents/{documentId}/file', [ParentOpportunityController::class, 'streamDocument']);

Route::get('/v1/opportunities', [OpportunityController::class, 'index']);
Route::get('/v1/portal/opportunities', [OpportunityController::class, 'publicOpportunities']);
Route::get('/v1/opportunities/{id}/spreadsheet', [OpportunityController::class, 'getSpreadsheet']);
Route::get('/v1/opportunities/{id}/spreadsheet/download', [OpportunityController::class, 'downloadSpreadsheet']);
Route::get('/v1/portal/opportunities/{id}/spreadsheet/download', [OpportunityController::class, 'downloadSpreadsheet']);
Route::get('/v1/opportunities/{id}/documents', [OpportunityController::class, 'getDocuments']);
Route::get('/v1/opportunities/{id}/documents/{documentId}/file', [OpportunityController::class, 'streamDocument']);
Route::post('/v1/portal/inquiries', [InquiryController::class, 'store']);
Route::get('/v1/landing-settings', [LandingPageController::class, 'getSettings']);

// Public News Read
Route::get('/v1/news', [NewsController::class, 'index']);
Route::get('/v1/news/{slugOrId}', [NewsController::class, 'show']);
Route::post('/v1/news/{id}/comments', [NewsController::class, 'storeComment']);

// Public Municipalities Read
Route::get('/v1/municipalities', [MunicipalityController::class, 'index']);

// Public MSME Directory Read
Route::get('/v1/public/msmes', [MsmeController::class, 'publicIndex']);
Route::get('/v1/public/msmes/{id}', [MsmeController::class, 'publicShow']);

// Comparison Tool Routes
Route::get('/v1/comparison', [ComparisonController::class, 'index']);
Route::get('/v1/latest-updates', [ComparisonController::class, 'latestUpdates']);
Route::get('/v1/indicators', [IndicatorController::class, 'index']);
Route::get('/v1/indicators/{id}', [IndicatorController::class, 'show']);
Route::get('/v1/indicator-sources', [SourceHistoryController::class, 'sources']);
Route::get('/v1/source-history', [SourceHistoryController::class, 'history']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    Route::post('/v1/logout', [AuthController::class, 'logout']);
    Route::post('/v1/user/logout', [UserAuthController::class, 'logout']);

    // Portal User & Admin shared routes (blocked for PEDIPO Staff)
    Route::middleware('role:admin,user')->group(function () {
        // In-App Notifications
        Route::get('/v1/notifications', [NotificationController::class, 'index']);
        Route::patch('/v1/notifications/read-all', [NotificationController::class, 'markAllAsRead']);
        Route::patch('/v1/notifications/{id}/read', [NotificationController::class, 'markAsRead']);
        Route::delete('/v1/notifications/{id}', [NotificationController::class, 'destroy']);

        // Inquiries (Admin sees all, Portal User sees own)
        Route::get('/v1/inquiries', [InquiryController::class, 'index']);
        Route::post('/v1/inquiries', [InquiryController::class, 'store']);

        // MSME Assistance Requests (Admin sees all, Portal User manages own)
        Route::get('/v1/msme-requests', [MsmeAssistanceRequestController::class, 'index']);
        Route::post('/v1/msme-requests', [MsmeAssistanceRequestController::class, 'store']);
        Route::get('/v1/msme-requests/{id}', [MsmeAssistanceRequestController::class, 'show']);
        Route::put('/v1/msme-requests/{id}', [MsmeAssistanceRequestController::class, 'update']);
        Route::post('/v1/msme-requests/{id}', [MsmeAssistanceRequestController::class, 'update']); // for multipart update if needed
        Route::delete('/v1/msme-requests/{id}', [MsmeAssistanceRequestController::class, 'destroy']);
    });

    // Admin-only routes (Users management, User logs, Inquiry review/deletion)
    Route::middleware('role:admin')->group(function () {
        // Users CRUD
        Route::apiResource('/v1/users', UserController::class);
        Route::get('/v1/users/{user}/logs', [UserLogController::class, 'index']);

        // Inquiries Admin Review & Deletion
        Route::get('/v1/inquiries/{inquiry}', [InquiryController::class, 'show']);
        Route::put('/v1/inquiries/{inquiry}', [InquiryController::class, 'update']);
        Route::patch('/v1/inquiries/{inquiry}', [InquiryController::class, 'update']);
        Route::delete('/v1/inquiries/{inquiry}', [InquiryController::class, 'destroy']);
    });

    // Admin & PEDIPO Staff management routes
    Route::middleware('role:admin,staff')->group(function () {
        // Parent Opportunities CRUD & Nested Child Projects
        Route::post('/v1/parent-opportunities', [ParentOpportunityController::class, 'store']);
        Route::put('/v1/parent-opportunities/{parentOpportunity}', [ParentOpportunityController::class, 'update']);
        Route::post('/v1/parent-opportunities/{parentOpportunity}', [ParentOpportunityController::class, 'update']); // for multipart
        Route::delete('/v1/parent-opportunities/{parentOpportunity}', [ParentOpportunityController::class, 'destroy']);
        Route::post('/v1/parent-opportunities/{parentOpportunity}/projects', [ParentOpportunityController::class, 'storeChildProject']);
        Route::put('/v1/child-projects/{project}', [ParentOpportunityController::class, 'updateChildProject']);
        Route::post('/v1/child-projects/{project}', [ParentOpportunityController::class, 'updateChildProject']); // for multipart
        Route::put('/v1/child-projects/{project}/move', [ParentOpportunityController::class, 'moveChildProject']);
        Route::delete('/v1/child-projects/{project}', [ParentOpportunityController::class, 'destroyChildProject']);

        // Parent Opportunities Operators & Production Data & Documents
        Route::put('/v1/parent-opportunities/{id}/operators-and-production', [ParentOpportunityController::class, 'updateOperatorsAndProduction']);
        Route::post('/v1/parent-opportunities/{id}/operators-and-production/spreadsheet/upload', [ParentOpportunityController::class, 'uploadSpreadsheet']);
        Route::delete('/v1/parent-opportunities/{id}/operators-and-production/spreadsheet/files/{fileId}', [ParentOpportunityController::class, 'deleteSpreadsheetFile']);
        Route::delete('/v1/parent-opportunities/{id}/operators-and-production/spreadsheet', [ParentOpportunityController::class, 'deleteSpreadsheet']);
        Route::post('/v1/parent-opportunities/{id}/documents', [ParentOpportunityController::class, 'uploadDocument']);
        Route::delete('/v1/parent-opportunities/{id}/documents/{documentId}', [ParentOpportunityController::class, 'deleteDocument']);

        // Opportunities CRUD & Sync
        Route::post('/v1/opportunities/sync', [OpportunityController::class, 'syncPortal']);
        Route::post('/v1/opportunities', [OpportunityController::class, 'store']);
        Route::put('/v1/opportunities/{opportunity}', [OpportunityController::class, 'update']);
        Route::post('/v1/opportunities/{opportunity}', [OpportunityController::class, 'update']); // for multipart form-data
        Route::delete('/v1/opportunities/{opportunity}', [OpportunityController::class, 'destroy']);
        Route::put('/v1/opportunities/{id}/spreadsheet', [OpportunityController::class, 'updateSpreadsheet']);
        Route::delete('/v1/opportunities/{id}/spreadsheet', [OpportunityController::class, 'deleteSpreadsheet']);
        Route::post('/v1/opportunities/{id}/spreadsheet/upload', [OpportunityController::class, 'uploadSpreadsheet']);
        Route::post('/v1/opportunities/{id}/documents', [OpportunityController::class, 'uploadDocument']);
        Route::delete('/v1/opportunities/{id}/documents/{documentId}', [OpportunityController::class, 'deleteDocument']);

        // Landing Page CMS
        Route::put('/v1/landing-settings', [LandingPageController::class, 'updateSettings']);
        Route::post('/v1/landing-settings', [LandingPageController::class, 'updateSettings']);

        // News CRUD (Admin & Staff)
        Route::post('/v1/news', [NewsController::class, 'store']);
        Route::put('/v1/news/{id}', [NewsController::class, 'update']);
        Route::post('/v1/news/{id}', [NewsController::class, 'update']); // for multipart form-data
        Route::delete('/v1/news/{id}', [NewsController::class, 'destroy']);

        // MSME CRUD & Archive
        Route::get('/v1/msmes/dashboard-stats', [MsmeController::class, 'dashboardStats']);
        Route::apiResource('/v1/msmes', MsmeController::class);
        Route::post('/v1/msmes/{id}', [MsmeController::class, 'update']);
        Route::post('/v1/msmes/{id}/archive', [MsmeController::class, 'archive']);

        // Indicator Manual Upload (Data Entry)
        Route::post('/v1/admin/manual-upload', [AdminManualUploadController::class, 'upload']);

        // Registration Invitations Management (Admin & Staff)
        Route::get('/v1/invitations', [InvitationController::class, 'index']);
        Route::post('/v1/invitations', [InvitationController::class, 'store']);
        Route::delete('/v1/invitations/{id}', [InvitationController::class, 'revoke']);

        // Aggregated Management Dashboard
        Route::get('/v1/admin/dashboard', [AdminDashboardController::class, 'index']);
        Route::post('/v1/admin/dashboard/refresh', [AdminDashboardController::class, 'refresh']);
    });
});
