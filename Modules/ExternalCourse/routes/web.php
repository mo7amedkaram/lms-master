<?php

use Illuminate\Support\Facades\Route;
use Modules\ExternalCourse\Http\Controllers\ExternalCourseController;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::resource('external-courses', ExternalCourseController::class)->names('external-course');
    Route::post(
        'external-courses/{external_course}',
        [ExternalCourseController::class, 'update']
    )->name('external-course.update.post');

    // Student management routes
    Route::put('external-courses/{external_course}/students/{student}', [ExternalCourseController::class, 'updateStudent'])
        ->name('external-course.students.update');
    Route::delete('external-courses/{external_course}/students/{student}', [ExternalCourseController::class, 'destroyStudent'])
        ->name('external-course.students.destroy');
});
