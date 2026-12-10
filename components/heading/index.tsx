import React from 'react';

const headingLevels = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const;
type HeadingLevel = (typeof headingLevels)[number];

const isHeadingLevel = (value: string): value is HeadingLevel =>
    (headingLevels as readonly string[]).includes(value);

// Size classes per heading level, using Tailwind utility classes
const sizeClasses: Record<HeadingLevel, string> = {
    h1: 'text-3xl md:text-4xl lg:text-5xl',
    h2: 'text-2xl md:text-3xl lg:text-4xl',
    h3: 'text-xl md:text-2xl lg:text-3xl',
    h4: 'text-lg md:text-xl',
    h5: 'text-base',
    h6: 'text-sm',
};

interface Props {
    as: string;
    children: React.ReactNode;
    className?: string;
    colour?: string;
    highlightAll?: boolean;
    highlighted?: string;
    size?: HeadingLevel;
    truncate?: boolean;
    underline?: boolean;
}

export default function Heading({
    as,
    children,
    className,
    colour = 'white',
    highlightAll = false,
    highlighted,
    size,
    truncate,
    underline = false,
    ...props
}: Props) {
    const safeHeading = as ? as.toLowerCase() : '';
    const Title: HeadingLevel | 'p' = isHeadingLevel(safeHeading) ? safeHeading : 'p';

    const sizeClass = size
        ? sizeClasses[size]
        : isHeadingLevel(safeHeading)
          ? sizeClasses[safeHeading]
          : '';

    const headingClass = `
        ${sizeClass}
        text-${colour}
        ${className || ''}
        ${underline ? 'underline' : ''}
        ${truncate ? 'truncate' : ''}
    `;

    const headingText = highlighted
        ? String(children ?? '').replace(
              new RegExp(`\\b${highlighted}\\b`, highlightAll ? 'g' : ''),
              `<span class='bg-yellow-200 font-bold'>${highlighted}</span>`
          )
        : String(children ?? '');

    // Title is an intrinsic tag name ('h1'…'p'), not a component, so
    // createElement is used rather than <Title />
    return React.createElement(Title, {
        className: headingClass,
        dangerouslySetInnerHTML: { __html: headingText },
        ...props,
    });
}
