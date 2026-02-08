import AppLayout from '@/layouts/app-layout';
import { Head, Form } from '@inertiajs/react';
import { useState, useRef, useEffect } from "react";
import { Stage, Layer, Image as KonvaImage, Text } from "react-konva";
import useImage from "use-image";
import certificateTemplate, { store } from '@/routes/certificate-template';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import InputError from '@/components/input-error';
import { useForm } from '@inertiajs/react';

export default function Create({ title }) {
    const [templateSrc, setTemplateSrc] = useState(null);
    const [fields, setFields] = useState([
        { id: "student", label: "Student name", value: "Student name", x: 200, y: 150, fontSize: 30, color: "#000000", fontFamily: 'Poppins' },
        { id: "course", label: "Course name", value: "Course name", x: 200, y: 250, fontSize: 30, color: "#000000", fontFamily: 'Poppins' },
        { id: "serial", label: "Serial number", value: "Serial number", x: 200, y: 350, fontSize: 30, color: "#000000", fontFamily: 'Poppins' },
        { id: "date", label: "Date", value: "Date", x: 200, y: 450, fontSize: 30, color: "#000000", fontFamily: 'Poppins' },
        { id: "center-name", label: "Center name", value: "Center name", x: 200, y: 550, fontSize: 30, color: "#000000", fontFamily: 'Poppins' },
    ]);

    const stageRef = useRef(null);
    const [imgSize, setImgSize] = useState({ width: 0, height: 0 });
    const [name, setName] = useState('');
    const [image] = useImage(templateSrc || "");
    const { data, setData, post, processing, errors } = useForm({
        name,
        image: null,
        fields,
    });

    const handleTemplateUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setData('image', file);
        const reader = new FileReader();
        reader.onload = () => setTemplateSrc(reader.result);
        reader.readAsDataURL(file);
    };

    const handleFieldChange = (id, newValue, key) => {
        setFields((prev) =>
            prev.map((f) =>
                f.id === id
                    ? { ...f, [key]: newValue }
                    : f
            )
        );
    };


    useEffect(() => {
        setData('fields', JSON.stringify(fields));
    }, [fields]);

    useEffect(() => {
        if (image) {
            setImgSize({ width: image.width, height: image.height });
        }
    }, [image]);

    return (
        <AppLayout>
            <Head title={title} />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">{title}</h1>
                </div>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();

                        const payload = {
                            name: e.target.name.value,
                            fields: JSON.stringify(fields),
                            image: data.image,
                        };

                        console.log('payload', payload);

                        post(
                            certificateTemplate.store().url,
                            payload,
                            {
                                forceFormData: true,
                                preserveScroll: true,
                                onStart: () => console.log('Request started'),
                                onSuccess: () => console.log('Saved successfully'),
                                onError: (errors) => console.error(errors),
                                onFinish: () => console.log('Request finished'),
                            }
                        );
                    }}
                    className="flex flex-col gap-6"
                >
                    {/* name Section */}
                    <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            type="text"
                            required
                            tabIndex={0}
                            placeholder="Enter template name"
                            value={name}
                            name="name"
                            onChange={(e) => {
                                setName(e.target.value);
                                setData('name', e.target.value);
                            }}
                            disabled={processing}
                        />
                        <InputError
                            message={errors.name}
                            className="mt-2"
                        />
                    </div>
                    {/* Upload Section */}
                    <div className="space-y-2">
                        <Label htmlFor="image">Upload Template</Label>
                        <Input
                            id="image"
                            type="file"
                            required
                            tabIndex={1}
                            name="image"
                            placeholder="Upload Template"
                            accept="image/*"
                            onChange={handleTemplateUpload}
                            disabled={processing}
                        />
                        <InputError
                            message={errors.image}
                            className="mt-2"
                        />
                    </div>

                    {/* Dynamic Fields */}
                    <div className="grid grid-cols-3 gap-4">
                        {fields.map((field) => (
                            <div
                                key={field.id}
                                className="flex flex-col space-y-2 p-4 border rounded-lg"
                            >
                                <Label className="font-medium">{field.label}</Label>
                                <div className="flex items-center gap-3">
                                    <Input
                                        type="number"
                                        value={field.x}
                                        placeholder="X value"
                                        className="w-32"
                                        onChange={(e) => handleFieldChange(field.id, e.target.value, "x")}
                                        disabled={processing}
                                    />
                                    <Input
                                        type="number"
                                        value={field.y}
                                        placeholder="Y value"
                                        className="w-32"
                                        onChange={(e) => handleFieldChange(field.id, e.target.value, "y")}
                                        disabled={processing}
                                    />
                                    <Input
                                        type="number"
                                        value={field.fontSize}
                                        placeholder="Font size"
                                        className="w-32"
                                        onChange={(e) => handleFieldChange(field.id, e.target.value, "fontSize")}
                                        disabled={processing}
                                    />
                                    <Input
                                        type="color"
                                        value={field.color}
                                        placeholder="Color"
                                        className="w-32"
                                        onChange={(e) => handleFieldChange(field.id, e.target.value, "color")}
                                        disabled={processing}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Canvas Preview */}
                    {templateSrc && (
                        <div className="mt-6 mx-auto max-w-full overflow-auto rounded-lg border shadow-inner p-4">
                            <Stage
                                width={imgSize.width}
                                height={imgSize.height}
                                ref={stageRef}
                                className="mx-auto border rounded-md"
                            >
                                <Layer>
                                    <KonvaImage image={image} width={imgSize.width} height={imgSize.height} />
                                    {fields.map((field) => (
                                        <Text
                                            key={field.id}
                                            x={field.x}
                                            y={field.y}
                                            text={field.value}
                                            fontSize={field.fontSize || 20}
                                            fontFamily={field.fontFamily || 'sans-serif'}
                                            fill={field.color || "black"}
                                        />
                                    ))}
                                </Layer>
                            </Stage>
                        </div>
                    )}

                    {/* Save Button */}
                    {templateSrc && (
                        <div>
                            <Button
                                type="submit"
                                disabled={processing}
                                className="mt-2 w-full"
                            >
                                {processing && <Spinner />}
                                Save Certificate
                            </Button>
                        </div>
                    )}
                </form>
            </div>
        </AppLayout>
    );
}
