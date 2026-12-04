import { createContext, useState } from "react";
import {
  getItems as fetchItems,
  createItem as createItemRequest,
  updateItem as updateItemRequest,
  deleteItem as deleteItemRequest,
} from "../api/itemService";

const ItemContext = createContext(null);

function ItemProvider({ children }) {
  const token = localStorage.getItem("token");
  const [isLoading, setIsLoading] = useState(true);

  const getItems = async () => {
    setIsLoading(true);

    try {
      return await fetchItems(token);
    } catch (error) {
      console.error("API error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const createItem = async (formData) => {
    setIsLoading(true);

    try {
      return await createItemRequest(formData, token);
    } catch (error) {
      console.error("API error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateItem = async (id, updatedItem) => {
    setIsLoading(true);

    try {
      return await updateItemRequest(id, updatedItem, token);
    } catch (error) {
      console.error("API error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteItem = async (id) => {
    try {
      return await deleteItemRequest(id, token);
    } catch (error) {
      console.error("DELETE error:", error);
    }
  };

  return (
    <ItemContext.Provider
      value={{ createItem, getItems, updateItem, deleteItem, isLoading }}
    >
      {children}
    </ItemContext.Provider>
  );
}

export { ItemContext, ItemProvider };
