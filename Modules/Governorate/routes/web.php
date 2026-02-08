<?php

use Illuminate\Support\Facades\Route;
use Modules\Governorate\Http\Controllers\GovernorateController;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::resource('governorates', GovernorateController::class)->names('governorate');
});
