import { render, screen } from '@testing-library/react'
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

  test('renders title and author, but not url or likes by default', () => {
    const { container } = render(<Blog blog={blog} />)

    const summary = container.querySelector('.blog-summary')
    expect(summary).toHaveTextContent(
      'Component testing is done with react-testing-library Matti Luukkainen'
    )

    expect(screen.queryByText(blog.url)).toBeNull()
    expect(screen.queryByText(`likes ${blog.likes}`)).toBeNull()
  })
})
