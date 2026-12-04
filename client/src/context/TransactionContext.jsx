import { createContext, useState } from "react";
import {
  getTransactions as fetchTransactions,
  deleteTransaction as deleteTransactionRequest,
  exportTransactions as fetchTransactionsExport,
} from "../api/transactionService";

const TransactionContext = createContext(null);

function TransactionProvider({ children }) {
  const token = localStorage.getItem("token");
  const [isLoading, setIsLoading] = useState(false);

  const getTransactions = async () => {
    setIsLoading(true);

    try {
      const result = await fetchTransactions(token);
      if (result?.isSuccess) return result;
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteTransaction = async (id) => {
    try {
      return await deleteTransactionRequest(id, token);
    } catch (error) {
      console.error("DELETE error:", error);
    }
  };

  const exportTransaction = async () => {
    setIsLoading(true);

    try {
      const blob = await fetchTransactionsExport(token);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `transactions-as-of-${new Date().toLocaleString()}.csv`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <TransactionContext.Provider
      value={{
        getTransactions,
        exportTransaction,
        deleteTransaction,
        isLoading,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
}

export { TransactionContext, TransactionProvider };
