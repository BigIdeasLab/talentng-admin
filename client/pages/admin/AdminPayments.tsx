import { useEffect, useState } from "react";
import { useApp } from "../../contexts/AppContext";
import { apiGet } from "../../lib/http";
import { AdminPageLayout } from "../../components/admin/AdminPageLayout";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { Badge } from "../../components/ui/badge";

export function AdminPayments() {
  const { state } = useApp();
  const [items, setItems] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await apiGet<any[]>(
          "/api/v1/payment-transactions",
          state.authToken,
        );
        const list = Array.isArray(data) ? data : ((data as any)?.data ?? []);
        setItems(list);
        setFiltered(list);
      } catch (e: any) {
        setError(e.message || "Failed to load transactions");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [state.authToken]);

  return (
    <AdminPageLayout
      title="Payment & Subscription Management"
      description="Manage payment transactions, subscriptions, and financial data"
      searchPlaceholder="Search transactions by user, amount, or reference..."
      onSearch={(q) => {
        const s = q.toLowerCase();
        setFiltered(
          items.filter(
            (t) =>
              String(t.amount || "")
                .toLowerCase()
                .includes(s) ||
              (t.reference || "").toLowerCase().includes(s) ||
              (t.user?.email || t.userId || "").toLowerCase().includes(s),
          ),
        );
      }}
    >
      {error && (
        <Card className="border-red-200">
          <CardContent className="p-4 text-red-600">{error}</CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Transactions ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="p-2 text-sm text-gray-500">Loading...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Currency</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Reference</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell>{t.user?.email || t.userId || "—"}</TableCell>
                    <TableCell>{t.amount}</TableCell>
                    <TableCell>{t.currency}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {(t.status || "").toString()}
                      </Badge>
                    </TableCell>
                    <TableCell>{t.method || "—"}</TableCell>
                    <TableCell>{t.reference || "—"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </AdminPageLayout>
  );
}
