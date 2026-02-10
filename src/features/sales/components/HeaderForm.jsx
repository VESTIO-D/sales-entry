import { useSelector, useDispatch } from 'react-redux';
import { setHeaderField } from '../salesSlice';
import { 
  Paper, 
  Typography, 
  Grid, 
  TextField, 
  Select, 
  MenuItem, 
  FormControl,
  InputLabel,
  Box
} from '@mui/material';

export default function HeaderForm() {
  const dispatch = useDispatch();
  const header = useSelector((state) => state.sales.header);

  const handleChange = (field, value) => {
    dispatch(setHeaderField({ field, value }));
  };

  return (
    <Paper elevation={3} sx={{ p: 2, mb: 2, border: '2px solid #000' }}>
      <Box sx={{ 
        bgcolor: '#ffeb3b', 
        p: 1, 
        mb: 2, 
        borderBottom: '2px solid #000',
        textAlign: 'center'
      }}>
        <Typography variant="h6" fontWeight="bold">
          Header
        </Typography>
      </Box>

      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12} md={6}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={4}>
              <Typography fontWeight="bold">Vr NO:-</Typography>
            </Grid>
            <Grid item xs={8}>
              <TextField
                fullWidth
                size="small"
                value={header.vr_no}
                onChange={(e) => handleChange('vr_no', e.target.value)}
                variant="outlined"
              />
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={12} md={3}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={4}>
              <Typography fontWeight="bold">Vr Date:-</Typography>
            </Grid>
            <Grid item xs={8}>
              <TextField
                fullWidth
                size="small"
                type="date"
                value={header.vr_date}
                onChange={(e) => handleChange('vr_date', e.target.value)}
                variant="outlined"
              />
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={12} md={3}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={4}>
              <Typography fontWeight="bold">Status:</Typography>
            </Grid>
            <Grid item xs={8}>
              <FormControl fullWidth size="small">
                <Select
                  value={header.status}
                  onChange={(e) => handleChange('status', e.target.value)}
                >
                  <MenuItem value="A">A</MenuItem>
                  <MenuItem value="I">I</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={12} md={8}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={2}>
              <Typography fontWeight="bold">Ac Name:-</Typography>
            </Grid>
            <Grid item xs={10}>
              <TextField
                fullWidth
                size="small"
                value={header.ac_name}
                onChange={(e) => handleChange('ac_name', e.target.value)}
                variant="outlined"
              />
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={12} md={4}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={5}>
              <Typography fontWeight="bold">Ac Amt:</Typography>
            </Grid>
            <Grid item xs={7}>
              <TextField
                fullWidth
                size="small"
                value={header.ac_amt.toFixed(2)}
                variant="outlined"
                InputProps={{
                  readOnly: true,
                }}
                sx={{ 
                  '& .MuiInputBase-input': { 
                    bgcolor: '#f0f0f0',
                    fontWeight: 'bold',
                    textAlign: 'right'
                  }
                }}
              />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Paper>
  );
}
