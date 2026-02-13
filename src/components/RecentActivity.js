import React from 'react';
import {
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Avatar,
  Typography,
  Chip,
} from '@mui/material';
import {
  CheckCircle,
  Error,
  HourglassEmpty,
  PlayArrow,
  CloudUpload,
} from '@mui/icons-material';
import { formatDate } from '../utils/helpers';

const RecentActivity = ({ jobs }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'COMPLETED': return <CheckCircle sx={{ color: '#2e7d32' }} />;
      case 'FAILED': return <Error sx={{ color: '#c41e3a' }} />;
      case 'PROCESSING': return <PlayArrow sx={{ color: '#ed6c02' }} />;
      default: return <HourglassEmpty sx={{ color: '#4a4a4a' }} />;
    }
  };

  if (jobs.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Avatar sx={{ bgcolor: 'rgba(196, 30, 58, 0.08)', color: '#c41e3a', width: 48, height: 48, mx: 'auto', mb: 2 }}>
          <CloudUpload />
        </Avatar>
        <Typography variant="body2" sx={{ color: '#4a4a4a' }}>
          No recent activity
        </Typography>
      </Box>
    );
  }

  return (
    <List sx={{ p: 0 }}>
      {jobs.slice(0, 5).map((job, index) => (
        <ListItem
          key={job.jobId}
          sx={{
            px: 0,
            py: 1.5,
            borderBottom: index < jobs.length - 1 ? '1px solid rgba(196, 30, 58, 0.08)' : 'none',
          }}
        >
          <ListItemIcon sx={{ minWidth: 40 }}>
            <Avatar sx={{ bgcolor: 'rgba(196, 30, 58, 0.08)', width: 36, height: 36 }}>
              {getStatusIcon(job.status)}
            </Avatar>
          </ListItemIcon>
          <ListItemText
            primary={
              <Typography variant="body2" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
                {job.fileName}
              </Typography>
            }
            secondary={
              <Typography variant="caption" sx={{ color: '#4a4a4a' }}>
                {job.status} • {job.processedRows || 0} rows
              </Typography>
            }
          />
          <Chip
            label={job.status}
            size="small"
            sx={{
              bgcolor: job.status === 'COMPLETED' ? 'rgba(46, 125, 50, 0.08)' :
                       job.status === 'FAILED' ? 'rgba(196, 30, 58, 0.08)' :
                       job.status === 'PROCESSING' ? 'rgba(237, 108, 2, 0.08)' : 'rgba(196, 30, 58, 0.08)',
              color: job.status === 'COMPLETED' ? '#2e7d32' :
                     job.status === 'FAILED' ? '#c41e3a' :
                     job.status === 'PROCESSING' ? '#ed6c02' : '#c41e3a',
              fontWeight: 600,
            }}
          />
        </ListItem>
      ))}
    </List>
  );
};

export default RecentActivity;