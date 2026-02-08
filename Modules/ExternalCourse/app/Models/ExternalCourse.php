<?php

namespace Modules\ExternalCourse\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Modules\Governorate\Models\Governorate;
class ExternalCourse extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'name',
        'identifier',
        'cover',
        'start_date',
        'governorate_id',
        'receipts_count',
    ];

    protected $casts = [
        'start_date' => 'date',
    ];

    public function students()
    {
        return $this->hasMany(ExternalCourseStudent::class);
    }

    public function governorate() {
        return $this->belongsTo(Governorate::class);
    }
}
