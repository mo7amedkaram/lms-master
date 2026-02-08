import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SearchableSelect } from '@/components/ui/searchable-select';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { create, edit, destroy, show } from '@/routes/external-course/index';
import { Edit, Trash2, Plus, Search, X, Eye } from 'lucide-react';

export default function Index({ title, rows, governorates, filters }) {
    const { url } = usePage();

    const form = useForm({
        governorate_id: filters.governorate_id || '',
        identifier: filters.identifier || '',
        start_date: filters.start_date || '',
    });

    const deleteForm = useForm();

    const handleFilterChange = (name, value) => {
        form.setData(name, value);
    };

    const applyFilters = () => {
        const params = new URLSearchParams();
        if (form.data.governorate_id) params.set('governorate_id', form.data.governorate_id);
        if (form.data.identifier) params.set('identifier', form.data.identifier);
        if (form.data.start_date) params.set('start_date', form.data.start_date);

        const queryString = params.toString();
        const url = queryString ? `${window.location.pathname}?${queryString}` : window.location.pathname;

        window.location.href = url;
    };

    const clearFilters = () => {
        form.reset();
        window.location.href = window.location.pathname;
    };

    const deleteCourse = (courseId) => {
        deleteForm.delete(destroy.url(courseId), {
            preserveScroll: true,
        });
    };

    return (
        <AppLayout>
            <Head title={title} />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">{title}</h1>
                    <Button asChild>
                        <Link href={create.url()}>
                            <Plus className="size-4" />
                            Create External Course
                        </Link>
                    </Button>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-4 rounded-lg border bg-card p-4 shadow-sm">
                    <div className="flex items-center gap-2">
                        <SearchableSelect
                            options={governorates}
                            value={form.data.governorate_id || ''}
                            onValueChange={(value) => handleFilterChange('governorate_id', value)}
                            placeholder="Search governorate..."
                            className="w-[200px]"
                            aria-label="Governorate"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <Input
                            placeholder="Search by identifier..."
                            value={form.data.identifier}
                            onChange={(e) => handleFilterChange('identifier', e.target.value)}
                            className="w-[200px]"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <Input
                            type="date"
                            placeholder="Start date..."
                            value={form.data.start_date}
                            onChange={(e) => handleFilterChange('start_date', e.target.value)}
                            className="w-[200px]"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <Button onClick={applyFilters} variant="default">
                            <Search className="size-4" />
                            Search
                        </Button>
                        <Button onClick={clearFilters} variant="outline">
                            <X className="size-4" />
                            Clear
                        </Button>
                    </div>
                </div>

                {rows.data.length === 0 ? (
                    <div className="rounded-lg border bg-card p-12 text-center shadow-sm">
                        <p className="text-muted-foreground">
                            No external courses found. Create your first course to get started.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Table */}
                        <div className="rounded-lg border bg-card shadow-sm overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b bg-muted/50">
                                            <th className="px-4 py-3 text-left font-medium">ID</th>
                                            <th className="px-4 py-3 text-left font-medium">Identifier</th>
                                            <th className="px-4 py-3 text-left font-medium">Name</th>
                                            <th className="px-4 py-3 text-left font-medium">Governorate</th>
                                            <th className="px-4 py-3 text-left font-medium">Start Date</th>
                                            <th className="px-4 py-3 text-left font-medium">Receipts Count</th>
                                            <th className="px-4 py-3 text-right font-medium">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {rows.data.map((course) => (
                                            <tr key={course.id} className="border-b last:border-0 hover:bg-muted/25">
                                                <td className="px-4 py-3">{course.id}</td>
                                                <td className="px-4 py-3 font-mono">{course.identifier}</td>
                                                <td className="px-4 py-3">{course.name || '-'}</td>
                                                <td className="px-4 py-3">{course.governorate_name || '-'}</td>
                                                <td className="px-4 py-3">{course.start_date || '-'}</td>
                                                <td className="px-4 py-3">{course.receipts_count}</td>
                                                <td className="px-4 py-3 text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            asChild
                                                            className="transition-all duration-200 hover:scale-105"
                                                        >
                                                            <Link href={show.url(course.id)}>
                                                                <Eye className="size-4" />
                                                            </Link>
                                                        </Button>
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            asChild
                                                            className="transition-all duration-200 hover:scale-105"
                                                        >
                                                            <Link href={edit.url(course.id)}>
                                                                <Edit className="size-4" />
                                                            </Link>
                                                        </Button>
                                                        <Dialog>
                                                            <DialogTrigger asChild>
                                                                <Button
                                                                    variant="destructive"
                                                                    size="sm"
                                                                    className="transition-all duration-200 hover:scale-105"
                                                                >
                                                                    <Trash2 className="size-4" />
                                                                </Button>
                                                            </DialogTrigger>
                                                            <DialogContent>
                                                                <DialogHeader>
                                                                    <DialogTitle>
                                                                        Are you sure you want to delete this course?
                                                                    </DialogTitle>
                                                                    <DialogDescription>
                                                                        This action cannot be undone. This will
                                                                        permanently delete the external course.
                                                                    </DialogDescription>
                                                                </DialogHeader>
                                                                <DialogFooter>
                                                                    <DialogClose asChild>
                                                                        <Button variant="secondary">Cancel</Button>
                                                                    </DialogClose>
                                                                    <Button
                                                                        variant="destructive"
                                                                        onClick={() => deleteCourse(course.id)}
                                                                        disabled={deleteForm.processing}
                                                                        className="transition-all duration-200 hover:scale-105"
                                                                    >
                                                                        {deleteForm.processing ? 'Deleting...' : 'Delete'}
                                                                    </Button>
                                                                </DialogFooter>
                                                            </DialogContent>
                                                        </Dialog>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Pagination */}
                        {rows.links && rows.links.length > 3 && (
                            <div className="flex items-center justify-center gap-2">
                                {rows.links.map((link, index) => (
                                    <Button
                                        key={index}
                                        variant={link.active ? 'default' : 'outline'}
                                        size="sm"
                                        disabled={!link.url}
                                        asChild={!!link.url}
                                    >
                                        {link.url ? (
                                            <Link href={link.url} dangerouslySetInnerHTML={{ __html: link.label }} />
                                        ) : (
                                            <span dangerouslySetInnerHTML={{ __html: link.label }} />
                                        )}
                                    </Button>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
        </AppLayout>
    );
}
