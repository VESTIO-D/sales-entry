import { useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addDetail, resetForm } from './salesSlice';
import { saveVoucherService } from '../../api/services';
import HeaderForm from './components/HeaderForm';
import DetailTable from './components/DetailTable';
import { 
  Container, 
  Box, 
  Button, 
  Stack,
  Alert,
  Snackbar
} from '@mui/material';

export default function SalesPage() {
  const dispatch = useDispatch();
  const header = useSelector((state) => state.sales.header);
  const details = useSelector((state) => state.sales.details);
  
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const printRef = useRef();

  const handleNew = () => {
    dispatch(resetForm());
    setMessage(null);
  };

  const handleInsert = () => {
    dispatch(addDetail());
  };

  const handleSave = async () => {
    // Validation
    if (!header.vr_no) {
      setMessage({ type: 'error', text: 'Please enter Voucher Number' });
      return;
    }
    if (!header.ac_name) {
      setMessage({ type: 'error', text: 'Please enter Account Name' });
      return;
    }

    const hasData = details.some(d => d.item_code);
    if (!hasData) {
      setMessage({ type: 'error', text: 'Please add at least one item' });
      return;
    }

    setLoading(true);

    // Prepare payload
    const payload = {
      header_table: {
        vr_no: parseInt(header.vr_no) || header.vr_no,
        vr_date: header.vr_date,
        ac_name: header.ac_name,
        ac_amt: header.ac_amt,
        status: header.status
      },
      detail_table: details
        .filter(d => d.item_code)
        .map(d => ({
          vr_no: parseInt(header.vr_no) || header.vr_no,
          sr_no: d.sr_no,
          item_code: d.item_code,
          item_name: d.item_name,
          description: d.description || '',
          qty: parseFloat(d.qty) || 0,
          rate: parseFloat(d.rate) || 0
        }))
    };

    const result = await saveVoucherService(payload);
    setLoading(false);

    if (result.success) {
      setMessage({ type: 'success', text: 'Voucher saved successfully!' });
      setTimeout(() => {
        dispatch(resetForm());
        setMessage(null);
      }, 2000);
    } else {
      setMessage({ type: 'error', text: result.error || 'Failed to save voucher' });
    }
  };

  const handlePrint = () => {
    if (!header.vr_no || !header.ac_name) {
      setMessage({ type: 'error', text: 'Please fill header information before printing' });
      return;
    }

    const printWindow = window.open('', '', 'width=800,height=600');
    printWindow.document.write(printRef.current.innerHTML);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };

  const formatNumber = (val) => Number(val || 0).toFixed(2);

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Box sx={{ display: 'flex', gap: 2 }}>
        {/* Main Form Area */}
        <Box sx={{ flex: 1 }}>
          <HeaderForm />
          <DetailTable />
        </Box>

        {/* Button Panel */}
        <Box sx={{ width: 120 }}>
          <Stack spacing={1}>
            <Button 
              variant="contained" 
              onClick={handleNew}
              sx={{ bgcolor: '#ffeb3b', color: '#000', '&:hover': { bgcolor: '#fdd835' } }}
            >
              New
            </Button>
            <Button 
              variant="contained" 
              onClick={handleInsert}
              sx={{ bgcolor: '#ffeb3b', color: '#000', '&:hover': { bgcolor: '#fdd835' } }}
            >
              Insert
            </Button>
            <Button 
              variant="contained" 
              onClick={handleSave}
              disabled={loading}
              sx={{ bgcolor: '#ffeb3b', color: '#000', '&:hover': { bgcolor: '#fdd835' } }}
            >
              {loading ? 'Saving...' : 'Save'}
            </Button>
            <Button 
              variant="contained" 
              onClick={handlePrint}
              sx={{ bgcolor: '#ffeb3b', color: '#000', '&:hover': { bgcolor: '#fdd835' } }}
            >
              Print
            </Button>
          </Stack>
        </Box>
      </Box>

      {/* Message Snackbar */}
      <Snackbar
        open={!!message}
        autoHideDuration={3000}
        onClose={() => setMessage(null)}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        {message && (
          <Alert severity={message.type} onClose={() => setMessage(null)}>
            {message.text}
          </Alert>
        )}
      </Snackbar>

      {/* Hidden Print Template */}
      <div style={{ display: 'none' }}>
        <div ref={printRef}>
          <style>
            {`
              @media print {
                body { margin: 0; padding: 20px; }
              }
              .print-container {
                font-family: Arial, sans-serif;
                max-width: 800px;
                margin: 0 auto;
              }
              .print-header {
                text-align: center;
                margin-bottom: 30px;
                border-bottom: 2px solid #000;
                padding-bottom: 15px;
              }
              .print-header h1 {
                margin: 0 0 10px 0;
                font-size: 24px;
              }
              .print-info {
                display: grid;
                grid-template-columns: 150px 1fr 150px 1fr;
                gap: 10px;
                margin-bottom: 20px;
                border: 1px solid #000;
                padding: 15px;
              }
              .print-info-label {
                font-weight: bold;
              }
              .print-table {
                width: 100%;
                border-collapse: collapse;
                margin-bottom: 20px;
              }
              .print-table th,
              .print-table td {
                border: 1px solid #000;
                padding: 8px;
                text-align: left;
              }
              .print-table th {
                background: #f0f0f0;
                font-weight: bold;
              }
              .print-table .text-right {
                text-align: right;
              }
              .print-table .text-center {
                text-align: center;
              }
              .print-total {
                background: #f0f0f0;
                font-weight: bold;
              }
            `}
          </style>
          <div className="print-container">
            <div className="print-header">
              <h1>SALES VOUCHER</h1>
              <p>Your Company Name</p>
            </div>

            <div className="print-info">
              <div className="print-info-label">Voucher No:</div>
              <div>{header.vr_no}</div>
              <div className="print-info-label">Date:</div>
              <div>{header.vr_date}</div>
              
              <div className="print-info-label">Account Name:</div>
              <div style={{ gridColumn: 'span 3' }}>{header.ac_name}</div>
              
              <div className="print-info-label">Status:</div>
              <div>{header.status === 'A' ? 'Active' : 'Inactive'}</div>
              <div className="print-info-label">Total Amount:</div>
              <div>{header.ac_amt.toFixed(2)}</div>
            </div>

            <table className="print-table">
              <thead>
                <tr>
                  <th className="text-center">Sr No</th>
                  <th>Item Code</th>
                  <th>Item Name</th>
                  <th>Description</th>
                  <th className="text-right">Qty</th>
                  <th className="text-right">Rate</th>
                  <th className="text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {details.filter(d => d.item_code).map((detail, index) => (
                  <tr key={index}>
                    <td className="text-center">{detail.sr_no}</td>
                    <td>{detail.item_code}</td>
                    <td>{detail.item_name}</td>
                    <td>{detail.description}</td>
                    <td className="text-right">{detail.qty ?? 0}</td>
                    <td className="text-right">{formatNumber(detail.rate)}</td>
                    <td className="text-right">{formatNumber(detail.amount)}</td>
                  </tr>
                ))}
                <tr className="print-total">
                  <td colSpan="6" className="text-right"><strong>Total Amount:</strong></td>
                  <td className="text-right"><strong>{header.ac_amt.toFixed(2)}</strong></td>
                </tr>
              </tbody>
            </table>

            <div style={{ marginTop: '50px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px' }}>
              <div>
                <div style={{ borderTop: '1px solid #000', paddingTop: '5px', textAlign: 'center' }}>
                  Prepared By
                </div>
              </div>
              <div>
                <div style={{ borderTop: '1px solid #000', paddingTop: '5px', textAlign: 'center' }}>
                  Approved By
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
