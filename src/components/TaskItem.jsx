import React from 'react'
import Box from '@mui/material/Box'
import Checkbox from '@mui/material/Checkbox'
import Typography from '@mui/material/Typography'
import IconButton from '@mui/material/IconButton'
import DeleteIcon from '@mui/icons-material/DeleteOutline'

function TaskItem({ task, color, onToggle, onDelete }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        borderLeft: `5px solid ${color}`,
        borderRadius: 1.5,
        bgcolor: '#fafafa',
        px: 1.5,
        py: 1.2,
        mb: 1.2,
        boxShadow: '0 1px 2px rgba(0,0,0,0.08)',
      }}
    >
      <Checkbox checked={task.completed} onChange={onToggle} sx={{ mr: 1 }} />
      <Box sx={{ flexGrow: 1, overflow: 'hidden' }}>
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 500,
            textDecoration: task.completed ? 'line-through' : 'none',
            textTransform: 'none',
            mb: 0.3,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {task.title}
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          Priority: {task.priority}
        </Typography>
      </Box>
      <IconButton
        edge="end"
        onClick={onDelete}
        sx={{ color: '#e53935', ml: 1 }}
        aria-label="delete task"
      >
        <DeleteIcon />
      </IconButton>
    </Box>
  )
}

export default TaskItem

