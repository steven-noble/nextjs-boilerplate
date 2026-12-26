import React from 'react'

const headingLevels = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const
type HeadingLevel = (typeof headingLevels)[number]

const isHeadingLevel = (value: string): value is HeadingLevel =>
    (headingLevels as readonly string[]).includes(value)

// Size classes per heading level, using Tailwind utility classes
const sizeClasses: Record<HeadingLevel, string> = {
    h1: 'text-3xl md:text-4xl lg:text-5xl',
    h2: 'text-2xl md:text-3xl lg:text-4xl',
    h3: 'text-xl md:text-2xl lg:text-3xl',
    h4: 'text-lg md:text-xl',
    h5: 'text-base',
    h6: 'text-sm',
}

const escapeRegExp = (value: string) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Wraps whole-word matches in a styled span. Builds React elements rather than
// an HTML string, so any markup in the text is shown as plain text.
const highlightText = (
    children: React.ReactNode,
    highlighted: string,
    highlightAll: boolean
): React.ReactNode[] => {
    // "Hello {name}" arrives as separate pieces: join them so a match can span both
    const nodes: React.ReactNode[] = []
    React.Children.toArray(children).forEach((child) => {
        const previous = nodes.at(-1)
        const isText = typeof child === 'string' || typeof child === 'number'
        if (isText && typeof previous === 'string') {
            nodes[nodes.length - 1] = previous + child
        } else {
            nodes.push(isText ? String(child) : child)
        }
    })

    // \b only works next to letters and digits, so it would miss terms like "C++"
    const pattern = new RegExp(`(?<!\\w)(${escapeRegExp(highlighted)})(?!\\w)`)
    let found = false

    return nodes.flatMap<React.ReactNode>((node, nodeIndex) => {
        if (typeof node !== 'string') return [node]

        // The capture group keeps the matches, which land at the odd positions
        return node.split(pattern).map((text, index) => {
            const isMatch = index % 2 === 1 && (highlightAll || !found)
            if (!isMatch) return text
            found = true
            return (
                <span
                    key={`${nodeIndex}-${index}`}
                    className="bg-yellow-200 font-bold"
                >
                    {text}
                </span>
            )
        })
    })
}

interface Props {
    as: string
    children: React.ReactNode
    className?: string
    colour?: string
    highlightAll?: boolean
    highlighted?: string
    size?: HeadingLevel
    truncate?: boolean
    underline?: boolean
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
    const safeHeading = as ? as.toLowerCase() : ''
    const Title: HeadingLevel | 'p' = isHeadingLevel(safeHeading)
        ? safeHeading
        : 'p'

    const sizeClass = size
        ? sizeClasses[size]
        : isHeadingLevel(safeHeading)
          ? sizeClasses[safeHeading]
          : ''

    const headingClass = `
        ${sizeClass}
        text-${colour}
        ${className || ''}
        ${underline ? 'underline' : ''}
        ${truncate ? 'truncate' : ''}
    `

    // Title is an intrinsic tag name ('h1'…'p'), not a component, so
    // createElement is used rather than <Title />
    return React.createElement(
        Title,
        { className: headingClass, ...props },
        highlighted
            ? highlightText(children, highlighted, highlightAll)
            : children
    )
}
