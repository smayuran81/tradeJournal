import React, { useState } from 'react'
import { Box, Card, CardContent, Button, Typography, List, ListItem, ListItemText, Grid } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'

export default function WeeklyAnalysisWizard({ pairs = [], onStart, onAddPair }){
  const [selected, setSelected] = useState([])

  function toggle(pair){
    setSelected(s => s.includes(pair) ? s.filter(x=>x!==pair) : [...s,pair])
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          Weekly Analysis Wizard
        </Typography>
        <Button
          variant="outlined"
          size="small"
          startIcon={<AddIcon />}
          onClick={() => onAddPair && onAddPair()}
        >
          Add Pair
        </Button>
      </Box>

      <Grid container spacing={2}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                Available Pairs
              </Typography>
              <List>
                {pairs.map(p => (
                  <ListItem key={p.pair} button onClick={() => toggle(p.pair)}>
                    <ListItemText 
                      primary={p.pair} 
                      secondary={`${p.bid} / ${p.ask}`}
                      sx={{ 
                        backgroundColor: selected.includes(p.pair) ? 'rgba(43, 110, 246, 0.08)' : 'transparent',
                        borderRadius: 1,
                        p: 1
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                Selected Pairs
              </Typography>
              {selected.length > 0 ? (
                <List sx={{ maxHeight: 300, overflow: 'auto', mb: 2 }}>
                  {selected.map(s => (
                    <ListItem key={s} dense>
                      <ListItemText primary={s} />
                    </ListItem>
                  ))}
                </List>
              ) : (
                <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                  No pairs selected
                </Typography>
              )}
              <Button
                variant="contained"
                fullWidth
                disabled={!selected.length}
                onClick={()=>onStart && onStart(selected)}
              >
                Start Analysis
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}