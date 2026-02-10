import axios from 'axios';
import { API_ENDPOINTS } from './endpoints';

// Service for fetching items from item_master
export const fetchItemsService = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.ITEMS);
    return { success: true, data: response.data };
  } catch (error) {
    console.error('Fetch items error:', error);
    return { success: false, error: error.message };
  }
};

// Service for fetching headers
export const fetchHeadersService = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.HEADERS);
    return { success: true, data: response.data };
  } catch (error) {
    console.error('Fetch headers error:', error);
    return { success: false, error: error.message };
  }
};

// Service for fetching details
export const fetchDetailsService = async () => {
  try {
    const response = await axios.get(API_ENDPOINTS.DETAILS);
    return { success: true, data: response.data };
  } catch (error) {
    console.error('Fetch details error:', error);
    return { success: false, error: error.message };
  }
};

// Service for saving voucher (header + details)
export const saveVoucherService = async (payload) => {
  try {
    const response = await axios.post(API_ENDPOINTS.SAVE_VOUCHER, payload);
    return { success: true, data: response.data };
  } catch (error) {
    console.error('Save voucher error:', error);
    return { success: false, error: error.response?.data?.message || error.message };
  }
};
