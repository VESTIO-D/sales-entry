import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  header: {
    vr_no: '',
    vr_date: new Date().toISOString().split('T')[0],
    ac_name: '',
    ac_amt: 0,
    status: 'A'
  },
  details: [
    { sr_no: 1, item_code: '', item_name: '', description: '', qty: 0, rate: 0, amount: 0 }
  ],
  items: [],
  loading: false,
  error: null
};

const salesSlice = createSlice({
  name: 'sales',
  initialState,
  reducers: {
    // Header actions
    setHeaderField: (state, action) => {
      const { field, value } = action.payload;
      state.header[field] = value;
    },
    
    // Detail actions
    addDetail: (state) => {
      const newDetail = {
        sr_no: state.details.length + 1,
        item_code: '',
        item_name: '',
        description: '',
        qty: 0,
        rate: 0,
        amount: 0
      };
      state.details.push(newDetail);
    },
    
    updateDetail: (state, action) => {
      const { index, field, value } = action.payload;
      state.details[index][field] = value;
      
      // Auto-calculate amount when qty or rate changes
      if (field === 'qty' || field === 'rate') {
        const qty = parseFloat(state.details[index].qty) || 0;
        const rate = parseFloat(state.details[index].rate) || 0;
        state.details[index].amount = qty * rate;
      }
    },
    
    deleteDetail: (state, action) => {
      const index = action.payload;
      state.details.splice(index, 1);
      
      // Renumber sr_no
      state.details.forEach((detail, i) => {
        detail.sr_no = i + 1;
      });
    },
    
    // Calculate total amount
    calculateTotal: (state) => {
      state.header.ac_amt = state.details.reduce(
        (sum, detail) => sum + (detail.amount || 0),
        0
      );
    },
    
    // Items management
    setItems: (state, action) => {
      state.items = action.payload;
    },
    
    // Reset form
    resetForm: (state) => {
      state.header = initialState.header;
      state.header.vr_date = new Date().toISOString().split('T')[0];
      state.details = initialState.details;
    },
    
    // Loading and error states
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    
    setError: (state, action) => {
      state.error = action.payload;
    }
  }
});

export const {
  setHeaderField,
  addDetail,
  updateDetail,
  deleteDetail,
  calculateTotal,
  setItems,
  resetForm,
  setLoading,
  setError
} = salesSlice.actions;

export default salesSlice.reducer;
