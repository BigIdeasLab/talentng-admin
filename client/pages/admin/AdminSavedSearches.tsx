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

export function AdminSavedSearches() {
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
            "/api/v1/saved-searches",
            state.authToken,
          );
          const list = Array.isArray(data) ? data : ((data as any)?.data ?? []);
          setItems(list);
          setFiltered(list);
        } catch {
          const data2 = await apiGet<any[]>(
            "/api/v1/saved-search",
            state.authToken,
          );
          const list2 = Array.isArray(data2)
            ? data2
            : ((data2 as any)?.data ?? []);
          setItems(list2);
          setFiltered(list2);
        }
      } catch (e: any) {
        setError(e.message || "Failed to load saved searches");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [state.authToken]);

  return (
    <AdminPageLayout
      title="Saved Searches"
      description="View and analyze user saved search patterns and behavior"
      searchPlaceholder="Search saved searches by user or terms..."
      onSearch={(q) => {
        const s = q.toLowerCase();
        setFiltered(
          items.filter(
            (x) =>
              (x.name || "").toLowerCase().includes(s) ||
              (x.user?.email || x.userId || "").toLowerCase().includes(s),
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
          <CardTitle>Saved Searches ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="p-2 text-sm text-gray-500">Loading...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Notify</TableHead>
                  <TableHead>Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((x) => (
                  <TableRow key={x.id}>
                    <TableCell>{x.user?.email || x.userId || "—"}</TableCell>
                    <TableCell>{x.name || "—"}</TableCell>
                    <TableCell>{x.notify ? "Yes" : "No"}</TableCell>
                    <TableCell>
                      {x.createdAt
                        ? new Date(x.createdAt).toLocaleDateString()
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
