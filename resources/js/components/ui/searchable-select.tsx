import {
    Combobox,
    ComboboxInput,
    ComboboxOption,
    ComboboxOptions,
} from '@headlessui/react';
import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/lib/utils';

type Option = {
    id: number;
    name: string | { ar?: string; en?: string };
};

function getOptionLabel(option: Option | null): string {
    if (!option) return '';
    const name = option.name;
    if (typeof name === 'string') return name;
    return name?.ar ?? name?.en ?? '';
}

export function SearchableSelect({
    options,
    value,
    onValueChange,
    placeholder = 'Search...',
    disabled = false,
    id,
    className,
    'aria-label': ariaLabel,
}: {
    options: Option[];
    value: string;
    onValueChange: (value: string) => void;
    placeholder?: string;
    disabled?: boolean;
    id?: string;
    className?: string;
    'aria-label'?: string;
}) {
    const [query, setQuery] = useState('');
    const selectedOption =
        options.find((opt) => String(opt.id) === value) ?? null;
    const filteredOptions =
        query === ''
            ? options
            : options.filter((opt) =>
                  getOptionLabel(opt)
                      .toLowerCase()
                      .includes(query.toLowerCase())
              );

    const handleChange = (option: Option | null) => {
        onValueChange(option ? String(option.id) : '');
    };

    return (
        <Combobox
            value={selectedOption}
            onChange={handleChange}
            onClose={() => setQuery('')}
            disabled={disabled}
            by="id"
            immediate
        >
            <div className="relative">
                <ComboboxInput
                    id={id}
                    aria-label={ariaLabel}
                    displayValue={(option: Option | null) =>
                        getOptionLabel(option)
                    }
                    onChange={(e) => setQuery(e.target.value)}
                    className={cn(
                        'border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 flex h-9 w-full rounded-md border bg-transparent py-2 pl-3 pr-8 text-sm shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50',
                        className
                    )}
                    placeholder={placeholder}
                />
                <ChevronDownIcon
                    className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 opacity-50"
                    aria-hidden
                />
                <ComboboxOptions
                    anchor="bottom"
                    className={cn(
                        'bg-popover text-popover-foreground z-50 max-h-60 w-[var(--input-width)] overflow-auto rounded-md border shadow-md empty:invisible'
                    )}
                >
                    {filteredOptions.map((option) => (
                        <ComboboxOption
                            key={option.id}
                            value={option}
                            className="relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none data-[focus]:bg-accent data-[focus]:text-accent-foreground"
                        >
                            {getOptionLabel(option)}
                        </ComboboxOption>
                    ))}
                </ComboboxOptions>
            </div>
        </Combobox>
    );
}
