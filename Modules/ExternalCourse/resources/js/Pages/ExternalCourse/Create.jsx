import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';
import { useForm } from '@inertiajs/react';
import { index, store } from '@/routes/external-course/index';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { SearchableSelect } from '@/components/ui/searchable-select';
import { Spinner } from '@/components/ui/spinner';
import InputError from '@/components/input-error';

export default function Create({ title, governorates }) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        identifier: '',
        cover: null,
        start_date: '',
        governorate_id: '',
        receipts_count: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(store.url(), {
            forceFormData: true,
            preserveScroll: true,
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
                        <Label htmlFor="receipts_count">Receipts count</Label>
                        <Input
                            id="receipts_count"
                            type="text"
                            required
                            placeholder="Enter receipts count"
                            value={data.receipts_count}
                            onChange={(e) => setData('receipts_count', e.target.value)}
                            disabled={processing}
                        />
                        <InputError message={errors.receipts_count} className="mt-2" />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="cover">Cover Image</Label>
                        <Input
                            id="cover"
                            type="file"
                            required
                            accept="image/*"
                            onChange={(e) => setData('cover', e.target.files?.[0] ?? null)}
                            disabled={processing}
                        />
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
                            Create External Course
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
