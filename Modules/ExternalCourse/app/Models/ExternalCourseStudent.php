<?php

namespace Modules\ExternalCourse\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Translatable\HasTranslations;

class ExternalCourseStudent extends Model
{
    use HasTranslations, SoftDeletes;

    public array $translatable = ['name'];

    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = ['identifier', 'image', 'phone', 'external_course_id'];
}
