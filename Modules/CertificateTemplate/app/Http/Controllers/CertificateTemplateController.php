<?php

namespace Modules\CertificateTemplate\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Modules\CertificateTemplate\Models\CertificateTemplate;
use Illuminate\Support\Facades\Storage;
use Intervention\Image\Drivers\Imagick\Driver;
use Intervention\Image\ImageManager;
use Modules\CertificateTemplate\Transformers\CertificateTemplateResource;

class CertificateTemplateController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $templates = CertificateTemplate::query()
            ->latest()
            ->paginate(12);

        // return CertificateTemplateResource::collection($templates);

        return Inertia::render('CertificateTemplate/Index', [
            'title' => 'Certificate Templates',
            'templates' => CertificateTemplateResource::collection($templates),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('CertificateTemplate/Create', [
            'title' => 'Create Certificate Template',
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name'      => 'required|string|max:255',
            'image'     => 'required|file|mimes:png,jpg,jpeg',
            'fields'    => 'required|string',
        ]);

        // dd($request->all());


        // Save template image
        $path = $request->file('image')->store('certificate-templates', 'public');

        // Decode fields JSON
        $fields = json_decode($request->fields, true);

        // Save in DB
        $certificateTemplate = CertificateTemplate::create([
            'name' => $request->name,
            'image' => $path,
            'fields' => $fields,
        ]);

        $manager = new ImageManager(new Driver);

        $img = $manager->read(Storage::disk('public')->path($path));


        // Loop through fields and write text
        foreach ($fields as $field) {
            $img->text(
                mb_convert_encoding($field['value'], 'UTF-8'),
                (int) $field['x'],
                (int) $field['y'],
                function ($font) use ($field) {
                    $fontFile = public_path('fonts/Poppins-Regular.ttf');

                    if (!is_readable($fontFile)) {
                        throw new \Exception('Font not readable: ' . $fontFile);
                    }

                    $font->file($fontFile);
                    $font->size((int) ($field['fontSize'] ?? 20));
                    $font->color($field['color'] ?? '#000000');
                    $font->align('left');
                    $font->valign('top');
                }
            );
        }


        return to_route('certificate-template.index')->with('status', 'success');
    }

    /**
     * Show the specified resource.
     */
    public function show($id)
    {
        return view('certificatetemplate::show');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($id)
    {
        $certificateTemplate = CertificateTemplate::findOrFail($id);

        return Inertia::render('CertificateTemplate/Edit', [
            'title' => 'Edit Certificate Template',
            'certificateTemplateData' => new CertificateTemplateResource($certificateTemplate)
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id) {

        $request->validate([
            'name'      => 'required|string|max:255',
            'image'     => 'nullable|file|mimes:png,jpg,jpeg',
            'fields'    => 'required|string',
        ]);

        $certificateTemplate = CertificateTemplate::findOrFail($id);


        if($request->hasFile('image') && $request->image) {
            $path = $request->file('image')->store('certificate-templates', 'public');
            $certificateTemplate->image = $path;
        }
        // Decode fields JSON
        $fields = json_decode($request->fields, true);

        $certificateTemplate->name = $request->name;
        $certificateTemplate->fields = $fields;

        $certificateTemplate->save();

        return to_route('certificate-template.index')->with('status', 'success');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id) {
        $certificateTemplate = CertificateTemplate::findOrFail($id);
        $certificateTemplate->delete();
        return to_route('certificate-template.index')->with('status', 'success');
    }
}
