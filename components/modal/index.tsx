import React, { useEffect, useId, useRef } from 'react'

// Elements that can be reached with the Tab key
const focusableSelector = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
].join(',')

type ModalProps = {
    isOpen: boolean
    onClose: () => void
    title: string
    children: React.ReactNode
    ariaLabel?: string
}

const Modal: React.FC<ModalProps> = ({
    isOpen,
    onClose,
    title,
    children,
    ariaLabel,
}) => {
    const contentRef = useRef<HTMLDivElement>(null)
    const titleId = useId()

    // Move focus into the modal when it opens, and back to where it was on close
    useEffect(() => {
        const content = contentRef.current
        // Leave focus alone if something inside (e.g. an autoFocus field) has it
        if (!isOpen || !content || content.contains(document.activeElement)) {
            return
        }

        const previouslyFocused = document.activeElement
        content.focus()
        return () => {
            if (previouslyFocused instanceof HTMLElement) {
                previouslyFocused.focus()
            }
        }
    }, [isOpen])

    // Keep Tab and Shift+Tab inside the modal
    const trapFocus = (event: React.KeyboardEvent) => {
        const content = contentRef.current
        if (event.key !== 'Tab' || !content) return

        const focusable =
            content.querySelectorAll<HTMLElement>(focusableSelector)
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const active = document.activeElement

        if (event.shiftKey && (active === first || active === content)) {
            event.preventDefault()
            last.focus()
        } else if (!event.shiftKey && active === last) {
            event.preventDefault()
            first.focus()
        }
    }

    // Close modal on `Esc` key press
    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && isOpen) {
                onClose()
            }
        }
        document.addEventListener('keydown', handleEscape)
        return () => {
            document.removeEventListener('keydown', handleEscape)
        }
    }, [isOpen, onClose])

    if (!isOpen) return null

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={ariaLabel}
            aria-labelledby={ariaLabel ? undefined : titleId}
            className="fixed inset-0 flex items-center justify-center z-50 bg-black/50"
            onClick={onClose} // Close the modal when clicking outside the content
        >
            <div
                ref={contentRef}
                tabIndex={-1}
                onKeyDown={trapFocus}
                className="bg-white rounded-lg shadow-lg max-w-lg w-full p-6 relative focus:outline-hidden"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal content
            >
                <h2
                    id={titleId}
                    className="text-xl font-semibold mb-4 text-black"
                >
                    {title}
                </h2>
                <button
                    onClick={onClose}
                    aria-label="Close modal"
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
                >
                    ✕
                </button>
                <div className="modal-content">{children}</div>
            </div>
        </div>
    )
}

export default Modal
