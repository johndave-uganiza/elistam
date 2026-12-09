import { createContext, useState } from "react";
import {
  getItems as fetchItems,
  createItem as createItemRequest,
  updateItem as updateItemRequest,
  deleteItem as deleteItemRequest,
} from "../api/itemService";

const ItemContext = createContext(null);

function ItemProvider({ children }) {
  const [isLoading, setIsLoading] = useState(true);

  const getItems = async () => {
    setIsLoading(true);

    try {
      return await fetchItems();
    } catch (error) {
      console.error("API error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const createItem = async (formData) => {
    setIsLoading(true);

    try {
      return await createItemRequest(formData);
    } catch (error) {
      console.error("API error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateItem = async (id, updatedItem) => {
    setIsLoading(true);

    try {
      return await updateItemRequest(id, updatedItem);
    } catch (error) {
      console.error("API error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteItem = async (id) => {
    try {
      return await deleteItemRequest(id);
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
