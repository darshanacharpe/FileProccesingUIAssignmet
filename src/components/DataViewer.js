import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper,
  Tabs,
  Tab,
  CircularProgress,
  Alert,
  Chip,
  Avatar,
} from '@mui/material';
import {
  People,
  Inventory,
  ShoppingCart,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { getCustomers, getProducts, getOrders } from '../services/api';
import { formatDate, formatNumber } from '../utils/helpers';

const RedBlackDataCard = styled(Card)(({ theme }) => ({
  background: '#ffffff',
  borderRadius: 20,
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
  },
}));

const DataViewer = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalElements, setTotalElements] = useState(0);

  const tabs = [
    { label: 'Customers', icon: <People /> },
    { label: 'Products', icon: <Inventory /> },
    { label: 'Orders', icon: <ShoppingCart /> },
  ];

  const fetchData = async () => {
    setLoading(true);
    try {
      let response;
      switch (activeTab) {
        case 0:
          response = await getCustomers(page, rowsPerPage);
          break;
        case 1:
          response = await getProducts(page, rowsPerPage);
          break;
        case 2:
          response = await getOrders(page, rowsPerPage);
          break;
        default:
          return;
      }
      if (response.data.success) {
        console.log('API Response:', response.data.data.content); // Debug log
        setData(response.data.data.content || []);
        setTotalElements(response.data.data.totalElements || 0);
      }
    } catch (err) {
      console.error('API Error:', err);
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab, page, rowsPerPage]);

  if (loading && data.length === 0) {
    return (
      <RedBlackDataCard elevation={0}>
        <CardContent sx={{ p: 4, textAlign: 'center' }}>
          <CircularProgress sx={{ color: '#c41e3a' }} />
        </CardContent>
      </RedBlackDataCard>
    );
  }

  return (
    <RedBlackDataCard elevation={0}>
      <CardContent sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <Avatar sx={{ bgcolor: 'rgba(196, 30, 58, 0.08)', color: '#c41e3a' }}>
            {activeTab === 0 ? <People /> : activeTab === 1 ? <Inventory /> : <ShoppingCart />}
          </Avatar>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a1a1a' }}>
            {tabs[activeTab].label}
          </Typography>
        </Box>

        <Box sx={{ borderBottom: 1, borderColor: 'rgba(196, 30, 58, 0.12)', mb: 3 }}>
          <Tabs value={activeTab} onChange={(e, v) => { setActiveTab(v); setPage(0); }}>
            {tabs.map((tab, index) => (
              <Tab 
                key={index} 
                label={tab.label} 
                icon={tab.icon} 
                iconPosition="start"
                sx={{ 
                  textTransform: 'none', 
                  fontWeight: 600,
                  color: '#4a4a4a',
                  '&.Mui-selected': {
                    color: '#c41e3a',
                  },
                }}
              />
            ))}
          </Tabs>
        </Box>

        {error && (
          <Alert 
            severity="error" 
            sx={{ 
              mb: 2, 
              borderRadius: 2,
              borderLeft: '4px solid #c41e3a',
            }}
          >
            {error}
          </Alert>
        )}

        {!error && data.length === 0 && (
          <Alert 
            severity="info" 
            sx={{ 
              borderRadius: 2,
              bgcolor: 'rgba(196, 30, 58, 0.04)',
              color: '#1a1a1a',
              borderLeft: '4px solid #c41e3a',
              '& .MuiAlert-icon': {
                color: '#c41e3a',
              },
            }}
          >
            No data available. Upload files to see data here.
          </Alert>
        )}

        {data.length > 0 && (
          <>
            <TableContainer 
              component={Paper} 
              elevation={0} 
              sx={{ 
                border: '1px solid rgba(196, 30, 58, 0.12)', 
                borderRadius: 2,
                overflow: 'hidden',
              }}
            >
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: 'rgba(196, 30, 58, 0.02)' }}>
                    {activeTab === 0 && (
                      <>
                        <TableCell sx={{ fontWeight: 700, color: '#1a1a1a' }}>Code</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1a1a1a' }}>Name</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1a1a1a' }}>Email</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1a1a1a' }}>Country</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1a1a1a' }}>Points</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1a1a1a' }}>Status</TableCell>
                      </>
                    )}
                    {activeTab === 1 && (
                      <>
                        <TableCell sx={{ fontWeight: 700, color: '#1a1a1a' }}>Code</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1a1a1a' }}>Name</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1a1a1a' }}>Brand</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1a1a1a' }}>Price</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1a1a1a' }}>Stock</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1a1a1a' }}>Status</TableCell>
                      </>
                    )}
                    {activeTab === 2 && (
                      <>
                        <TableCell sx={{ fontWeight: 700, color: '#1a1a1a' }}>Order #</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1a1a1a' }}>Customer</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1a1a1a' }}>Status</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1a1a1a' }}>Total</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1a1a1a' }}>Items</TableCell>
                        <TableCell sx={{ fontWeight: 700, color: '#1a1a1a' }}>Date</TableCell>
                      </>
                    )}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {data.map((item) => (
                    <TableRow 
                      key={item.id} 
                      hover
                      sx={{
                        '&:hover': {
                          bgcolor: 'rgba(196, 30, 58, 0.02)',
                        },
                      }}
                    >
                      {activeTab === 0 && (
                        <>
                          <TableCell sx={{ fontWeight: 500 }}>{item.customerCode}</TableCell>
                          <TableCell>{`${item.firstName || ''} ${item.lastName || ''}`}</TableCell>
                          <TableCell>{item.email}</TableCell>
                          <TableCell>{item.country || '-'}</TableCell>
                          <TableCell sx={{ fontWeight: 600, color: '#c41e3a' }}>{formatNumber(item.loyaltyPoints)}</TableCell>
                          <TableCell>
                            <Chip 
                              label={item.isActive ? 'Active' : 'Inactive'} 
                              size="small"
                              sx={{ 
                                bgcolor: item.isActive ? 'rgba(46, 125, 50, 0.08)' : 'rgba(196, 30, 58, 0.08)',
                                color: item.isActive ? '#2e7d32' : '#c41e3a',
                                fontWeight: 600,
                              }}
                            />
                          </TableCell>
                        </>
                      )}
                      {activeTab === 1 && (
                        <>
                          <TableCell sx={{ fontWeight: 500 }}>{item.productCode}</TableCell>
                          <TableCell>{item.productName}</TableCell>
                          <TableCell>{item.brand || '-'}</TableCell>
                          <TableCell sx={{ fontWeight: 600, color: '#c41e3a' }}>${item.unitPrice}</TableCell>
                          <TableCell>{formatNumber(item.stockQuantity)}</TableCell>
                          <TableCell>
                            <Chip 
                              label={item.isActive ? 'Active' : 'Inactive'}
                              size="small"
                              sx={{ 
                                bgcolor: item.isActive ? 'rgba(46, 125, 50, 0.08)' : 'rgba(196, 30, 58, 0.08)',
                                color: item.isActive ? '#2e7d32' : '#c41e3a',
                                fontWeight: 600,
                              }}
                            />
                          </TableCell>
                        </>
                      )}
                      {activeTab === 2 && (
                        <>
                          <TableCell sx={{ fontWeight: 600, color: '#c41e3a' }}>{item.orderNumber}</TableCell>
                          <TableCell>
                            {item.customer ? (
                              <>
                                {item.customer.customerCode}<br/>
                                <span style={{ fontSize: '0.75rem', color: '#666' }}>
                                  {item.customer.firstName} {item.customer.lastName}
                                </span>
                              </>
                            ) : '-'}
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={item.status} 
                              size="small"
                              sx={{ 
                                bgcolor: 
                                  item.status === 'DELIVERED' ? 'rgba(46, 125, 50, 0.08)' :
                                  item.status === 'CONFIRMED' ? 'rgba(196, 30, 58, 0.08)' :
                                  item.status === 'SHIPPED' ? 'rgba(33, 150, 243, 0.08)' :
                                  item.status === 'CANCELLED' ? 'rgba(196, 30, 58, 0.08)' : 'rgba(237, 108, 2, 0.08)',
                                color:
                                  item.status === 'DELIVERED' ? '#2e7d32' :
                                  item.status === 'CONFIRMED' ? '#c41e3a' :
                                  item.status === 'SHIPPED' ? '#0288d1' :
                                  item.status === 'CANCELLED' ? '#c41e3a' : '#ed6c02',
                                fontWeight: 600,
                              }}
                            />
                          </TableCell>
                          <TableCell sx={{ fontWeight: 600, color: '#c41e3a' }}>${item.totalAmount}</TableCell>
                          <TableCell>
                            {item.orderItems && item.orderItems.length > 0 ? (
                              <Chip 
                                label={`${item.orderItems.length} item${item.orderItems.length > 1 ? 's' : ''}`}
                                size="small"
                                sx={{ 
                                  bgcolor: 'rgba(196, 30, 58, 0.08)',
                                  color: '#c41e3a',
                                  fontWeight: 600,
                                }}
                              />
                            ) : (
                              <span style={{ color: '#999' }}>0 items</span>
                            )}
                          </TableCell>
                          <TableCell>{formatDate(item.orderedAt)}</TableCell>
                        </>
                      )}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <TablePagination
              component="div"
              count={totalElements}
              page={page}
              onPageChange={(e, p) => setPage(p)}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={(e) => {
                setRowsPerPage(parseInt(e.target.value, 10));
                setPage(0);
              }}
              rowsPerPageOptions={[5, 10, 25, 50]}
              sx={{
                '.MuiTablePagination-select': { 
                  borderRadius: 2,
                  border: '1px solid rgba(196, 30, 58, 0.12)',
                },
                '.MuiTablePagination-selectLabel': { color: '#4a4a4a', fontWeight: 500 },
                '.MuiTablePagination-displayedRows': { color: '#4a4a4a', fontWeight: 500 },
              }}
            />
          </>
        )}
      </CardContent>
    </RedBlackDataCard>
  );
};

export default DataViewer;