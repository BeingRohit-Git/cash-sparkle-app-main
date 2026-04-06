import { useMemo, useState } from "react";
import { Pencil, Trash2, Plus, Search, ArrowUpDown } from "lucide-react";
import { useFinanceStore, Transaction } from "@/store/useFinanceStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import TransactionDialog from "./TransactionDialog";

export default function TransactionTable() {
  const { transactions, filters, setFilters, role, deleteTransaction } = useFinanceStore();
  const [editTx, setEditTx] = useState<Transaction | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const filtered = useMemo(() => {
    let list = [...transactions];
    if (filters.type !== "all") list = list.filter((t) => t.type === filters.type);
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter((t) => t.category.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
    }
    list.sort((a, b) => {
      const mul = filters.sortOrder === "asc" ? 1 : -1;
      if (filters.sortBy === "date") return mul * a.date.localeCompare(b.date);
      return mul * (a.amount - b.amount);
    });
    return list;
  }, [transactions, filters]);

  const toggleSort = (by: "date" | "amount") => {
    if (filters.sortBy === by) setFilters({ sortOrder: filters.sortOrder === "asc" ? "desc" : "asc" });
    else setFilters({ sortBy: by, sortOrder: "desc" });
  };

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search transactions..."
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2">
          <Select value={filters.type} onValueChange={(v: any) => setFilters({ type: v })}>
            <SelectTrigger className="w-32 h-9 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="income">Income</SelectItem>
              <SelectItem value="expense">Expense</SelectItem>
            </SelectContent>
          </Select>
          {role === "admin" && (
            <Button size="sm" onClick={() => setShowAdd(true)} className="gap-1.5">
              <Plus className="h-4 w-4" /> Add
            </Button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/50">
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                <button onClick={() => toggleSort("date")} className="flex items-center gap-1 hover:text-foreground transition-colors">
                  Date <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Description</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Category</th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">Type</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                <button onClick={() => toggleSort("amount")} className="ml-auto flex items-center gap-1 hover:text-foreground transition-colors">
                  Amount <ArrowUpDown className="h-3 w-3" />
                </button>
              </th>
              {role === "admin" && <th className="px-4 py-3 text-right font-medium text-muted-foreground">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={role === "admin" ? 6 : 5} className="px-4 py-12 text-center text-muted-foreground">
                  No transactions found.
                </td>
              </tr>
            ) : (
              filtered.map((t) => (
                <tr key={t.id} className="border-b border-border/50 last:border-0 hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-3 text-muted-foreground">{new Date(t.date).toLocaleDateString()}</td>
                  <td className="px-4 py-3 font-medium text-foreground">{t.description}</td>
                  <td className="px-4 py-3">
                    <Badge variant="secondary" className="text-xs font-normal">{t.category}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className={cn("text-xs", t.type === "income" ? "text-income border-income/30" : "text-expense border-expense/30")}>
                      {t.type}
                    </Badge>
                  </td>
                  <td className={cn("px-4 py-3 text-right font-semibold", t.type === "income" ? "text-income" : "text-expense")}>
                    {t.type === "income" ? "+" : "-"}${t.amount.toLocaleString()}
                  </td>
                  {role === "admin" && (
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setEditTx(t)}>
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => deleteTransaction(t.id)}>
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showAdd && <TransactionDialog onClose={() => setShowAdd(false)} />}
      {editTx && <TransactionDialog transaction={editTx} onClose={() => setEditTx(null)} />}
    </div>
  );
}
