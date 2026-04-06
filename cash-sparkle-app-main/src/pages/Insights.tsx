import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFinanceStore } from "@/store/useFinanceStore";
import { TrendingUp, TrendingDown, BarChart3, Hash } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Insights() {
  const transactions = useFinanceStore((s) => s.transactions);

  const insights = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === "expense");
    const incomes = transactions.filter((t) => t.type === "income");

    // Highest spending category
    const catMap: Record<string, number> = {};
    expenses.forEach((t) => {
      catMap[t.category] = (catMap[t.category] || 0) + t.amount;
    });
    const highestCat = Object.entries(catMap).sort(([, a], [, b]) => b - a)[0];

    // Monthly comparison
    const monthlyMap: Record<string, { income: number; expense: number }> = {};
    transactions.forEach((t) => {
      const m = t.date.slice(0, 7);
      if (!monthlyMap[m]) monthlyMap[m] = { income: 0, expense: 0 };
      if (t.type === "income") monthlyMap[m].income += t.amount;
      else monthlyMap[m].expense += t.amount;
    });
    const months = Object.entries(monthlyMap).sort(([a], [b]) => a.localeCompare(b));

    const totalIncome = incomes.reduce((s, t) => s + t.amount, 0);
    const totalExpense = expenses.reduce((s, t) => s + t.amount, 0);
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome * 100).toFixed(1) : "0";
    const avgTransaction = transactions.length > 0 ? (transactions.reduce((s, t) => s + t.amount, 0) / transactions.length).toFixed(0) : "0";

    return { highestCat, months, totalIncome, totalExpense, savingsRate, avgTransaction, totalCount: transactions.length };
  }, [transactions]);

  const cards = [
    {
      title: "Highest Spending",
      value: insights.highestCat ? insights.highestCat[0] : "N/A",
      sub: insights.highestCat ? `$${insights.highestCat[1].toLocaleString()}` : "",
      icon: TrendingDown,
      color: "text-expense",
      bg: "bg-expense/10",
    },
    {
      title: "Savings Rate",
      value: `${insights.savingsRate}%`,
      sub: "of total income saved",
      icon: TrendingUp,
      color: "text-income",
      bg: "bg-income/10",
    },
    {
      title: "Avg Transaction",
      value: `$${Number(insights.avgTransaction).toLocaleString()}`,
      sub: "per transaction",
      icon: BarChart3,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      title: "Total Transactions",
      value: insights.totalCount.toString(),
      sub: "all time",
      icon: Hash,
      color: "text-chart-3",
      bg: "bg-accent/10",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Insights</h1>
        <p className="text-sm text-muted-foreground">Key financial metrics derived from your data.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, i) => (
          <Card key={c.title} className="glass-card animate-fade-in" style={{ animationDelay: `${i * 80}ms` }}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{c.title}</p>
                <div className={cn("flex h-9 w-9 items-center justify-center rounded-lg", c.bg)}>
                  <c.icon className={cn("h-4 w-4", c.color)} />
                </div>
              </div>
              <p className={cn("mt-2 text-2xl font-bold", c.color)}>{c.value}</p>
              <p className="text-xs text-muted-foreground">{c.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Monthly breakdown */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Monthly Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {insights.months.map(([month, data]) => {
              const label = new Date(month + "-01").toLocaleDateString("en", { month: "long", year: "numeric" });
              const maxVal = Math.max(data.income, data.expense, 1);
              return (
                <div key={month} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground">{label}</span>
                    <span className="text-xs text-muted-foreground">
                      Net: <span className={data.income - data.expense >= 0 ? "text-income" : "text-expense"}>
                        ${(data.income - data.expense).toLocaleString()}
                      </span>
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <div className="h-2 rounded-full bg-secondary overflow-hidden">
                        <div className="h-full rounded-full bg-income transition-all" style={{ width: `${(data.income / maxVal) * 100}%` }} />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="h-2 rounded-full bg-secondary overflow-hidden">
                        <div className="h-full rounded-full bg-expense transition-all" style={{ width: `${(data.expense / maxVal) * 100}%` }} />
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Income: ${data.income.toLocaleString()}</span>
                    <span>Expense: ${data.expense.toLocaleString()}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
