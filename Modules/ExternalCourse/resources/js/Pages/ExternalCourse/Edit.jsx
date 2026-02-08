import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { useForm } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { index, update } from '@/routes/external-course/index';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { SearchableSelect } from '@/components/ui/searchable-select';
import { Spinner } from '@/components/ui/spinner';
import InputError from '@/components/input-error';

export default function Edit({ title, externalCourse, governorates }) {
    const course = externalCourse.data;
    const [coverPreviewUrl, setCoverPreviewUrl] = useState(null);
    const { data, setData, post, processing, errors } = useForm({
        name: course.name,
        identifier: course.identifier ?? '',
        cover: null,
        start_date: course.start_date,
        governorate_id: String(course.governorate_id),
    });

    useEffect(() => {
        if (data.cover instanceof File) {
            const url = URL.createObjectURL(data.cover);
            setCoverPreviewUrl(url);
            return () => URL.revokeObjectURL(url);
        }
        setCoverPreviewUrl(null);
    }, [data.cover]);

    const displayCoverUrl = coverPreviewUrl ?? course.cover;

    const handleSubmit = (e) => {
        e.preventDefault();
        post(update.url(course.id), {
            forceFormData: true,
            preserveScroll: true,
            transform: (formData) => ({
                ...formData,
                _method: 'PUT',
            }),
        });
    };

    return (
        <AppLayout>
            <Head title={title} />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">{title}</h1>
                </div>
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            type="text"
                            required
                            placeholder="Enter course name"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            disabled={processing}
                        />
                        <InputError message={errors.name} className="mt-2" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="identifier">Identifier</Label>
                        <Input
                            id="identifier"
                            type="text"
                            required
                            placeholder="Enter course identifier"
                            value={data.identifier}
                            onChange={(e) => setData('identifier', e.target.value)}
                            disabled={processing}
                        />
                        <InputError message={errors.identifier} className="mt-2" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="cover">Cover Image</Label>
                        {displayCoverUrl && (
                            <div className="space-y-1">
                                <p className="text-muted-foreground text-sm">
                                    {coverPreviewUrl ? 'New cover (preview)' : 'Current cover'}
                                </p>
                                <img
                                    src={displayCoverUrl}
                                    alt={course.name}
                                    className="h-40 w-auto rounded-md border object-cover"
                                />
                            </div>
                        )}
                        <Input
                            id="cover"
                            type="file"
                            accept="image/*"
                            onChange={(e) => setData('cover', e.target.files?.[0] ?? null)}
                            disabled={processing}
                        />
                        <p className="text-muted-foreground text-sm">
                            Leave empty to keep the current cover.
                        </p>
                        <InputError message={errors.cover} className="mt-2" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="start_date">Start Date</Label>
                        <Input
                            id="start_date"
                            type="date"
                            required
                            value={data.start_date}
                            onChange={(e) => setData('start_date', e.target.value)}
                            disabled={processing}
                        />
                        <InputError message={errors.start_date} className="mt-2" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="governorate_id">Governorate</Label>
                        <SearchableSelect
                            id="governorate_id"
                            options={governorates}
                            value={data.governorate_id}
                            onValueChange={(value) => setData('governorate_id', value)}
                            placeholder="Search governorate..."
                            disabled={processing}
                            aria-label="Governorate"
                        />
                        <InputError message={errors.governorate_id} className="mt-2" />
                    </div>

                    <div className="flex gap-2">
                        <Button type="submit" disabled={processing}>
                            {processing && <Spinner />}
                            Update External Course
                        </Button>
                        <Button type="button" variant="outline" asChild>
                            <Link href={index.url()}>Cancel</Link>
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
