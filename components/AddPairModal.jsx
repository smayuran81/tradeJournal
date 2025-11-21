import React, { useState } from 'react'
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, Stack } from '@mui/material'

export default function AddPairModal({ open, onClose, onAdd }) {
  const [pair, setPair] = useState('')
  const [bid, setBid] = useState('')
  const [ask, setAsk] = useState('')

  function handleAdd() {
    if (pair && bid && ask) {
      onAdd({ pair, bid, ask })
      setPair('')
      setBid('')
      setAsk('')
    }
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Add New Pair</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            fullWidth
            label="Pair"
            placeholder="e.g. EUR/USD"
            value={pair}
            onChange={e => setPair(e.target.value)}
          />
          <TextField
            fullWidth
            label="Bid"
            placeholder="e.g. 1.0923"
            value={bid}
            onChange={e => setBid(e.target.value)}
          />
          <TextField
            fullWidth
            label="Ask"
            placeholder="e.g. 1.0925"
            value={ask}
            onChange={e => setAsk(e.target.value)}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleAdd}>Add</Button>
      </DialogActions>
    </Dialog>
  )
}