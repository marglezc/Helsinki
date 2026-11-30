import { useState, useEffect } from 'react'
import { Routes, Route, Link, Navigate, useNavigate, useMatch } from 'react-router-dom'
import { Box, Button, Container, TextField, Typography } from '@mui/material'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import Notification from './components/Notification'
import blogService from './services/blogs'
import loginService from './services/login'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)

  const navigate = useNavigate()
  const match = useMatch('/blogs/:id')
  const matchedBlog = match
    ? blogs.find(b => b.id === match.params.id)
    : null

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  useEffect(() => {
    const fetchBlogs = async () => {
      const initialBlogs = await blogService.getAll()
      setBlogs(initialBlogs)
    }
    fetchBlogs()
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (loggedUserJSON) {
      const loggedUser = JSON.parse(loggedUserJSON)
      setUser(loggedUser)
      blogService.setToken(loggedUser.token)
    }
  }, [])

  const handleLogin = async (event) => {
    event.preventDefault()

    try {
      const loggedUser = await loginService.login({
        username,
        password
      })
      window.localStorage.setItem(
        'loggedBlogappUser', JSON.stringify(loggedUser)
      )
      blogService.setToken(loggedUser.token)
      setUser(loggedUser)
      setUsername('')
      setPassword('')
      navigate('/')
    } catch {
      showNotification('wrong username or password', 'error')
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    blogService.setToken(null)
    setUser(null)
    navigate('/')
  }

  const addBlog = async (blogObject) => {
    try {
      const createdBlog = await blogService.create(blogObject)
      setBlogs(blogs.concat(createdBlog))
      showNotification(`a new blog ${createdBlog.title} by ${createdBlog.author} added`)
      navigate('/')
      return true
    } catch (error) {
      showNotification(error.response?.data?.error || 'error creating blog', 'error')
      return false
    }
  }

  const handleLike = async (blog) => {
    try {
      const updatedBlog = await blogService.update(blog.id, {
        user: blog.user?.id || blog.user,
        likes: blog.likes + 1,
        author: blog.author,
        title: blog.title,
        url: blog.url
      })
      setBlogs(blogs.map(b => b.id === blog.id ? updatedBlog : b))
    } catch {
      showNotification('error updating likes', 'error')
    }
  }

  const handleDeleteBlog = async (blog) => {
    if (!window.confirm(`Remove blog ${blog.title} by ${blog.author}`)) {
      return
    }

    try {
      await blogService.remove(blog.id)
      setBlogs(blogs.filter(b => b.id !== blog.id))
      showNotification(`removed blog ${blog.title} by ${blog.author}`)
      navigate('/')
    } catch {
      showNotification('error deleting blog', 'error')
    }
  }

  const navStyle = {
    background: '#f0f0f0',
    padding: 8,
    marginBottom: 10
  }

  const padding = {
    paddingRight: 8
  }

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  const blogListView = (
    <div>
      {[...blogs]
        .sort((a, b) => b.likes - a.likes)
        .map(blog =>
          <div key={blog.id} style={blogStyle} className="blog">
            <Link to={`/blogs/${blog.id}`}>
              {blog.title} {blog.author}
            </Link>
          </div>
        )}
    </div>
  )

  const loginView = (
    <Box sx={{ maxWidth: 360, mt: 2 }}>
      <Typography variant="h5" component="h2" gutterBottom>
        Log in to application
      </Typography>
      <Box component="form" onSubmit={handleLogin} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          label="username"
          name="Username"
          size="small"
          value={username}
          onChange={({ target }) => setUsername(target.value)}
        />
        <TextField
          label="password"
          type="password"
          name="Password"
          size="small"
          value={password}
          onChange={({ target }) => setPassword(target.value)}
        />
        <Button type="submit" variant="contained" sx={{ alignSelf: 'flex-start' }}>
          login
        </Button>
      </Box>
    </Box>
  )

  return (
    <Container maxWidth="md">
      <div style={navStyle}>
        <Link style={padding} to="/">blogs</Link>
        {user ? (
          <span>
            <Link style={padding} to="/create">create new</Link>
            <span style={padding}>{user.name} logged in</span>
            <button onClick={handleLogout}>logout</button>
          </span>
        ) : (
          <Link style={padding} to="/login">login</Link>
        )}
      </div>

      <Typography variant="h4" component="h2" gutterBottom>
        blog app
      </Typography>
      <Notification notification={notification} />

      <Routes>
        <Route path="/" element={blogListView} />
        <Route path="/login" element={loginView} />
        <Route
          path="/create"
          element={user ? <BlogForm createBlog={addBlog} /> : <Navigate replace to="/login" />}
        />
        <Route
          path="/blogs/:id"
          element={
            <Blog
              blog={matchedBlog}
              user={user}
              handleLike={handleLike}
              handleDelete={handleDeleteBlog}
            />
          }
        />
      </Routes>
    </Container>
  )
}

export default App
