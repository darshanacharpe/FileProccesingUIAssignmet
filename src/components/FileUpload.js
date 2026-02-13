import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  LinearProgress,
  Chip,
  Stack,
  Paper,
  Avatar,
  Divider,
  Grid,
} from '@mui/material';
import {
  CloudUpload,
  InsertDriveFile,
  CheckCircle,
  Error,
  People,
  Category,
  ShoppingCart,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { uploadCsvFile, uploadJsonFile } from '../services/api';
import { formatFileSize, validateFile } from '../utils/helpers';

const RedBlackCard = styled(Card)(({ theme }) => ({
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

const DropZone = styled(Paper)(({ theme, isDragging, hasFile }) => ({
  padding: theme.spacing(4),
  textAlign: 'center',
  backgroundColor: isDragging ? 'rgba(196, 30, 58, 0.04)' : hasFile ? 'rgba(46, 125, 50, 0.04)' : '#ffffff',
  border: `2px dashed ${isDragging ? '#c41e3a' : hasFile ? '#2e7d32' : 'rgba(196, 30, 58, 0.24)'}`,
  borderRadius: 16,
  transition: 'all 0.2s ease',
  cursor: 'pointer',
}));

const FileUpload = ({ onUploadSuccess }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [dataType, setDataType] = useState('CUSTOMERS');
  const [fileType, setFileType] = useState('CSV');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const getDataTypeIcon = () => {
    switch (dataType) {
      case 'CUSTOMERS': return <People sx={{ color: '#c41e3a' }} />;
      case 'PRODUCTS': return <Category sx={{ color: '#c41e3a' }} />;
      case 'ORDERS': return <ShoppingCart sx={{ color: '#c41e3a' }} />;
      default: return <InsertDriveFile sx={{ color: '#c41e3a' }} />;
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFileValidation(file);
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    handleFileValidation(file);
  };

  const handleFileValidation = (file) => {
    if (file) {
      const allowedExtensions = fileType === 'CSV' ? ['csv'] : ['json'];
      const validation = validateFile(file, allowedExtensions);
      
      if (!validation.valid) {
        setError(validation.error);
        setSelectedFile(null);
        return;
      }
      
      setSelectedFile(file);
      setError('');
      setSuccess('');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError('Please select a file first');
      return;
    }

    setUploading(true);
    setError('');
    setSuccess('');
    setUploadProgress(0);

    try {
      const uploadFn = fileType === 'CSV' ? uploadCsvFile : uploadJsonFile;
      const response = await uploadFn(selectedFile, dataType, setUploadProgress);
      
      if (response.data.success) {
        setSuccess(`Upload started! Job ID: ${response.data.data.jobId}`);
        setSelectedFile(null);
        setUploadProgress(0);
        if (onUploadSuccess) onUploadSuccess(response.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <RedBlackCard elevation={0}>
      <CardContent sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <Avatar sx={{ bgcolor: 'rgba(196, 30, 58, 0.08)', color: '#c41e3a' }}>
            <CloudUpload />
          </Avatar>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a1a1a' }}>
              Upload File
            </Typography>
            <Typography variant="body2" sx={{ color: '#4a4a4a' }}>
              Drag & drop or click to browse
            </Typography>
          </Box>
        </Box>

        <Stack spacing={3}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth size="small">
                <InputLabel sx={{ color: '#4a4a4a' }}>Format</InputLabel>
                <Select 
                  value={fileType} 
                  label="Format" 
                  onChange={(e) => setFileType(e.target.value)} 
                  disabled={uploading}
                  sx={{
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#c41e3a',
                    },
                  }}
                >
                  <MenuItem value="CSV">CSV</MenuItem>
                  <MenuItem value="JSON">JSON</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth size="small">
                <InputLabel sx={{ color: '#4a4a4a' }}>Type</InputLabel>
                <Select 
                  value={dataType} 
                  label="Type" 
                  onChange={(e) => setDataType(e.target.value)} 
                  disabled={uploading}
                  sx={{
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#c41e3a',
                    },
                  }}
                >
                  <MenuItem value="CUSTOMERS">Customers</MenuItem>
                  <MenuItem value="PRODUCTS">Products</MenuItem>
                  <MenuItem value="ORDERS">Orders</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          <DropZone
            isDragging={isDragging}
            hasFile={!!selectedFile}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input
              accept={fileType === 'CSV' ? '.csv' : '.json'}
              style={{ display: 'none' }}
              id="file-upload-input"
              type="file"
              onChange={handleFileChange}
              disabled={uploading}
            />
            <label htmlFor="file-upload-input">
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ 
                  width: 64, 
                  height: 64, 
                  bgcolor: selectedFile ? 'rgba(46, 125, 50, 0.08)' : 'rgba(196, 30, 58, 0.08)',
                  color: selectedFile ? '#2e7d32' : '#c41e3a',
                }}>
                  {selectedFile ? <CheckCircle sx={{ fontSize: 32 }} /> : getDataTypeIcon()}
                </Avatar>
                {selectedFile ? (
                  <Chip
                    icon={<InsertDriveFile />}
                    label={`${selectedFile.name} (${formatFileSize(selectedFile.size)})`}
                    sx={{ 
                      bgcolor: 'rgba(196, 30, 58, 0.08)', 
                      color: '#c41e3a',
                      fontWeight: 500,
                    }}
                  />
                ) : (
                  <>
                    <Typography sx={{ fontWeight: 600, color: '#1a1a1a' }}>
                      Drop your file here
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#4a4a4a' }}>
                      or click to select
                    </Typography>
                  </>
                )}
              </Box>
            </label>
          </DropZone>

          {uploading && (
            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" sx={{ color: '#4a4a4a' }}>Uploading...</Typography>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#c41e3a' }}>{uploadProgress}%</Typography>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={uploadProgress} 
                sx={{ 
                  height: 6, 
                  borderRadius: 3,
                }} 
              />
            </Box>
          )}

          {error && (
            <Alert 
              severity="error" 
              icon={<Error />} 
              sx={{ 
                borderRadius: 2,
                borderLeft: '4px solid #c41e3a',
              }}
            >
              {error}
            </Alert>
          )}
          
          {success && (
            <Alert 
              severity="success" 
              icon={<CheckCircle />} 
              sx={{ 
                borderRadius: 2,
                borderLeft: '4px solid #2e7d32',
              }}
            >
              {success}
            </Alert>
          )}

          <Button
            variant="contained"
            size="large"
            startIcon={<CloudUpload />}
            onClick={handleUpload}
            disabled={!selectedFile || uploading}
            sx={{
              bgcolor: '#c41e3a',
              color: 'white',
              '&:hover': { bgcolor: '#8b1a1a' },
              '&:disabled': { bgcolor: 'rgba(196, 30, 58, 0.24)' },
              py: 1.5,
            }}
          >
            {uploading ? 'Processing...' : 'Upload & Process'}
          </Button>

          <Divider>
            <Chip 
              label="Upload Order" 
              size="small" 
              sx={{ 
                bgcolor: 'rgba(196, 30, 58, 0.08)', 
                color: '#c41e3a',
                fontWeight: 600,
              }} 
            />
          </Divider>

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
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#c41e3a', mb: 0.5 }}>
              Recommended Upload Sequence:
            </Typography>
            <Typography variant="body2">
              1. Products → Customers → Orders<br/>
              2. Use snake_case (customer_code, product_code)<br/>
              3. Max file size: 2GB
            </Typography>
          </Alert>
        </Stack>
      </CardContent>
    </RedBlackCard>
  );
};

export default FileUpload;