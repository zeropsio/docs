import React, { ReactNode } from 'react';

interface DropdownItemProps {
    title: ReactNode;
    children: ReactNode;
    /** Kept for the pages that set it; the folded part is laid out the same way either way. */
    wrap?: boolean;
}

/**
 * A part of a page under a name that opens it: the one design of everything that folds (see components/Fold,
 * which folds a part under its heading). A link to an address inside opens it.
 */
export function DropdownItem({ title, children }: DropdownItemProps) {
    return (
        <details className="z-fold">
            <summary>{title}</summary>
            <div className="z-fold__body">{children}</div>
        </details>
    );
}

export function Dropdown({ children }: { children: ReactNode }) {
    return <>{children}</>;
}
