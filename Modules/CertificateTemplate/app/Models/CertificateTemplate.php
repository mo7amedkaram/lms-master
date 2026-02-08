<?php

namespace Modules\CertificateTemplate\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class CertificateTemplate extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'name',
        'image',
        'fields',
    ];

    protected $casts = [
        'fields' => 'array', // automatically cast JSON to array
    ];
}
