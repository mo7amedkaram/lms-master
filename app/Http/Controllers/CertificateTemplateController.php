<?php

namespace App\Http\Controllers;

use App\Models\CertificateTemplate;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Intervention\Image\Drivers\Imagick\Driver;
use Intervention\Image\ImageManager;

class CertificateTemplateController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'image' => 'nullable|file|mimes:png,jpg,jpeg',
            'fields' => 'required|string',
        ]);


        // Save template image
        $path = $request->file('image')->store('certificate-templates', 'public');

        // Decode fields JSON
        $fields = json_decode($request->fields, true);

        // Save in DB
        $certificateTemplate = CertificateTemplate::create([
            'image' => $request->name ?? 'Unnamed Template',
            'path' => $path,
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


        // Save certificate
        $certificateName = 'certificate_'.time().'.png';
        $certificatePath = 'certificates/'.$certificateName;
        $img->save(Storage::disk('public')->path($certificatePath));
        return back()->with('success', 'Saved');

        // return back()->with([
        //     'message' => 'Certificate template saved successfully',
        //     'data' => $certificateTemplate,
        //     'image_url' => asset('storage/'.$path),
        // ]);
    }
}
