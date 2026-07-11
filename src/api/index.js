import axios from "axios";

const BASE_URL = import.meta.env.VITE_BACKEND_URL;

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

axiosInstance.interceptors.request.use(
    async (config) => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

//products
export const fetchProducts = () => axiosInstance.get('/product/fetch-all-products');

//orders
export const placeOrder = (data) => axiosInstance.post('/order/create-order', data);
export const placeCollectionOrder = (data) => axiosInstance.post('/order/create-collection-order', data);
export const fetchOrders = (shop) => axiosInstance.get(`/order/fetch/${shop}`);
export const fetchSingleOrder = (id) => axiosInstance.get(`/order/fetch/user-order/${id}`);
export const fetchLimitedOrders = (shop) => axiosInstance.get(`/order/fetch/${shop}?limit=3`)

//shopify saving
export const saveDescription = (data) => axiosInstance.post('/shopify/update-productDescription', data);
export const saveMetaDescription = (data) => axiosInstance.post('/shopify/update-metaDesc', data);
export const saveUrl = (data) => axiosInstance.post('/shopify/update-urlHandle', data);

//plans
export const fetchPlans = () => axiosInstance.get('/plans/fetch');

//billing
export const createBilling = (data) => axiosInstance.post('/billing/create-billing', data);
export const extraCreditsBuy = (credits) => axiosInstance.post('/billing/extra-credits', credits);

//dashboard
export const fetchInfo = () => axiosInstance.get('/dashboard/user-info');
export const fetchSubInfo = () => axiosInstance.get('/dashboard/status');

//autopilot
export const createAutoPilot = (data) => axiosInstance.post('/autopilot/create-autopilot', data);
export const fetchAutoPilot = (shop) => axiosInstance.get(`/autopilot/fetch/${shop}`);