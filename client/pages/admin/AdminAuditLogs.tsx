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

export function AdminAuditLogs() {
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
        try {
          const data = await apiGet<any[]>(
            "/api/v1/audit-logs",
            state.authToken,
          );
          const list = Array.isArray(data) ? data : ((data as any)?.data ?? []);
          setItems(list);
          setFiltered(list);
        } catch {
          const data2 = await apiGet<any[]>(
            "/api/v1/audit-log",
            state.authToken,
          );
          const list2 = Array.isArray(data2)
            ? data2
            : ((data2 as any)?.data ?? []);
          setItems(list2);
          setFiltered(list2);
        }
      } catch (e: any) {
        setError(e.message || "Failed to load audit logs");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [state.authToken]);

  return (
    <AdminPageLayout
      title="Audit Logs"
      description="View system audit logs for platform activity and security"
      searchPlaceholder="Search logs by user, action, or entity..."
      onSearch={(q) => {
        const s = q.toLowerCase();
        setFiltered(
          items.filter(
            (l) =>
              (l.action || "").toLowerCase().includes(s) ||
              (l.entity || "").toLowerCase().includes(s) ||
              (l.user?.email || l.userId || "").toLowerCase().includes(s),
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
          <CardTitle>Audit Logs ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="p-2 text-sm text-gray-500">Loading...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>When</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Entity</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((l) => (
                  <TableRow key={l.id}>
                    <TableCell>
                      {l.createdAt
                        ? new Date(l.createdAt).toLocaleString()
                        : "—"}
                    </TableCell>
                    <TableCell>{l.user?.email || l.userId || "—"}</TableCell>
                    <TableCell>{l.action || "—"}</TableCell>
                    <TableCell>{l.entity || "—"}</TableCell>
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
