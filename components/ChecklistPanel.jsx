import React from 'react'
import { Box, Typography, FormControlLabel, Checkbox, Stack } from '@mui/material'

export default function ChecklistPanel({ plan = {}, progress = {}, onToggle }) {
  const checklist = [
    { id: 'bias', label: 'Check market bias' },
    { id: 'levels', label: 'Identify key levels' },
    { id: 'setup', label: 'Look for setup formation' },
    { id: 'risk', label: 'Calculate risk management' }
  ]

  function handleToggle(itemId) {
    const newProgress = { ...progress }
    if (!newProgress.daily) newProgress.daily = {}
    if (!newProgress.daily.Mon) newProgress.daily.Mon = {}
    
    newProgress.daily.Mon[itemId] = !newProgress.daily.Mon[itemId]
    onToggle(newProgress)
  }

  return (
    <Box>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        Daily Checklist
      </Typography>
      <Stack spacing={1}>
        {checklist.map(item => (
          <FormControlLabel
            key={item.id}
            control={
              <Checkbox
                checked={progress.daily?.Mon?.[item.id] || false}
                onChange={() => handleToggle(item.id)}
              />
            }
            label={item.label}
          />
        ))}
      </Stack>
    </Box>
  )
}