import { FC } from 'react';
import { LayoutProps } from '@/types/components';
import { cn } from '@/lib/utils';

export const ContentLayout: FC<LayoutProps> = ({
    children,
    className
}) => (
    <div className={cn(
        'px-4 md:px-16 lg:px-28',
        className
    )}>
        {children}
    </div>
);