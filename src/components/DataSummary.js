import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  CircularProgress,
  Alert,
  Avatar,
} from '@mui/material';
import {
  People,
  Inventory,
  ShoppingCart,
  Category,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { getDataSummary } from '../services/api';
import { formatNumber } from '../utils/helpers';

const RedBlackStatCard = styled(Card)(({ theme, bgcolor, bordercolor }) => ({
  backgroundColor: '#ffffff',
  borderRadius: 16,
  border: '1px solid rgba(196, 30, 58, 0.12)',
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.2s ease',
  '&:hover': {
    borderColor: '#c41e3a',
    boxShadow: '0 8px 24px rgba(196, 30, 58, 0.12)',
    transform: 'translateY(-2px)',
  },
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

const DataSummary = () => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchSummary = async () => {
    setLoading(true);
    try {
      const response = await getDataSummary();
      if (response.data.success) {
        setSummary(response.data.data);
      }
    } catch (err) {
      setError('Failed to load summary');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  const cards = [
    {
      title: 'Total Customers',
      count: summary?.totalCustomers || 0,
      icon: <People />,
      bgcolor: 'rgba(196, 30, 58, 0.04)',
      color: '#c41e3a',
    },
    {
      title: 'Total Products',
      count: summary?.totalProducts || 0,
      icon: <Inventory />,
      bgcolor: 'rgba(196, 30, 58, 0.04)',
      color: '#c41e3a',
    },
    {
      title: 'Total Orders',
      count: summary?.totalOrders || 0,
      icon: <ShoppingCart />,
      bgcolor: 'rgba(196, 30, 58, 0.04)',
      color: '#c41e3a',
    },
    {
      title: 'Categories',
      count: summary?.totalCategories || 0,
      icon: <Category />,
      bgcolor: 'rgba(196, 30, 58, 0.04)',
      color: '#c41e3a',
    },
  ];

  if (loading) {
    return (
      <Card sx={{ 
        borderRadius: 4, 
        p: 4,
        border: '1px solid rgba(196, 30, 58, 0.12)',
      }}>
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <CircularProgress sx={{ color: '#c41e3a' }} />
        </Box>
      </Card>
    );
  }

  if (error) {
    return (
      <Alert 
        severity="error" 
        sx={{ 
          borderRadius: 2,
          borderLeft: '4px solid #c41e3a',
        }}
      >
        {error}
      </Alert>
    );
  }

  return (
    <Card elevation={0} sx={{ 
      bgcolor: 'transparent',
      boxShadow: 'none',
    }}>
      <CardContent sx={{ p: 0 }}>
        <Grid container spacing={3}>
          {cards.map((card, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <RedBlackStatCard elevation={0}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box>
                      <Typography variant="body2" sx={{ color: '#4a4a4a', mb: 1, fontWeight: 500 }}>
                        {card.title}
                      </Typography>
                      <Typography variant="h4" sx={{ 
                        fontWeight: 800, 
                        color: '#1a1a1a',
                        letterSpacing: '-0.02em',
                      }}>
                        {formatNumber(card.count)}
                      </Typography>
                    </Box>
                    <Avatar sx={{ 
                      bgcolor: 'rgba(196, 30, 58, 0.08)', 
                      color: '#c41e3a', 
                      width: 56, 
                      height: 56,
                    }}>
                      {card.icon}
                    </Avatar>
                  </Box>
                </CardContent>
              </RedBlackStatCard>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );
};

export default DataSummary;