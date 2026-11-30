import { Alert } from '@mui/material'

const Notification = ({ notification }) => {
  if (notification === null) {
    return null
  }

  return (
    <Alert severity={notification.type === 'error' ? 'error' : 'success'} sx={{ mb: 2 }}>
      {notification.message}
    </Alert>
  )
}

export default Notification
