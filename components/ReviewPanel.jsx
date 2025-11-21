import React, { useState } from 'react'
import { Box, TextField, Button, Stack, Typography } from '@mui/material'

export default function ReviewPanel({ review = {}, onSave }) {
  const [notes, setNotes] = useState(review.notes || '')

  function handleSave() {
    onSave({ notes })
  }

  return (
    <Box>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        Weekly Review
      </Typography>
      <Stack spacing={2}>
        <TextField
          fullWidth
          multiline
          rows={6}
          label="Review Notes"
          value={notes}
          onChange={e => setNotes(e.target.value)}
          variant="outlined"
        />
        <Button variant="contained" onClick={handleSave}>
          Save Review
        </Button>
      </Stack>
    </Box>
  )
}