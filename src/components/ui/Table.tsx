import type { ReactNode } from 'react';
import { cn } from '@/utils/helpers';

interface TableProps {
    children: ReactNode;
    className?: string;
}

export const Table = ({ children, className }: TableProps) => {
    return (
        <div className="w-full overflow-auto">
            <table className={cn('w-full caption-bottom text-sm', className)}>
                {children}
            </table>
        </div>
    );
};

interface TableHeaderProps {
    children: ReactNode;
    className?: string;
}

export const TableHeader = ({ children, className }: TableHeaderProps) => {
    return (
        <thead className={cn('border-b bg-gray-50', className)}>
            {children}
        </thead>
    );
};

interface TableBodyProps {
    children: ReactNode;
    className?: string;
}

export const TableBody = ({ children, className }: TableBodyProps) => {
    return (
        <tbody className={cn('divide-y divide-gray-200', className)}>
            {children}
        </tbody>
    );
};

interface TableRowProps {
    children: ReactNode;
    className?: string;
    onClick?: () => void;
}

export const TableRow = ({ children, className, onClick }: TableRowProps) => {
    return (
        <tr
            className={cn(
                'border-b transition-colors hover:bg-gray-50',
                onClick && 'cursor-pointer',
                className
            )}
            onClick={onClick}
        >
            {children}
        </tr>
    );
};

interface TableHeadProps {
    children: ReactNode;
    className?: string;
}

export const TableHead = ({ children, className }: TableHeadProps) => {
    return (
        <th
            className={cn(
                'h-12 px-4 text-left align-middle font-semibold text-gray-700',
                className
            )}
        >
            {children}
        </th>
    );
};

interface TableCellProps {
    children: ReactNode;
    className?: string;
    colSpan?: number;
}

export const TableCell = ({ children, className, colSpan }: TableCellProps) => {
    return (
        <td className={cn('p-4 align-middle', className)} colSpan={colSpan}>
            {children}
        </td>
    );
};
