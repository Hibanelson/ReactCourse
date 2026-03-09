import React, { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import InputAdornment from '@mui/material/InputAdornment'
import Stack from '@mui/material/Stack'
import Divider from '@mui/material/Divider'
import AddIcon from '@mui/icons-material/Add'
import SearchIcon from '@mui/icons-material/Search'
import TaskItem from './TaskItem.jsx'

const PRIORITY_OPTIONS = ['Low', 'Medium', 'High']

const PRIORITY_COLORS = {
  Low: '#66bb6a',
  Medium: '#ffb74d',
  High: '#ef5350',
}

function TaskManager() {
  const [tasks, setTasks] = useState([])
  const [newTitle, setNewTitle] = useState('')
  const [newPriority, setNewPriority] = useState('Low')
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const handleAddTask = () => {
    const trimmed = newTitle.trim()
    if (!trimmed) return

    const newTask = {
      id: uuidv4(),
      title: trimmed,
      priority: newPriority,
      completed: false,
    }

    setTasks((prev) => [...prev, newTask])
    setNewTitle('')
  }

  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const handleFilterChange = (_event, value) => {
    setFilter(value)
  }

  const filteredTasks = tasks.filter((task) => {
  if (filter === 'active' && task.completed) return false
  if (filter === 'completed' && !task.completed) return false

  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase()
    if (!task.title.toLowerCase().includes(query)) return false
  }

  return true
})

  const hasTasks = filteredTasks.length > 0

  return (
    <Paper
      elevation={4}
      sx={{
        width: 680,
        maxWidth: '90vw',
        borderRadius: 4,
        px: 5,
        pt: 4,
        pb: 5,
      }}
    >
      <Typography
        variant="h4"
        align="center"
        sx={{
          fontWeight: 700,
          color: '#1565c0',
          letterSpacing: 0.5,
          mb: 3,
        }}
      >
        Tasks Manager
      </Typography>

      <Stack
        direction="row"
        spacing={2}
        sx={{
          alignItems: 'center',
          mb: 2.5,
        }}
      >
        <TextField
          fullWidth
          size="medium"
          placeholder="What's your next move?"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          variant="outlined"
        />
        <FormControl size="medium" sx={{ minWidth: 130 }}>
          <InputLabel id="priority-label">Priority</InputLabel>
          <Select
            labelId="priority-label"
            label="Priority"
            value={newPriority}
            onChange={(e) => setNewPriority(e.target.value)}
          >
            {PRIORITY_OPTIONS.map((option) => (
              <MenuItem key={option} value={option}>
                <Box
                  component="span"
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    bgcolor: PRIORITY_COLORS[option],
                    display: 'inline-block',
                    mr: 1.2,
                  }}
                />
                {option}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button
          variant="contained"
          color="primary"
          size="medium"
          startIcon={<AddIcon />}
          onClick={handleAddTask}
          sx={{
            px: 3,
            whiteSpace: 'nowrap',
            fontWeight: 600,
          }}
        >
          ADD TASK
        </Button>
      </Stack>

      <TextField
        fullWidth
        variant="outlined"
        size="small"
        placeholder="Search your tasks..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: 'text.disabled' }} />
            </InputAdornment>
          ),
        }}
        sx={{ mb: 3 }}
      />

      <Tabs
        value={filter}
        onChange={handleFilterChange}
        centered
        textColor="primary"
        indicatorColor="primary"
        sx={{
          mb: 2.5,
          '& .MuiTab-root': {
            minWidth: 0,
            px: 3,
            fontWeight: 600,
            fontSize: 14,
          },
        }}
      >
        <Tab label="ALL" value="all" />
        <Tab label="ACTIVE" value="active" />
        <Tab label="COMPLETED" value="completed" />
      </Tabs>

      <Divider sx={{ mb: 2 }} />

      <Box>
        {hasTasks ? (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              color={PRIORITY_COLORS[task.priority]}
              onToggle={() => handleToggleTask(task.id)}
              onDelete={() => handleDeleteTask(task.id)}
            />
          ))
        ) : (
          <Typography
            variant="body2"
            align="center"
            sx={{ color: 'text.secondary', mt: 3 }}
          >
            No tasks found...
          </Typography>
        )}
      </Box>
    </Paper>
  )
}

export default TaskManager

