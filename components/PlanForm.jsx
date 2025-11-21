import React, { useState } from 'react'
import { Box, TextField, Button, Stack } from '@mui/material'

export default function PlanForm({ initial = {}, onSave }) {
  const [plan, setPlan] = useState(initial.plan || '')

  function handleSave() {
    onSave({ plan })
  }

  return (
    <Box>
      <Stack spacing={2}>
        <TextField
          fullWidth
          multiline
          rows={8}
          label="Trading Plan"
          value={plan}
          onChange={e => setPlan(e.target.value)}
          variant="outlined"
        />
        <Button variant="contained" onClick={handleSave}>
          Save Plan
        </Button>
      </Stack>
    </Box>
  )
}