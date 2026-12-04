import { createContext, useState } from "react";
import {
  createOrder as createOrderRequest,
  addOrderDetail as addOrderDetailRequest,
  updateOrder as updateOrderRequest,
  confirmOrder as confirmOrderRequest,
  getOrder as fetchOrder,
} from "../api/orderService";

const OrderContext = createContext(null);

function OrderProvider({ children }) {
  const token = localStorage.getItem("token");
  const [isLoading, setIsLoading] = useState(false);

  const createOrder = async (orderDetail) => {
    setIsLoading(true);

    try {
      return await createOrderRequest(orderDetail, token);
    } catch (error) {
      console.error("An error occurred while creating the order:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const addOrderDetail = async (orderId, orderDetail) => {
    setIsLoading(true);

    try {
      return await addOrderDetailRequest(orderId, orderDetail, token);
    } catch (error) {
      console.error("An error occurred while creating the order:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateOrder = async (id, order) => {
    setIsLoading(true);

    try {
      return await updateOrderRequest(id, order, token);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const confirmOrder = async (id, paymentMethod) => {
    setIsLoading(true);

    try {
      return await confirmOrderRequest(id, paymentMethod, token);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const getOrder = async () => {
    setIsLoading(true);

    try {
      return await fetchOrder(token);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <OrderContext.Provider
      value={{
        getOrder,
        createOrder,
        isLoading,
        confirmOrder,
        updateOrder,
        addOrderDetail,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export { OrderContext, OrderProvider };
