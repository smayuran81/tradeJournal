import React, { useState, useEffect } from 'react'
import { Box, Card, CardContent, Button, Typography, Tabs, Tab, TextField, Select, MenuItem, Stack, Grid } from '@mui/material'

export default function PairAnalysis({ pair, data = {}, onSave }){
  const [tab, setTab] = useState(0)
  const [monthly, setMonthly] = useState(data.timeframes?.monthly || { trend: '', notes: '' })
  const [weekly, setWeekly] = useState(data.timeframes?.weekly || { trend: '', notes: '' })
  const [daily, setDaily] = useState(data.timeframes?.daily || { trend: '', notes: '' })
  const [bias, setBias] = useState(data.bias || '')
  const [observations, setObservations] = useState(data.observations || '')

  useEffect(() => { setMonthly(data.timeframes?.monthly || { trend: '', notes: '' }) }, [data])

  function saveAll(){
    const payload = {
      timeframes: { monthly, weekly, daily },
      bias, observations,
      updatedAt: Date.now()
    }
    onSave && onSave(payload)
  }

  const tabs = ['Summary', 'Plan']

  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            {pair}
          </Typography>
          <Button variant="contained" onClick={saveAll}>
            Save
          </Button>
        </Box>

        <Tabs value={tab} onChange={(e, v) => setTab(v)} sx={{ borderBottom: '1px solid rgba(0,0,0,0.08)', mb: 2 }}>
          {tabs.map((t, i) => (
            <Tab key={i} label={t} />
          ))}
        </Tabs>

        {tab === 0 && (
          <Stack spacing={3}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                  Monthly Trend
                </Typography>
                <Select
                  fullWidth
                  size="small"
                  value={monthly.trend}
                  onChange={e=>setMonthly(m=>({...m,trend:e.target.value}))}
                >
                  <MenuItem value="">--</MenuItem>
                  <MenuItem value="Uptrend">Uptrend</MenuItem>
                  <MenuItem value="Downtrend">Downtrend</MenuItem>
                  <MenuItem value="Ranging">Ranging</MenuItem>
                </Select>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  size="small"
                  placeholder="Notes"
                  value={monthly.notes}
                  onChange={e=>setMonthly(m=>({...m,notes:e.target.value}))}
                  sx={{ mt: 1 }}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                  Weekly Trend
                </Typography>
                <Select
                  fullWidth
                  size="small"
                  value={weekly.trend}
                  onChange={e=>setWeekly(w=>({...w,trend:e.target.value}))}
                >
                  <MenuItem value="">--</MenuItem>
                  <MenuItem value="Uptrend">Uptrend</MenuItem>
                  <MenuItem value="Downtrend">Downtrend</MenuItem>
                  <MenuItem value="Ranging">Ranging</MenuItem>
                </Select>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  size="small"
                  placeholder="Notes"
                  value={weekly.notes}
                  onChange={e=>setWeekly(w=>({...w,notes:e.target.value}))}
                  sx={{ mt: 1 }}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                  Daily Trend
                </Typography>
                <Select
                  fullWidth
                  size="small"
                  value={daily.trend}
                  onChange={e=>setDaily(d=>({...d,trend:e.target.value}))}
                >
                  <MenuItem value="">--</MenuItem>
                  <MenuItem value="Uptrend">Uptrend</MenuItem>
                  <MenuItem value="Downtrend">Downtrend</MenuItem>
                  <MenuItem value="Ranging">Ranging</MenuItem>
                </Select>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  size="small"
                  placeholder="Notes"
                  value={daily.notes}
                  onChange={e=>setDaily(d=>({...d,notes:e.target.value}))}
                  sx={{ mt: 1 }}
                />
              </Grid>
            </Grid>

            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                Bias for the Week
              </Typography>
              <Select
                fullWidth
                size="small"
                value={bias}
                onChange={e=>setBias(e.target.value)}
              >
                <MenuItem value="">--</MenuItem>
                <MenuItem value="Bullish">Bullish</MenuItem>
                <MenuItem value="Bearish">Bearish</MenuItem>
                <MenuItem value="Neutral">Neutral</MenuItem>
              </Select>
            </Box>

            <TextField
              fullWidth
              multiline
              rows={5}
              label="Notes / Observations"
              value={observations}
              onChange={e=>setObservations(e.target.value)}
              variant="outlined"
            />
          </Stack>
        )}

        {tab === 1 && (
          <Stack spacing={2}>
            <TextField
              fullWidth
              multiline
              rows={8}
              label="Trading Plan"
              placeholder="Enter your trading plan for this pair..."
              variant="outlined"
            />
          </Stack>
        )}
      </CardContent>
    </Card>
  )
}