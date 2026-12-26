import { render, screen } from '@testing-library/react'
import Heading from './index'

describe('Heading component', () => {
    it.each([1, 2, 3, 4, 5, 6])('renders an h%i element', (level) => {
        render(<Heading as={`h${level}`}>Heading title</Heading>)
        expect(
            screen.getByRole('heading', { level, name: 'Heading title' })
        ).toBeInTheDocument()
    })

    it('accepts the level in upper case', () => {
        render(<Heading as="H2">Heading title</Heading>)
        expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()
    })

    it('falls back to a paragraph when the level is not valid', () => {
        render(<Heading as="h7">Heading title</Heading>)
        expect(screen.queryByRole('heading')).not.toBeInTheDocument()
        expect(screen.getByText('Heading title').tagName).toBe('P')
    })

    it('uses the size prop instead of the size for its level', () => {
        render(
            <Heading as="h1" size="h6">
                Heading title
            </Heading>
        )
        const heading = screen.getByRole('heading', { level: 1 })
        expect(heading).toHaveClass('text-sm')
        expect(heading).not.toHaveClass('text-3xl')
    })

    it('applies the provided className prop', () => {
        const className = 'custom-heading'
        render(
            <Heading as="h2" className={className}>
                Heading Text
            </Heading>
        )
        const headingElement = screen.getByRole('heading', {
            name: /heading text/i,
        })
        expect(headingElement).toHaveClass(className)
    })

    it('applies the provided colour prop', () => {
        const colour = 'red'
        render(
            <Heading as="h3" colour={colour}>
                Heading Text
            </Heading>
        )
        const headingElement = screen.getByRole('heading', {
            name: /heading text/i,
        })
        expect(headingElement).toHaveClass(`text-${colour}`)
    })

    it('applies the underline style when underline prop is true', () => {
        render(
            <Heading as="h4" underline>
                Heading Text
            </Heading>
        )
        const headingElement = screen.getByRole('heading', {
            name: /heading text/i,
        })
        expect(headingElement).toHaveClass('underline')
    })

    it('truncates the text when truncate prop is provided', () => {
        render(
            <Heading as="h6" truncate>
                Very long heading text that needs truncation
            </Heading>
        )
        const headingElement = screen.getByRole('heading', {
            name: /very long heading text that needs truncation/i,
        })
        expect(headingElement).toHaveClass('truncate')
    })

    it('highlights the specified word in the heading text', () => {
        const highlighted = 'World'
        render(
            <Heading as="h1" highlighted={highlighted}>
                Hello, World!
            </Heading>
        )
        const highlightElement = screen.getByText(highlighted)
        expect(highlightElement).toBeInTheDocument()
        expect(highlightElement).toHaveClass('bg-yellow-200')
    })

    it('highlights every match when highlightAll is true', () => {
        render(
            <Heading as="h2" highlighted="World" highlightAll>
                Hello, World, World!
            </Heading>
        )
        expect(screen.getAllByText('World')).toHaveLength(2)
    })

    it('only highlights whole words', () => {
        render(
            <Heading as="h2" highlighted="World">
                Worldwide news
            </Heading>
        )
        expect(screen.getByRole('heading').querySelector('span')).toBeNull()
    })

    it('highlights only the first match when highlightAll is false', () => {
        const highlighted = 'World'
        render(
            <Heading as="h2" highlighted={highlighted} highlightAll={false}>
                Hello, World, World!
            </Heading>
        )
        const highlightElements = screen.getAllByText(highlighted)
        expect(highlightElements).toHaveLength(1)
        expect(highlightElements[0]).toHaveClass('bg-yellow-200')
    })

    it('applies default props when not provided', () => {
        render(<Heading as="h3">Default Props</Heading>)
        const headingElement = screen.getByRole('heading', {
            name: /default props/i,
        })
        expect(headingElement).toHaveClass('text-white')
        expect(headingElement).not.toHaveClass('underline')
    })

    it('shows HTML in the text as plain text', () => {
        const html = '<img src="x" onerror="alert(1)">'
        render(<Heading as="h1">{html}</Heading>)
        const heading = screen.getByRole('heading')
        expect(heading).toHaveTextContent(html)
        expect(heading.querySelector('img')).toBeNull()
    })

    it('joins text and variables without adding commas', () => {
        const name = 'Bob'
        render(<Heading as="h1">Hello {name}</Heading>)
        expect(screen.getByRole('heading')).toHaveTextContent(/^Hello Bob$/)
    })

    it('highlights a phrase that spans text and a variable', () => {
        const name = 'Bob'
        render(
            <Heading as="h1" highlighted="Hello Bob">
                Hello {name}
            </Heading>
        )
        expect(screen.getByText('Hello Bob', { selector: 'span' })).toHaveClass(
            'bg-yellow-200'
        )
    })

    it('keeps elements passed as children', () => {
        render(
            <Heading as="h1">
                Read <a href="/docs">the docs</a>
            </Heading>
        )
        expect(screen.getByRole('link', { name: 'the docs' })).toHaveAttribute(
            'href',
            '/docs'
        )
    })

    it.each(['C++', '(beta)', '$5'])(
        'highlights %s, which has special characters',
        (highlighted) => {
            render(
                <Heading as="h1" highlighted={highlighted}>
                    {`Try ${highlighted} now`}
                </Heading>
            )
            expect(screen.getByText(highlighted)).toHaveClass('bg-yellow-200')
            expect(screen.getByRole('heading')).toHaveTextContent(
                `Try ${highlighted} now`
            )
        }
    )
})
