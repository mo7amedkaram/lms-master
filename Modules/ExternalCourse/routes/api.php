<?php

use Illuminate\Support\Facades\Route;
use Modules\ExternalCourse\Http\Controllers\ExternalCourseController;

Route::middleware(['auth:sanctum'])->prefix('v1')->group(function () {
    Route::apiResource('externalcourses', ExternalCourseController::class)->names('externalcourse');
});
