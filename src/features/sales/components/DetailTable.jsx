import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  addDetail, 
  updateDetail, 
  deleteDetail, 
  calculateTotal,
  setItems
} from '../salesSlice';
import { fetchItemsService } from '../../../api/services';
import {
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Select,
  MenuItem,
  IconButton,
  Box,
  FormControl
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

export default function DetailTable() {
  const dispatch = useDispatch();
  const details = useSelector((state) => state.sales.details);
  const items = useSelector((state) => state.sales.items);
  const totalAmount = useSelector((state) => state.sales.header.ac_amt);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    const result = await fetchItemsService();
    if (result.success) {
      dispatch(setItems(result.data));
    }
  };

  const handleDetailChange = (index, field, value) => {
    dispatch(updateDetail({ index, field, value }));
    if (field === 'qty' || field === 'rate') {
      dispatch(calculateTotal());
    }
  };

  const handleItemSelect = (index, itemCode) => {
    const selectedItem = items.find(item => item.item_code === itemCode);
    if (selectedItem) {
      dispatch(updateDetail({ index, field: 'item_code', value: selectedItem.item_code }));
      dispatch(updateDetail({ index, field: 'item_name', value: selectedItem.item_name }));
    }
  };

  const handleDelete = (index) => {
    if (details.length > 1) {
      dispatch(deleteDetail(index));
      dispatch(calculateTotal());
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 2, border: '2px solid #000' }}>
      <Box sx={{ 
        bgcolor: '#ffeb3b', 
        p: 1, 
        mb: 2, 
        borderBottom: '2px solid #000',
        textAlign: 'center'
      }}>
        <Typography variant="h6" fontWeight="bold">
          Detail
        </Typography>
      </Box>

      <TableContainer>
        <Table size="small" sx={{ border: '1px solid #ccc' }}>
          <TableHead sx={{ bgcolor: '#ffeb3b' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', border: '1px solid #000' }}>Sr NO</TableCell>
              <TableCell sx={{ fontWeight: 'bold', border: '1px solid #000' }}>Item Code</TableCell>
              <TableCell sx={{ fontWeight: 'bold', border: '1px solid #000' }}>Item Name</TableCell>
              <TableCell sx={{ fontWeight: 'bold', border: '1px solid #000' }}>Description</TableCell>
              <TableCell sx={{ fontWeight: 'bold', border: '1px solid #000' }}>Qty</TableCell>
              <TableCell sx={{ fontWeight: 'bold', border: '1px solid #000' }}>Rate</TableCell>
              <TableCell sx={{ fontWeight: 'bold', border: '1px solid #000' }}>Amount</TableCell>
              <TableCell sx={{ fontWeight: 'bold', border: '1px solid #000' }}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {details.map((detail, index) => (
              <TableRow key={index}>
                <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center', bgcolor: '#f5f5f5' }}>
                  <strong>{detail.sr_no}</strong>
                </TableCell>
                <TableCell sx={{ border: '1px solid #ccc' }}>
                  <FormControl fullWidth size="small">
                    <Select
                      value={detail.item_code}
                      onChange={(e) => handleItemSelect(index, e.target.value)}
                    >
                      <MenuItem value="">Select</MenuItem>
                      {items.map((item) => (
                        <MenuItem key={item.item_code} value={item.item_code}>
                          {item.item_code}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </TableCell>
                <TableCell sx={{ border: '1px solid #ccc' }}>
                  <TextField
                    fullWidth
                    size="small"
                    value={detail.item_name}
                    InputProps={{ readOnly: true }}
                  />
                </TableCell>
                <TableCell sx={{ border: '1px solid #ccc' }}>
                  <TextField
                    fullWidth
                    size="small"
                    value={detail.description}
                    onChange={(e) => handleDetailChange(index, 'description', e.target.value)}
                  />
                </TableCell>
                <TableCell sx={{ border: '1px solid #ccc' }}>
                  <TextField
                    fullWidth
                    size="small"
                    type="number"
                    inputProps={{ step: '0.001' }}
                    value={detail.qty}
                    onChange={(e) => handleDetailChange(index, 'qty', e.target.value)}
                  />
                </TableCell>
                <TableCell sx={{ border: '1px solid #ccc' }}>
                  <TextField
                    fullWidth
                    size="small"
                    type="number"
                    inputProps={{ step: '0.01' }}
                    value={detail.rate}
                    onChange={(e) => handleDetailChange(index, 'rate', e.target.value)}
                  />
                </TableCell>
                <TableCell sx={{ border: '1px solid #ccc' }}>
                  <TextField
                    fullWidth
                    size="small"
                    value={detail.amount.toFixed(2)}
                    InputProps={{ readOnly: true }}
                    sx={{ 
                      '& .MuiInputBase-input': { 
                        bgcolor: '#f0f0f0',
                        fontWeight: 'bold',
                        textAlign: 'right'
                      }
                    }}
                  />
                </TableCell>
                <TableCell sx={{ border: '1px solid #ccc', textAlign: 'center' }}>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => handleDelete(index)}
                    disabled={details.length === 1}
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            
            {/* Total Row */}
            <TableRow sx={{ bgcolor: '#f5f5f5' }}>
              <TableCell colSpan={6} sx={{ border: '1px solid #000', fontWeight: 'bold', textAlign: 'right' }}>
                Total:-
              </TableCell>
              <TableCell sx={{ border: '1px solid #000', bgcolor: '#ffeb3b' }}>
                <strong>{totalAmount.toFixed(2)}</strong>
              </TableCell>
              <TableCell sx={{ border: '1px solid #000' }}></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
