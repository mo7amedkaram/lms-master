import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import { index, edit } from '@/routes/external-course/index';
import students from '@/routes/external-course/students';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Edit, X, Trash2, Check } from 'lucide-react';
import { useState } from 'react';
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
import InputError from '@/components/input-error';

export default function Show({ title, externalCourse, governorates }) {
    const course = externalCourse.data;
    const [editingStudent, setEditingStudent] = useState(null);

    const form = useForm({
        name_en: '',
        name_ar: '',
        phone: '',
    });

    const [filters, setFilters] = useState({
        name: '',
        identifier: '',
        phone: '',
    });

    const deleteForm = useForm();

    const filteredStudents = course.students?.filter((student) => {
        const nameMatch = !filters.name ||
            ((student.name_en && student.name_en.toLowerCase().includes(filters.name.toLowerCase())) ||
             (student.name_ar && student.name_ar.toLowerCase().includes(filters.name.toLowerCase())));
        const identifierMatch = !filters.identifier ||
            (student.identifier && student.identifier.toLowerCase().includes(filters.identifier.toLowerCase()));
        const phoneMatch = !filters.phone ||
            (student.phone && student.phone.toLowerCase().includes(filters.phone.toLowerCase()));

        return nameMatch && identifierMatch && phoneMatch;
    }) || [];

    const clearFilters = () => {
        setFilters({ name: '', identifier: '', phone: '' });
    };

    // Calculate completed vs non-completed students
    const completedStudents = course.students?.filter(
        (s) => ((s.name_en && s.name_en.trim() !== '') || (s.name_ar && s.name_ar.trim() !== '')) && s.phone && s.phone.trim() !== ''
    ) || [];
    const nonCompletedStudents = course.students?.filter(
        (s) => !((s.name_en && s.name_en.trim() !== '') || (s.name_ar && s.name_ar.trim() !== '')) || !s.phone || s.phone.trim() === ''
    ) || [];

    const startEditing = (student) => {
        setEditingStudent(student.id);
        form.setData({
            name_en: student.name_en || '',
            name_ar: student.name_ar || '',
            phone: student.phone || '',
        });
    };

    const cancelEditing = () => {
        setEditingStudent(null);
        form.reset();
    };

    const saveStudent = (studentId) => {
        form.put(students.update.url([course.id, studentId]), {
            preserveScroll: true,
            onSuccess: () => {
                setEditingStudent(null);
                form.reset();
            },
        });
    };

    const deleteStudent = (studentId) => {
        deleteForm.delete(students.destroy.url([course.id, studentId]), {
            preserveScroll: true,
        });
    };

    return (
        <AppLayout>
            <Head title={title} />
            <div className="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="outline" size="sm" asChild>
                            <Link href={index.url()}>
                                <ArrowLeft className="size-4" />
                                Back to Courses
                            </Link>
                        </Button>
                        <h1 className="text-2xl font-bold">{title}</h1>
                    </div>
                    <Button asChild>
                        <Link href={edit.url(course.id)}>
                            <Edit className="size-4" />
                            Edit Course
                        </Link>
                    </Button>
                </div>

                <div className="grid gap-6">
                    {/* Course Details Card */}
                    <div className="rounded-lg border bg-card p-6 shadow-sm">
                        <h2 className="text-lg font-semibold mb-4">Course Information</h2>
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <p className="text-sm font-medium text-muted-foreground">ID</p>
                                <p className="font-mono">{course.id}</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-sm font-medium text-muted-foreground">Identifier</p>
                                <p className="font-mono">{course.identifier}</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-sm font-medium text-muted-foreground">Name</p>
                                <p>{course.name || '-'}</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-sm font-medium text-muted-foreground">Governorate</p>
                                <p>{course.governorate_name || '-'}</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-sm font-medium text-muted-foreground">Start Date</p>
                                <p>{course.start_date || '-'}</p>
                            </div>
                            <div className="space-y-2">
                                <p className="text-sm font-medium text-muted-foreground">Receipts Count</p>
                                <p>{course.receipts_count}</p>
                            </div>
                        </div>
                    </div>

                    {/* Cover Image */}
                    {course.cover && (
                        <div className="rounded-lg border bg-card p-6 shadow-sm">
                            <h2 className="text-lg font-semibold mb-4">Cover Image</h2>
                            <img
                                src={course.cover}
                                alt={course.name}
                                className="h-64 w-auto rounded-md border object-cover"
                            />
                        </div>
                    )}

                    {/* Students Section */}
                    {course.students && course.students.length > 0 && (
                        <div className="rounded-lg border bg-card p-6 shadow-sm">
                            <h2 className="text-lg font-semibold mb-2">
                                Students
                                <span className="text-sm font-normal text-muted-foreground ml-2">
                                    ({filteredStudents.length} of {course.students.length})
                                </span>
                            </h2>
                            <div className="flex gap-4 mb-4 text-sm">
                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-green-500"></span>
                                    <span className="text-muted-foreground">Completed:</span>
                                    <span className="font-medium text-green-600">{completedStudents.length}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                                    <span className="text-muted-foreground">Non-Completed:</span>
                                    <span className="font-medium text-yellow-600">{nonCompletedStudents.length}</span>
                                </div>
                            </div>

                            {/* Filters */}
                            <div className="flex flex-wrap gap-4 mb-4">
                                <div className="flex items-center gap-2">
                                    <Input
                                        placeholder="Search by name..."
                                        value={filters.name}
                                        onChange={(e) => setFilters({ ...filters, name: e.target.value })}
                                        className="w-[200px]"
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <Input
                                        placeholder="Search by identifier..."
                                        value={filters.identifier}
                                        onChange={(e) => setFilters({ ...filters, identifier: e.target.value })}
                                        className="w-[200px]"
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <Input
                                        placeholder="Search by phone..."
                                        value={filters.phone}
                                        onChange={(e) => setFilters({ ...filters, phone: e.target.value })}
                                        className="w-[200px]"
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button onClick={clearFilters} variant="outline" size="sm">
                                        <X className="size-4" />
                                        Clear
                                    </Button>
                                </div>
                            </div>

                            <div className="rounded-md border">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b bg-muted/50">
                                            <th className="px-4 py-3 text-left font-medium">ID</th>
                                            <th className="px-4 py-3 text-left font-medium">Name (EN/AR)</th>
                                            <th className="px-4 py-3 text-left font-medium">Identifier</th>
                                            <th className="px-4 py-3 text-left font-medium">Phone</th>
                                            <th className="px-4 py-3 text-right font-medium">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredStudents.length === 0 ? (
                                            <tr>
                                                <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                                                    No students match your search criteria.
                                                </td>
                                            </tr>
                                        ) : (
                                            filteredStudents.map((student) => (
                                                <tr key={student.id} className="border-b last:border-0 hover:bg-muted/25">
                                                    <td className="px-4 py-3">{student.id}</td>
                                                    <td className="px-4 py-3">
                                                        {editingStudent === student.id ? (
                                                            <div className="flex flex-col gap-2">
                                                                <Input
                                                                    placeholder="Name (English)"
                                                                    value={form.data.name_en}
                                                                    onChange={(e) => form.setData('name_en', e.target.value)}
                                                                />
                                                                <Input
                                                                    placeholder="Name (Arabic)"
                                                                    value={form.data.name_ar}
                                                                    onChange={(e) => form.setData('name_ar', e.target.value)}
                                                                />
                                                            </div>
                                                        ) : (
                                                            <div className="flex flex-col gap-1">
                                                                {student.name_en && <span className="text-sm">{student.name_en}</span>}
                                                                {student.name_ar && <span className="text-sm font-arabic" dir="rtl">{student.name_ar}</span>}
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-3 font-mono">{student.identifier || '-'}</td>
                                                    <td className="px-4 py-3">
                                                        {editingStudent === student.id ? (
                                                            <div className="flex flex-col gap-2">
                                                                <Input
                                                                    placeholder="Phone"
                                                                    value={form.data.phone}
                                                                    onChange={(e) => form.setData('phone', e.target.value)}
                                                                />
                                                                <InputError message={form.errors.phone} />
                                                            </div>
                                                        ) : (
                                                            student.phone || '-'
                                                        )}
                                                    </td>
                                                    <td className="px-4 py-3 text-right">
                                                        {editingStudent === student.id ? (
                                                            <div className="flex items-center justify-end gap-2">
                                                                <Button
                                                                    size="sm"
                                                                    variant="outline"
                                                                    onClick={cancelEditing}
                                                                    className="transition-all duration-200 hover:scale-105"
                                                                >
                                                                    <X className="size-4" />
                                                                </Button>
                                                                <Button
                                                                    size="sm"
                                                                    onClick={() => saveStudent(student.id)}
                                                                    disabled={form.processing}
                                                                    className="transition-all duration-200 hover:scale-105"
                                                                >
                                                                    <Check className="size-4" />
                                                                </Button>
                                                            </div>
                                                        ) : (
                                                            <div className="flex items-center justify-end gap-2">
                                                                <Button
                                                                    size="sm"
                                                                    variant="outline"
                                                                    onClick={() => startEditing(student)}
                                                                    className="transition-all duration-200 hover:scale-105"
                                                                >
                                                                    <Edit className="size-4" />
                                                                </Button>
                                                                <Dialog>
                                                                    <DialogTrigger asChild>
                                                                        <Button size="sm" variant="destructive" className="transition-all duration-200 hover:scale-105">
                                                                            <Trash2 className="size-4" />
                                                                        </Button>
                                                                    </DialogTrigger>
                                                                    <DialogContent>
                                                                        <DialogHeader>
                                                                            <DialogTitle>Delete Student</DialogTitle>
                                                                            <DialogDescription>
                                                                                Are you sure you want to delete this student? This action cannot be undone.
                                                                            </DialogDescription>
                                                                        </DialogHeader>
                                                                        <DialogFooter>
                                                                            <DialogClose asChild>
                                                                                <Button variant="secondary">Cancel</Button>
                                                                            </DialogClose>
                                                                            <Button
                                                                                variant="destructive"
                                                                                onClick={() => deleteStudent(student.id)}
                                                                                disabled={deleteForm.processing}
                                                                                className="transition-all duration-200 hover:scale-105"
                                                                            >
                                                                                {deleteForm.processing ? 'Deleting...' : 'Delete'}
                                                                            </Button>
                                                                        </DialogFooter>
                                                                    </DialogContent>
                                                                </Dialog>
                                                            </div>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {(!course.students || course.students.length === 0) && (
                        <div className="rounded-lg border bg-card p-6 shadow-sm">
                            <p className="text-muted-foreground text-center">No students enrolled in this course.</p>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
