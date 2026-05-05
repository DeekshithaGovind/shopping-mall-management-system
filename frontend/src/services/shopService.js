import axios from 'axios';

const BASE_URL = 'http://localhost:8080/shops';

const shopService = {
  getAllShops: async () => {
    const response = await axios.get(BASE_URL);
    return response.data;
  },
  
  getShopById: async (id) => {
    const response = await axios.get(`${BASE_URL}/${id}`);
    return response.data;
  },

  createShop: async (shopData) => {
    const response = await axios.post(BASE_URL, shopData);
    return response.data;
  },

  updateShop: async (id, shopData) => {
    const response = await axios.put(`${BASE_URL}/${id}`, shopData);
    return response.data;
  },

  deleteShop: async (id) => {
    const response = await axios.delete(`${BASE_URL}/${id}`);
    return response.data;
  },

  addEmployee: async (shopId, employeeData) => {
    const response = await axios.post(`${BASE_URL}/${shopId}/employees`, employeeData);
    return response.data;
  },

  addItem: async (shopId, itemData) => {
    const response = await axios.post(`${BASE_URL}/${shopId}/items`, itemData);
    return response.data;
  }
};

export default shopService;
