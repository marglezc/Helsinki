import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

describe('<Blog />', () => {
  const blog = {
    title: 'Component testing is done with react-testing-library',
    author: 'Matti Luukkainen',
    url: 'https://fullstackopen.com/en/part5/testing_react_apps',
    likes: 7,
    user: {
      username: 'mluukkai',
      name: 'Matti Luukkainen'
    }
  }

  test('renders blog info and likes to unauthenticated users without buttons', () => {
    render(<Blog blog={blog} user={null} />)

    expect(
      screen.getByText('Component testing is done with react-testing-library Matti Luukkainen')
    ).toBeDefined()
    expect(screen.getByText(blog.url)).toBeDefined()
    expect(screen.getByText(`${blog.likes} likes`)).toBeDefined()
    expect(screen.getByText(`added by ${blog.user.name}`)).toBeDefined()

    expect(screen.queryByRole('button', { name: 'like' })).toBeNull()
    expect(screen.queryByRole('button', { name: 'remove' })).toBeNull()
  })

  test('shows only like button to authenticated users who are not the creator', () => {
    const otherUser = {
      username: 'other',
      name: 'Other User'
    }

    render(<Blog blog={blog} user={otherUser} />)

    expect(screen.getByRole('button', { name: 'like' })).toBeDefined()
    expect(screen.queryByRole('button', { name: 'remove' })).toBeNull()
  })

  test('shows both like and remove buttons to the creator', () => {
    const creatorUser = {
      username: 'mluukkai',
      name: 'Matti Luukkainen'
    }

    render(<Blog blog={blog} user={creatorUser} />)

    expect(screen.getByRole('button', { name: 'like' })).toBeDefined()
    expect(screen.getByRole('button', { name: 'remove' })).toBeDefined()
  })

  test('clicking the like button twice calls event handler twice', async () => {
    const mockHandler = vi.fn()
    const creatorUser = {
      username: 'mluukkai',
      name: 'Matti Luukkainen'
    }

    render(<Blog blog={blog} user={creatorUser} handleLike={mockHandler} />)

    const user = userEvent.setup()
    const likeButton = screen.getByRole('button', { name: 'like' })
    await user.click(likeButton)
    await user.click(likeButton)

    expect(mockHandler.mock.calls).toHaveLength(2)
  })
})
