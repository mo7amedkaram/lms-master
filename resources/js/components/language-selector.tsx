import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { usePage } from '@inertiajs/react';
import { Globe } from 'lucide-react';
import { type SharedData } from '@/types';

const languages = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
];

export function LanguageSelector() {
    const page = usePage<SharedData>();
    const currentLocale = page.props.locale || 'en';

    const changeLanguage = (locale: string) => {
        const url = new URL(window.location.href);
        const pathname = url.pathname;

        // Remove existing locale from path
        let newPath = pathname;
        if (newPath.startsWith('/en')) {
            newPath = newPath.replace(/^\/en/, '');
        } else if (newPath.startsWith('/ar')) {
            newPath = newPath.replace(/^\/ar/, '');
        }

        // Add new locale
        if (locale === 'en') {
            newPath = '/en' + newPath;
        } else {
            newPath = '/ar' + newPath;
        }

        // Handle empty path
        if (newPath === '') {
            newPath = '/';
        }

        // Ensure no double slashes
        newPath = newPath.replace(/\/+/g, '/');

        url.pathname = newPath;
        window.location.href = url.toString();
    };

    const currentLanguage = languages.find(l => l.code === currentLocale) || languages[0];

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Globe className="h-5 w-5" />
                    <span className="sr-only">Select language</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                {languages.map((language) => (
                    <DropdownMenuItem
                        key={language.code}
                        onClick={() => changeLanguage(language.code)}
                        className="flex items-center gap-2 cursor-pointer"
                    >
                        <span className={currentLocale === language.code ? 'font-medium' : ''}>
                            {language.nativeName}
                        </span>
                        <span className="text-sm text-muted-foreground ml-auto">
                            {language.code.toUpperCase()}
                        </span>
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
