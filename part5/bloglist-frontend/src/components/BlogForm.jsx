import { useState } from 'react'
import { Box, Button, TextField, Typography } from '@mui/material'

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const addBlog = async (event) => {
    event.preventDefault()

    const success = await createBlog({
      title,
      author,
      url
    })

    if (success) {
      setTitle('')
      setAuthor('')
      setUrl('')
    }
  }

  return (
    <Box sx={{ maxWidth: 420, mt: 2 }}>
      <Typography variant="h5" component="h2" gutterBottom>
        create new
      </Typography>
      <Box component="form" onSubmit={addBlog} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          label="title"
          name="Title"
          size="small"
          value={title}
          onChange={({ target }) => setTitle(target.value)}
        />
        <TextField
          label="author"
          name="Author"
          size="small"
          value={author}
          onChange={({ target }) => setAuthor(target.value)}
        />
        <TextField
          label="url"
          name="Url"
          size="small"
          value={url}
          onChange={({ target }) => setUrl(target.value)}
        />
        <Button type="submit" variant="contained" sx={{ alignSelf: 'flex-start' }}>
          create
        </Button>
      </Box>
    </Box>
  )
}

export default BlogForm
