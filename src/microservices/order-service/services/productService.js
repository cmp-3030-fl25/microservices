import axios from "axios";

const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL || "http://localhost:3001";

export const reserveStock = async (productId, quantity) => {
  try {
    const res = await axios.post(`${PRODUCT_SERVICE_URL}/products/reserve`, {
      productId,
      quantity,
    });
    return res.data;
  } catch (err) {
    return { success: false, error: "Product service unavailable" };
  }
};

export const deductStock = async (productId, quantity) => {
  try {
    const res = await axios.post(`${PRODUCT_SERVICE_URL}/products/deduct`, {
      productId,
      quantity,
    });
    return res.data;
  } catch (err) {
    return { success: false, error: "Deduct error" };
  }
};
