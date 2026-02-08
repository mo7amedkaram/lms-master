<?php

namespace Modules\ExternalCourse\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Modules\ExternalCourse\Models\ExternalCourse;
use Modules\ExternalCourse\Transformers\ExternalCourseResource;
use Modules\Governorate\Models\Governorate;
use Carbon\Carbon;


class ExternalCourseController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): \Inertia\Response
    {
        $query = ExternalCourse::query()
            ->with('governorate')
            ->latest();

        // Apply filters
        if ($request->has('governorate_id') && $request->governorate_id) {
            $query->where('governorate_id', $request->governorate_id);
        }

        if ($request->has('identifier') && $request->identifier) {
            $query->where('identifier', 'like', '%' . $request->identifier . '%');
        }

        if ($request->has('start_date') && $request->start_date) {
            $query->whereDate('start_date', $request->start_date);
        }

        $rows = $query->paginate(12);

        $governorates = Governorate::query()
            ->orderBy('name')
            ->get(['id', 'name']);

        return Inertia::render('ExternalCourse/Index', [
            'title' => 'External Courses',
            'rows' => ExternalCourseResource::collection($rows),
            'governorates' => $governorates,
            'filters' => [
                'governorate_id' => $request->governorate_id,
                'identifier' => $request->identifier,
                'start_date' => $request->start_date,
            ],
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(): \Inertia\Response
    {
        $governorates = Governorate::query()
            ->orderBy('id')
            ->get(['id', 'name']);

        return Inertia::render('ExternalCourse/Create', [
            'title' => 'Create External Course',
            'governorates' => $governorates,
        ]);

    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): \Illuminate\Http\RedirectResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'identifier' => 'required|string|max:255',
            'cover' => 'required|file|mimes:png,jpg,jpeg',
            'start_date' => 'required|date',
            'governorate_id' => 'required|exists:governorates,id',
            'receipts_count' => 'required|numeric|integer|min:0',
        ]);

        $path = $request->file('cover')->store('external-courses', 'public');

        $row = ExternalCourse::create([
            'name' => $request->name,
            'identifier' => $request->identifier,
            'cover' => $path,
            'start_date' => $request->start_date,
            'governorate_id' => $request->governorate_id,
            'receipts_count' => $request->receipts_count,
        ]);

        $date = Carbon::parse($row->start_date);

        $governorate_identifier = $row->governorate()->firstOrFail()->identifier;

        for($i = 1; $i <= $row->receipts_count; $i++) {
            $row->students()->create([
                'identifier'    => $row->identifier . $date->year . $date->month . $date->day . $governorate_identifier . $i
            ]);
        }

        return to_route('external-course.index')->with('status', 'success');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id): \Inertia\Response
    {
        $externalCourse = ExternalCourse::with(['governorate', 'students'])->findOrFail($id);
        $governorates = Governorate::query()
            ->orderBy('id')
            ->get(['id', 'name']);

        return Inertia::render('ExternalCourse/Show', [
            'title' => 'External Course Details',
            'externalCourse' => new ExternalCourseResource($externalCourse),
            'governorates' => $governorates,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id): \Inertia\Response
    {
        $externalCourse = ExternalCourse::findOrFail($id);
        $governorates = Governorate::query()
            ->orderBy('id')
            ->get(['id', 'name']);

        return Inertia::render('ExternalCourse/Edit', [
            'title' => 'Edit External Course',
            'externalCourse' => new ExternalCourseResource($externalCourse),
            'governorates' => $governorates,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id): \Illuminate\Http\RedirectResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'identifier' => 'required|string|max:255',
            'cover' => 'nullable|file|mimes:png,jpg,jpeg',
            'start_date' => 'required|date',
            'governorate_id' => 'required|exists:governorates,id',
        ]);

        $externalCourse = ExternalCourse::findOrFail($id);

        if ($request->hasFile('cover')) {
            $path = $request->file('cover')->store('external-courses', 'public');
            $externalCourse->cover = $path;
        }

        $externalCourse->name = $request->name;
        $externalCourse->identifier = $request->identifier;
        $externalCourse->start_date = $request->start_date;
        $externalCourse->governorate_id = $request->governorate_id;
        $externalCourse->identifier = $request->identifier;
        $externalCourse->save();

        return to_route('external-course.index')->with('status', 'success');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id): \Illuminate\Http\RedirectResponse
    {
        $externalCourse = ExternalCourse::findOrFail($id);
        $externalCourse->delete();

        return to_route('external-course.index')->with('status', 'success');
    }

    /**
     * Update the specified student in storage.
     */
    public function updateStudent(Request $request, string $external_course, string $student): \Illuminate\Http\RedirectResponse
    {
        $externalCourse = ExternalCourse::findOrFail($external_course);
        $studentModel = $externalCourse->students()->findOrFail($student);

        $request->validate([
            'name_en' => 'nullable|string|max:255',
            'name_ar' => 'nullable|string|max:255',
            'phone' => 'nullable|string|max:20',
        ]);

        $studentModel->name = [
            'en' => $request->name_en,
            'ar' => $request->name_ar,
        ];
        $studentModel->phone = $request->phone;
        $studentModel->save();

        return to_route('external-course.show', $external_course)->with('status', 'success');
    }

    /**
     * Remove the specified student from storage.
     */
    public function destroyStudent(string $external_course, string $student): \Illuminate\Http\RedirectResponse
    {
        $externalCourse = ExternalCourse::findOrFail($external_course);
        $studentModel = $externalCourse->students()->findOrFail($student);
        $studentModel->delete();

        return to_route('external-course.show', $external_course)->with('status', 'success');
    }
}
