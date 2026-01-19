import React from 'react';
import { cn } from '@/utils/helpers';

export interface RadioOption {
    value: string;
    label: string;
}

export interface RadioProps {
    label?: string;
    error?: string;
    options: RadioOption[];
    name: string;
    value?: string;
    onChange?: (value: string) => void;
    required?: boolean;
}

export const Radio: React.FC<RadioProps> = ({
    label,
    error,
    options,
    name,
    value,
    onChange,
    required,
}) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            <div className="flex gap-4">
                {options.map((option) => (
                    <label
                        key={option.value}
                        className="flex items-center gap-2 cursor-pointer"
                    >
                        <input
                            type="radio"
                            name={name}
                            value={option.value}
                            checked={value === option.value}
                            onChange={(e) => onChange?.(e.target.value)}
                            className={cn(
                                'w-4 h-4 text-primary-600 focus:ring-2 focus:ring-primary-500',
                                error && 'border-red-500'
                            )}
                        />
                        <span className="text-gray-700">{option.label}</span>
                    </label>
                ))}
            </div>
            {error && (
                <p className="mt-1 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
};

Radio.displayName = 'Radio';
