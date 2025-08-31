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
import { Badge as UiBadge } from "../../components/ui/badge";

export function AdminBadges() {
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
          const data = await apiGet<any[]>("/api/v1/badges", state.authToken);
          const list = Array.isArray(data) ? data : ((data as any)?.data ?? []);
          setItems(list);
          setFiltered(list);
        } catch {
          const data2 = await apiGet<any[]>("/api/v1/badge", state.authToken);
          const list2 = Array.isArray(data2)
            ? data2
            : ((data2 as any)?.data ?? []);
          setItems(list2);
          setFiltered(list2);
        }
      } catch (e: any) {
        setError(e.message || "Failed to load badges");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [state.authToken]);

  return (
    <AdminPageLayout
      title="Badges & Achievements"
      description="Manage user badges, achievements, and recognition system"
      searchPlaceholder="Search badges by name or description..."
      onCreate={() => {
        /* Open create badge dialog */
      }}
      createLabel="Create Badge"
      onSearch={(q) => {
        const s = q.toLowerCase();
        setFiltered(
          items.filter(
            (b) =>
              (b.type || "").toLowerCase().includes(s) ||
              (b.user?.email || b.userId || "").toLowerCase().includes(s),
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
          <CardTitle>Badges ({filtered.length})</CardTitle>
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
                  <TableHead>Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((b) => (
                  <TableRow key={b.id}>
                    <TableCell>{b.user?.email || b.userId || "—"}</TableCell>
                    <TableCell>
                      <UiBadge variant="outline">{b.type || "—"}</UiBadge>
                    </TableCell>
                    <TableCell>
                      {b.createdAt
                        ? new Date(b.createdAt).toLocaleDateString()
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
