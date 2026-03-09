import React from 'react'
import Box from '@mui/material/Box'
import './App.css'
import TaskManager from './components/TaskManager.jsx'

function App() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: '#f3f4f6',
      }}
    >
      <TaskManager />
    </Box>
  )
}

export default App
