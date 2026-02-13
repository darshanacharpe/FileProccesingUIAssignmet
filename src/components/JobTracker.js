import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  LinearProgress,
  Stack,
  Alert,
  Divider,
  Avatar,
  Grid,
} from '@mui/material';
import {
  CheckCircle,
  Error,
  HourglassEmpty,
  PlayArrow,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { getJobStatus } from '../services/api';
import { formatDate, formatNumber } from '../utils/helpers';

const RedBlackJobCard = styled(Card)(({ theme }) => ({
  background: '#ffffff',
  borderRadius: 20,
  border: '1px solid rgba(196, 30, 58, 0.12)',
  position: 'relative',
  overflow: 'hidden',
  height: '100%',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '4px',
    height: '100%',
    backgroundColor: '#c41e3a',
  },
}));

const JobTracker = ({ jobs }) => {
  const [jobStatuses, setJobStatuses] = useState({});

  const fetchJobStatus = async (jobId) => {
    try {
      const response = await getJobStatus(jobId);
      if (response.data.success) {
        setJobStatuses(prev => ({ ...prev, [jobId]: response.data.data }));
      }
    } catch (error) {
      console.error('Failed to fetch job status');
    }
  };

  useEffect(() => {
    jobs.forEach(job => fetchJobStatus(job.jobId));
    
    const interval = setInterval(() => {
      jobs.forEach(job => {
        const status = jobStatuses[job.jobId]?.status;
        if (status === 'PROCESSING' || status === 'PENDING') {
          fetchJobStatus(job.jobId);
        }
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [jobs]);

  // Function to get short job ID
  const getShortJobId = (jobId) => {
    if (!jobId) return '';
    return `#${jobId.substring(0, 8).toUpperCase()}`;
  };

  // Function to get file name without extension
  const getFileName = (fileName) => {
    if (!fileName) return 'Unknown';
    return fileName.replace(/\.[^/.]+$/, ''); // Removes extension
  };

  if (jobs.length === 0) {
    return (
      <RedBlackJobCard elevation={0}>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ textAlign: 'center' }}>
            <Avatar sx={{ 
              bgcolor: 'rgba(196, 30, 58, 0.08)', 
              color: '#c41e3a', 
              width: 64, 
              height: 64, 
              mx: 'auto', 
              mb: 2 
            }}>
              <HourglassEmpty sx={{ fontSize: 32 }} />
            </Avatar>
            <Typography variant="body1" sx={{ color: '#1a1a1a', fontWeight: 600, mb: 1 }}>
              No upload jobs yet
            </Typography>
            <Typography variant="body2" sx={{ color: '#4a4a4a' }}>
              Upload a file to see job status here
            </Typography>
          </Box>
        </CardContent>
      </RedBlackJobCard>
    );
  }

  return (
    <RedBlackJobCard elevation={0}>
      <CardContent sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <Avatar sx={{ bgcolor: 'rgba(196, 30, 58, 0.08)', color: '#c41e3a' }}>
            <PlayArrow />
          </Avatar>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a1a1a' }}>
            Upload Jobs ({jobs.length})
          </Typography>
        </Box>

        <Stack spacing={3}>
          {jobs.map((job, index) => {
            const status = jobStatuses[job.jobId] || job;
            const isProcessing = status.status === 'PROCESSING' || status.status === 'PENDING';

            return (
              <Box key={job.jobId}>
                {index > 0 && <Divider sx={{ my: 2 }} />}
                
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#1a1a1a' }}>
                        {getFileName(status.fileName)}
                      </Typography>
                      {/* ✅ FIXED: Short Job ID with # prefix */}
                      <Typography variant="caption" sx={{ color: '#c41e3a', display: 'block', mt: 0.5, fontWeight: 600 }}>
                        {getShortJobId(job.jobId)}
                      </Typography>
                    </Box>
                    <Chip
                      label={status.status}
                      size="small"
                      sx={{
                        bgcolor: status.status === 'COMPLETED' ? 'rgba(46, 125, 50, 0.08)' :
                                status.status === 'FAILED' ? 'rgba(196, 30, 58, 0.08)' :
                                status.status === 'PROCESSING' ? 'rgba(237, 108, 2, 0.08)' : 'rgba(196, 30, 58, 0.08)',
                        color: status.status === 'COMPLETED' ? '#2e7d32' :
                               status.status === 'FAILED' ? '#c41e3a' :
                               status.status === 'PROCESSING' ? '#ed6c02' : '#c41e3a',
                        fontWeight: 600,
                      }}
                    />
                  </Box>

                  {isProcessing && (
                    <Box sx={{ mb: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="caption" sx={{ color: '#4a4a4a' }}>
                          Progress: {status.processedRows || 0}/{status.totalRows || 0}
                        </Typography>
                        <Typography variant="caption" sx={{ fontWeight: 700, color: '#c41e3a' }}>
                          {status.progressPercent?.toFixed(1) || 0}%
                        </Typography>
                      </Box>
                      <LinearProgress 
                        variant="determinate" 
                        value={status.progressPercent || 0}
                        sx={{ 
                          height: 6, 
                          borderRadius: 3,
                        }}
                      />
                    </Box>
                  )}

                  <Grid container spacing={2} sx={{ mt: 1 }}>
                    <Grid item xs={4}>
                      <Typography variant="caption" sx={{ color: '#4a4a4a', display: 'block', fontWeight: 500 }}>
                        Total
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: '#1a1a1a' }}>
                        {formatNumber(status.totalRows)}
                      </Typography>
                    </Grid>
                    <Grid item xs={4}>
                      <Typography variant="caption" sx={{ color: '#2e7d32', display: 'block', fontWeight: 500 }}>
                        Success
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: '#2e7d32' }}>
                        {formatNumber(status.processedRows)}
                      </Typography>
                    </Grid>
                    <Grid item xs={4}>
                      <Typography variant="caption" sx={{ color: '#c41e3a', display: 'block', fontWeight: 500 }}>
                        Failed
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: '#c41e3a' }}>
                        {formatNumber(status.failedRows)}
                      </Typography>
                    </Grid>
                  </Grid>

                  {status.startedAt && (
                    <Typography variant="caption" sx={{ color: '#4a4a4a', display: 'block', mt: 2 }}>
                      Started: {formatDate(status.startedAt)}
                    </Typography>
                  )}
                  
                  {status.completedAt && (
                    <Typography variant="caption" sx={{ color: '#4a4a4a', display: 'block' }}>
                      Completed: {formatDate(status.completedAt)}
                    </Typography>
                  )}

                  {status.errorMessage && (
                    <Alert 
                      severity="error" 
                      sx={{ 
                        mt: 2, 
                        borderRadius: 2,
                        borderLeft: '4px solid #c41e3a',
                      }}
                    >
                      {status.errorMessage}
                    </Alert>
                  )}
                </Box>
              </Box>
            );
          })}
        </Stack>
      </CardContent>
    </RedBlackJobCard>
  );
};

export default JobTracker;