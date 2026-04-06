import TransactionTable from "@/components/transactions/TransactionTable";

export default function Transactions() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Transactions</h1>
        <p className="text-sm text-muted-foreground">Manage and review your financial transactions.</p>
      </div>
      <TransactionTable />
    </div>
  );
}
