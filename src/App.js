import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Grid,
  Paper,
  AppBar,
  Toolbar,
  CssBaseline,
  ThemeProvider,
  createTheme,
  Alert,
  Snackbar,
  Avatar,
  Divider,
  useMediaQuery,
} from '@mui/material';
import {
  CloudUpload,
  Storage,
  GitHub,
  LinkedIn,
  Twitter,
  Dashboard,
  TrendingUp,
  MenuBook,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import FileUpload from './components/FileUpload';
import JobTracker from './components/JobTracker';
import DataSummary from './components/DataSummary';
import DataViewer from './components/DataViewer';


// Primary: #c41e3a - Rich Red
// Secondary: #1a1a1a - Deep Black
// Background: #faf7f5 - Warm Off-White
// Accent: rgba(196, 30, 58, 0.08) - Red with opacity
// ===========================================

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#c41e3a', // Rich red - PERFECT shade
      light: '#e35f5f',
      dark: '#8b1a1a',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#1a1a1a', // Deep black
      light: '#404040',
      dark: '#0a0a0a',
      contrastText: '#ffffff',
    },
    success: {
      main: '#2e7d32', // Deep green
    },
    warning: {
      main: '#ed6c02', // Orange
    },
    error: {
      main: '#c41e3a', // Same as primary
    },
    info: {
      main: '#0288d1', // Blue
    },
    background: {
      default: '#faf7f5', // Warm off-white
      paper: '#ffffff',
    },
    text: {
      primary: '#1a1a1a', // Black
      secondary: '#4a4a4a', // Dark gray
      disabled: '#9e9e9e',
    },
    divider: 'rgba(196, 30, 58, 0.12)',
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h5: {
      fontWeight: 700,
    },
    h6: {
      fontWeight: 600,
    },
    subtitle1: {
      fontWeight: 500,
    },
    button: {
      fontWeight: 600,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 4px 20px rgba(196, 30, 58, 0.04)',
          border: '1px solid rgba(196, 30, 58, 0.08)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          boxShadow: '0 8px 30px rgba(196, 30, 58, 0.04)',
          transition: 'all 0.2s ease-in-out',
          border: '1px solid rgba(196, 30, 58, 0.08)',
          '&:hover': {
            boxShadow: '0 12px 40px rgba(196, 30, 58, 0.12)',
            borderColor: 'rgba(196, 30, 58, 0.24)',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          textTransform: 'none',
          fontWeight: 600,
          padding: '10px 24px',
          transition: 'all 0.2s ease',
        },
        contained: {
          boxShadow: '0 4px 12px rgba(196, 30, 58, 0.24)',
          '&:hover': {
            boxShadow: '0 6px 16px rgba(196, 30, 58, 0.32)',
            transform: 'translateY(-1px)',
          },
        },
        outlined: {
          borderColor: 'rgba(196, 30, 58, 0.24)',
          '&:hover': {
            borderColor: '#c41e3a',
            backgroundColor: 'rgba(196, 30, 58, 0.04)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
        },
        filled: {
          backgroundColor: 'rgba(196, 30, 58, 0.08)',
          color: '#c41e3a',
          '&:hover': {
            backgroundColor: 'rgba(196, 30, 58, 0.12)',
          },
        },
      },
    },
    MuiAvatar: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(196, 30, 58, 0.08)',
          color: '#c41e3a',
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: 'rgba(196, 30, 58, 0.12)',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: '1px solid rgba(196, 30, 58, 0.08)',
        },
        head: {
          fontWeight: 700,
          backgroundColor: 'rgba(196, 30, 58, 0.02)',
          color: '#1a1a1a',
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          '&.Mui-selected': {
            color: '#c41e3a',
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          backgroundColor: '#c41e3a',
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(196, 30, 58, 0.08)',
          borderRadius: 4,
        },
        bar: {
          backgroundColor: '#c41e3a',
          borderRadius: 4,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: '1px solid rgba(196, 30, 58, 0.12)',
        },
        standardSuccess: {
          backgroundColor: 'rgba(46, 125, 50, 0.04)',
          color: '#2e7d32',
        },
        standardError: {
          backgroundColor: 'rgba(196, 30, 58, 0.04)',
          color: '#c41e3a',
        },
        standardInfo: {
          backgroundColor: 'rgba(196, 30, 58, 0.04)',
          color: '#1a1a1a',
        },
        standardWarning: {
          backgroundColor: 'rgba(237, 108, 2, 0.04)',
          color: '#ed6c02',
        },
      },
    },
  },
});

const RedBlackPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  backgroundColor: theme.palette.background.paper,
  border: '1px solid rgba(196, 30, 58, 0.12)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '4px',
    height: '100%',
    backgroundColor: '#c41e3a',
    opacity: 0.8,
  },
}));

const RedBlackAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: '#ffffff',
  borderBottom: '2px solid #c41e3a',
  boxShadow: 'none',
}));

function App() {
  const [uploadJobs, setUploadJobs] = useState([]);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'info' });

  const handleUploadSuccess = (jobData) => {
    setUploadJobs(prev => [jobData, ...prev]);
    setSnackbar({
      open: true,
      message: `✨ Upload started! Job ID: ${jobData.jobId}`,
      severity: 'success',
    });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ 
        minHeight: '100vh', 
        bgcolor: '#faf7f5',
        py: 4,
      }}>
        <Container maxWidth="xl">
          {/* Red & Black App Bar */}
          <RedBlackAppBar position="static" color="transparent" elevation={0}>
            <Toolbar disableGutters sx={{ py: 1 }}>
              <Avatar sx={{ 
                mr: 2, 
                bgcolor: '#c41e3a', 
                color: 'white',
                width: 48,
                height: 48,
                boxShadow: '0 4px 12px rgba(196, 30, 58, 0.24)',
              }}>
                <Storage />
              </Avatar>
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="h6" sx={{ 
                  fontWeight: 700, 
                  color: '#1a1a1a',
                  letterSpacing: '-0.01em',
                }}>
                  DataLoader
                </Typography>
           
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Avatar sx={{ bgcolor: 'rgba(196, 30, 58, 0.08)', color: '#c41e3a' }}>
                  <GitHub fontSize="small" />
                </Avatar>
                <Avatar sx={{ bgcolor: 'rgba(196, 30, 58, 0.08)', color: '#c41e3a' }}>
                  <Twitter fontSize="small" />
                </Avatar>
                <Avatar sx={{ bgcolor: 'rgba(196, 30, 58, 0.08)', color: '#c41e3a' }}>
                  <LinkedIn fontSize="small" />
                </Avatar>
              </Box>
            </Toolbar>
          </RedBlackAppBar>

          {/* Red & Black Welcome Banner */}
          <RedBlackPaper sx={{ 
            mb: 4, 
            p: 4,
            background: 'linear-gradient(145deg, #ffffff 0%, #faf7f5 100%)',
            '&::before': {
              backgroundColor: '#c41e3a',
              width: '6px',
            },
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Avatar sx={{ 
                width: 72, 
                height: 72, 
                bgcolor: '#c41e3a',
                color: 'white',
                boxShadow: '0 8px 20px rgba(196, 30, 58, 0.24)',
              }}>
                <CloudUpload sx={{ fontSize: 36 }} />
              </Avatar>
              <Box>
                <Typography variant="h4" sx={{ 
                  color: '#1a1a1a', 
                  fontWeight: 700, 
                  mb: 1,
                  letterSpacing: '-0.02em',
                }}>
                  Welcome to DataLoader
                </Typography>
                <Typography variant="body1" sx={{ color: '#4a4a4a', fontSize: '1.1rem' }}>
                  <span style={{ color: '#c41e3a', fontWeight: 700 }}></span> Upload CSV/JSON files. We'll handle the rest.
                </Typography>
              </Box>
            </Box>
          </RedBlackPaper>

          {/* Dashboard Summary */}
          <Box sx={{ mb: 4 }}>
            <DataSummary />
          </Box>

          {/* Main Content Grid */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} md={6}>
              <FileUpload onUploadSuccess={handleUploadSuccess} />
            </Grid>
            <Grid item xs={12} md={6}>
              <JobTracker jobs={uploadJobs} />
            </Grid>
          </Grid>

          {/* Data Viewer */}
          <Box sx={{ mb: 4 }}>
            <DataViewer />
          </Box>

      
          <RedBlackPaper sx={{ 
            p: 3, 
            mt: 4,
            background: '#ffffff',
            '&::before': {
              backgroundColor: '#c41e3a',
              width: '4px',
            },
          }}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={6}>
                <Typography variant="body2" sx={{ color: '#4a4a4a' }}>
                  Built with <span style={{ color: '#c41e3a', fontWeight: 700 }}>Spring Boot</span> &{' '}
                  <span style={{ color: '#c41e3a', fontWeight: 700 }}>React</span>
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" align="right" sx={{ color: '#4a4a4a', fontWeight: 500 }}>
                  © 2026 DataLoader • <span style={{ color: '#c41e3a' }}></span>
                </Typography>
              </Grid>
            </Grid>
          </RedBlackPaper>
        </Container>

        {/* Snackbar */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert 
            onClose={handleCloseSnackbar} 
            severity={snackbar.severity}
            sx={{ 
              borderRadius: 2,
              borderLeft: '4px solid',
              borderLeftColor: snackbar.severity === 'success' ? '#2e7d32' : '#c41e3a',
            }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </ThemeProvider>
  );
}

export default App;