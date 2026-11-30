import { Box, Button, Card, CardActions, CardContent, Link, Typography } from '@mui/material'

const Blog = ({ blog, user, handleLike, handleDelete }) => {
  if (!blog) {
    return null
  }

  const canRemove = Boolean(user && blog.user && blog.user.username === user.username)

  return (
    <Card className="blog-view" variant="outlined" sx={{ mt: 2 }}>
      <CardContent>
        <Typography variant="h5" component="h2" gutterBottom>
          {blog.title} {blog.author}
        </Typography>
        <Box sx={{ mb: 1.5 }}>
          <Link href={blog.url} target="_blank" rel="noopener noreferrer">
            {blog.url}
          </Link>
        </Box>
        <Typography variant="body1" sx={{ mb: 1 }}>
          {blog.likes} likes
        </Typography>
        <Typography variant="body2" color="text.secondary">
          added by {blog.user?.name}
        </Typography>
      </CardContent>
      {(user || canRemove) && (
        <CardActions sx={{ px: 2, pb: 2 }}>
          {user && (
            <Button size="small" variant="contained" onClick={() => handleLike(blog)}>
              like
            </Button>
          )}
          {canRemove && (
            <Button size="small" variant="outlined" color="error" onClick={() => handleDelete(blog)}>
              remove
            </Button>
          )}
        </CardActions>
      )}
    </Card>
  )
}

export default Blog
