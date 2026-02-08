<?php

use Illuminate\Support\Facades\Route;
use Modules\CertificateTemplate\Http\Controllers\CertificateTemplateController;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::resource('certificate-templates', CertificateTemplateController::class)->names('certificate-template');
    Route::post(
        'certificate-templates/{certificate_template}',
        [CertificateTemplateController::class, 'update']
    )->name('certificate-template.update.post');
});
