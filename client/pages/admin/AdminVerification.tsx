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

export function AdminVerification() {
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
        // Try plural then singular per docs
        try {
          const data = await apiGet<any[]>(
            "/api/v1/verification-requests",
            state.authToken,
          );
          const list = Array.isArray(data) ? data : ((data as any)?.data ?? []);
          setItems(list);
          setFiltered(list);
        } catch {
          const data2 = await apiGet<any[]>(
            "/api/v1/verification-request",
            state.authToken,
          );
          const list2 = Array.isArray(data2)
            ? data2
            : ((data2 as any)?.data ?? []);
          setItems(list2);
          setFiltered(list2);
        }
      } catch (e: any) {
        setError(e.message || "Failed to load verification requests");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [state.authToken]);

  return (
    <AdminPageLayout
      title="Verification Requests"
      description="Review and manage user and organization verification requests"
      searchPlaceholder="Search verification requests by user or organization..."
      onSearch={(q) => {
        const s = q.toLowerCase();
        setFiltered(
          items.filter(
            (v) =>
              (v.type || "").toLowerCase().includes(s) ||
              (v.user?.email || v.userId || "").toLowerCase().includes(s),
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
          <CardTitle>Verification Requests ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="p-2 text-sm text-gray-500">Loading...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((v) => (
                  <TableRow key={v.id}>
                    <TableCell>{v.user?.email || v.userId || "—"}</TableCell>
                    <TableCell>{v.type || "—"}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {(v.status || "").toString()}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {v.createdAt
                        ? new Date(v.createdAt).toLocaleDateString()
                        : "—"}
                    </TableCell>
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
