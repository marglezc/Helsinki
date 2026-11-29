import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from './BlogForm'

describe('<BlogForm />', () => {
  test('calls event handler with right details when a new blog is created', async () => {
    const createBlog = vi.fn().mockResolvedValue(true)
    const user = userEvent.setup()

    const { container } = render(<BlogForm createBlog={createBlog} />)

    const titleInput = container.querySelector('input[name="Title"]')
    const authorInput = container.querySelector('input[name="Author"]')
    const urlInput = container.querySelector('input[name="Url"]')
    const sendButton = screen.getByText('create')

    await user.type(titleInput, 'Testing a form could be easier')
    await user.type(authorInput, 'Matti Luukkainen')
    await user.type(urlInput, 'https://fullstackopen.com/en/part5/testing_react_apps')
    await user.click(sendButton)

    expect(createBlog.mock.calls).toHaveLength(1)
    expect(createBlog.mock.calls[0][0]).toEqual({
      title: 'Testing a form could be easier',
      author: 'Matti Luukkainen',
      url: 'https://fullstackopen.com/en/part5/testing_react_apps'
    })
  })
})
