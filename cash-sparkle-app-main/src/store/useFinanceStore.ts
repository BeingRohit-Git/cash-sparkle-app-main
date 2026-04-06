import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Role = "viewer" | "admin";
export type TransactionType = "income" | "expense";
export type Category = "Food" | "Travel" | "Bills" | "Shopping" | "Entertainment" | "Salary" | "Freelance" | "Investment" | "Health" | "Education";

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: Category;
  type: TransactionType;
  description: string;
}

interface Filters {
  search: string;
  type: TransactionType | "all";
  sortBy: "date" | "amount";
  sortOrder: "asc" | "desc";
}

interface FinanceState {
  transactions: Transaction[];
  role: Role;
  filters: Filters;
  darkMode: boolean;
  setRole: (role: Role) => void;
  setFilters: (filters: Partial<Filters>) => void;
  addTransaction: (t: Omit<Transaction, "id">) => void;
  editTransaction: (id: string, t: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  toggleDarkMode: () => void;
}

const mockTransactions: Transaction[] = [
  { id: "1", date: "2024-01-05", amount: 5200, category: "Salary", type: "income", description: "Monthly salary" },
  { id: "2", date: "2024-01-08", amount: 45, category: "Food", type: "expense", description: "Groceries" },
  { id: "3", date: "2024-01-12", amount: 120, category: "Bills", type: "expense", description: "Electricity bill" },
  { id: "4", date: "2024-01-15", amount: 800, category: "Freelance", type: "income", description: "Web design project" },
  { id: "5", date: "2024-01-18", amount: 65, category: "Entertainment", type: "expense", description: "Movie tickets" },
  { id: "6", date: "2024-01-22", amount: 350, category: "Travel", type: "expense", description: "Weekend trip" },
  { id: "7", date: "2024-02-01", amount: 5200, category: "Salary", type: "income", description: "Monthly salary" },
  { id: "8", date: "2024-02-05", amount: 90, category: "Food", type: "expense", description: "Restaurant dinner" },
  { id: "9", date: "2024-02-10", amount: 200, category: "Shopping", type: "expense", description: "New shoes" },
  { id: "10", date: "2024-02-14", amount: 1500, category: "Investment", type: "income", description: "Stock dividends" },
  { id: "11", date: "2024-02-18", amount: 75, category: "Health", type: "expense", description: "Gym membership" },
  { id: "12", date: "2024-02-22", amount: 150, category: "Education", type: "expense", description: "Online course" },
  { id: "13", date: "2024-03-01", amount: 5200, category: "Salary", type: "income", description: "Monthly salary" },
  { id: "14", date: "2024-03-06", amount: 55, category: "Food", type: "expense", description: "Coffee supplies" },
  { id: "15", date: "2024-03-10", amount: 180, category: "Bills", type: "expense", description: "Internet bill" },
  { id: "16", date: "2024-03-15", amount: 600, category: "Freelance", type: "income", description: "Logo design" },
  { id: "17", date: "2024-03-20", amount: 420, category: "Travel", type: "expense", description: "Flight booking" },
  { id: "18", date: "2024-03-25", amount: 110, category: "Shopping", type: "expense", description: "Electronics" },
  { id: "19", date: "2024-04-01", amount: 5200, category: "Salary", type: "income", description: "Monthly salary" },
  { id: "20", date: "2024-04-08", amount: 70, category: "Food", type: "expense", description: "Weekly groceries" },
];

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set) => ({
      transactions: mockTransactions,
      role: "admin",
      filters: { search: "", type: "all", sortBy: "date", sortOrder: "desc" },
      darkMode: false,
      setRole: (role) => set({ role }),
      setFilters: (filters) => set((s) => ({ filters: { ...s.filters, ...filters } })),
      addTransaction: (t) =>
        set((s) => ({
          transactions: [{ ...t, id: crypto.randomUUID() }, ...s.transactions],
        })),
      editTransaction: (id, updates) =>
        set((s) => ({
          transactions: s.transactions.map((t) => (t.id === id ? { ...t, ...updates } : t)),
        })),
      deleteTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((t) => t.id !== id),
        })),
      toggleDarkMode: () =>
        set((s) => {
          const next = !s.darkMode;
          document.documentElement.classList.toggle("dark", next);
          return { darkMode: next };
        }),
    }),
    { name: "finance-store" }
  )
);
