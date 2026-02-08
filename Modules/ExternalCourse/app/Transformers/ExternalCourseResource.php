<?php

namespace Modules\ExternalCourse\Transformers;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class ExternalCourseResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'identifier' => $this->identifier,
            'cover' => $this->cover ? Storage::url($this->cover) : null,
            'start_date' => $this->start_date?->format('Y-m-d'),
            'governorate_id' => $this->governorate_id,
            'governorate_name' => $this->governorate->name ?? null,
            'receipts_count' => $this->receipts_count,
            'students' => $this->whenLoaded('students', fn() => $this->students->map(fn($student) => [
                'id' => $student->id,
                'name' => $student->name,
                'name_en' => $student->getTranslation('name', 'en'),
                'name_ar' => $student->getTranslation('name', 'ar'),
                'identifier' => $student->identifier,
                'phone' => $student->phone,
            ])),
        ];
    }
}
