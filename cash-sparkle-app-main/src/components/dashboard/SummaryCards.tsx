import { useMemo } from "react";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useFinanceStore } from "@/store/useFinanceStore";
import { cn } from "@/lib/utils";

export default function SummaryCards() {
  const transactions = useFinanceStore((s) => s.transactions);

  const { totalIncome, totalExpenses, balance } = useMemo(() => {
    const inc = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const exp = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    return { totalIncome: inc, totalExpenses: exp, balance: inc - exp };
  }, [transactions]);

  const cards = [
    { label: "Total Balance", value: balance, icon: Wallet, color: "text-primary", bg: "bg-primary/10" },
    { label: "Total Income", value: totalIncome, icon: TrendingUp, color: "text-income", bg: "bg-income/10" },
    { label: "Total Expenses", value: totalExpenses, icon: TrendingDown, color: "text-expense", bg: "bg-expense/10" },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {cards.map((c) => (
        <Card key={c.label} className="glass-card animate-fade-in">
          <CardContent className="flex items-center gap-4 p-5">
            <div className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl", c.bg)}>
              <c.icon className={cn("h-5 w-5", c.color)} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{c.label}</p>
              <p className={cn("text-2xl font-bold tracking-tight", c.color)}>
                ${c.value.toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
