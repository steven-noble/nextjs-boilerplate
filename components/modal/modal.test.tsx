import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Modal from './index'

const setup = (isOpen = true) => {
    const onClose = vi.fn()
    const view = render(
        <Modal isOpen={isOpen} onClose={onClose} title="Delete account">
            <p>Are you sure?</p>
        </Modal>
    )
    return { user: userEvent.setup(), onClose, ...view }
}

it('renders nothing when closed', () => {
    const { container } = setup(false)
    expect(container).toBeEmptyDOMElement()
})

it('shows its title and content in a dialog when open', () => {
    setup()
    const dialog = screen.getByRole('dialog', { name: 'Delete account' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(dialog).toContainElement(screen.getByText('Are you sure?'))
})

it('closes from the close button', async () => {
    const { user, onClose } = setup()
    await user.click(screen.getByRole('button', { name: 'Close modal' }))
    expect(onClose).toHaveBeenCalledOnce()
})

it('closes when the backdrop is clicked', async () => {
    const { user, onClose } = setup()
    await user.click(screen.getByRole('dialog'))
    expect(onClose).toHaveBeenCalledOnce()
})

it('stays open when its content is clicked', async () => {
    const { user, onClose } = setup()
    await user.click(screen.getByText('Are you sure?'))
    expect(onClose).not.toHaveBeenCalled()
})

it('closes on Escape but not on other keys', async () => {
    const { user, onClose } = setup()
    await user.keyboard('a')
    expect(onClose).not.toHaveBeenCalled()
    await user.keyboard('{Escape}')
    expect(onClose).toHaveBeenCalledOnce()
})

it('ignores Escape while closed', async () => {
    const { user, onClose } = setup(false)
    await user.keyboard('{Escape}')
    expect(onClose).not.toHaveBeenCalled()
})

it('stops listening for Escape once unmounted', async () => {
    const { user, onClose, unmount } = setup()
    unmount()
    await user.keyboard('{Escape}')
    expect(onClose).not.toHaveBeenCalled()
})

it('uses ariaLabel as its accessible name when given', () => {
    render(
        <Modal isOpen onClose={() => {}} title="Title" ariaLabel="Custom name">
            Content
        </Modal>
    )
    expect(
        screen.getByRole('dialog', { name: 'Custom name' })
    ).toBeInTheDocument()
})

describe('keyboard focus', () => {
    const Page = ({ isOpen }: { isOpen: boolean }) => (
        <>
            <button type="button">Open</button>
            <Modal isOpen={isOpen} onClose={() => {}} title="Title">
                <button type="button">Confirm</button>
            </Modal>
        </>
    )

    it('moves into the dialog on opening and back again on closing', async () => {
        const user = userEvent.setup()
        const { rerender } = render(<Page isOpen={false} />)
        const opener = screen.getByRole('button', { name: 'Open' })
        await user.click(opener)

        rerender(<Page isOpen />)
        expect(screen.getByRole('dialog')).toContainElement(
            document.activeElement as HTMLElement
        )

        rerender(<Page isOpen={false} />)
        expect(opener).toHaveFocus()
    })

    it('stays inside the dialog when tabbing forwards and backwards', async () => {
        const user = userEvent.setup()
        render(<Page isOpen />)
        const close = screen.getByRole('button', { name: 'Close modal' })
        const confirm = screen.getByRole('button', { name: 'Confirm' })

        await user.tab()
        expect(close).toHaveFocus()
        await user.tab()
        expect(confirm).toHaveFocus()
        await user.tab()
        expect(close).toHaveFocus()
        await user.tab({ shift: true })
        expect(confirm).toHaveFocus()
    })

    it('goes to the last control when shift-tabbing straight after opening', async () => {
        const user = userEvent.setup()
        render(<Page isOpen />)
        await user.tab({ shift: true })
        expect(screen.getByRole('button', { name: 'Confirm' })).toHaveFocus()
    })

    it('is not taken from a field that is already focused inside', () => {
        render(
            <Modal isOpen onClose={() => {}} title="Title">
                <input aria-label="Name" autoFocus />
            </Modal>
        )
        expect(screen.getByRole('textbox', { name: 'Name' })).toHaveFocus()
    })
})
