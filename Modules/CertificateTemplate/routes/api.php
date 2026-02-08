<?php

use Illuminate\Support\Facades\Route;
use Modules\CertificateTemplate\Http\Controllers\CertificateTemplateController;

Route::middleware(['auth:sanctum'])->prefix('v1')->group(function () {
    Route::apiResource('certificatetemplates', CertificateTemplateController::class)->names('certificatetemplate');
});
