const Blog = ({ blog, user, handleLike, handleDelete }) => {
  if (!blog) {
    return null
  }

  const canRemove = Boolean(user && blog.user && blog.user.username === user.username)

  return (
    <div className="blog-view">
      <h2>
        {blog.title} {blog.author}
      </h2>
      <div>
        <a href={blog.url}>{blog.url}</a>
      </div>
      <div>
        {blog.likes} likes{' '}
        {user && (
          <button onClick={() => handleLike(blog)}>like</button>
        )}
      </div>
      <div>added by {blog.user?.name}</div>
      {canRemove && (
        <div>
          <button onClick={() => handleDelete(blog)}>remove</button>
        </div>
      )}
    </div>
  )
}

export default Blog
