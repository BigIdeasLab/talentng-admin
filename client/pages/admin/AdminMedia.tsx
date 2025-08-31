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

export function AdminMedia() {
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
        // API may be /media-assets or /media-asset depending on backend; try plural
        const data = await apiGet<any[]>(
          "/api/v1/media-assets",
          state.authToken,
        );
        const list = Array.isArray(data) ? data : ((data as any)?.data ?? []);
        setItems(list);
        setFiltered(list);
      } catch (e1: any) {
        try {
          const data2 = await apiGet<any[]>(
            "/api/v1/media-asset",
            state.authToken,
          );
          const list2 = Array.isArray(data2)
            ? data2
            : ((data2 as any)?.data ?? []);
          setItems(list2);
          setFiltered(list2);
        } catch (e2: any) {
          setError(e2.message || e1.message || "Failed to load media assets");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [state.authToken]);

  return (
    <AdminPageLayout
      title="Media Asset Management"
      description="Manage uploaded media assets and content moderation"
      searchPlaceholder="Search media by filename, uploader, or type..."
      onSearch={(q) => {
        const s = q.toLowerCase();
        setFiltered(
          items.filter(
            (m) =>
              (m.mime || "").toLowerCase().includes(s) ||
              (m.purpose || "").toLowerCase().includes(s) ||
              (m.owner?.email || m.ownerUserId || "").toLowerCase().includes(s),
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
          <CardTitle>Media Assets ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="p-2 text-sm text-gray-500">Loading...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Owner</TableHead>
                  <TableHead>Purpose</TableHead>
                  <TableHead>MIME</TableHead>
                  <TableHead>Size</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((m) => (
                  <TableRow key={m.id}>
                    <TableCell>
                      {m.owner?.email || m.ownerUserId || "—"}
                    </TableCell>
                    <TableCell>{m.purpose || "—"}</TableCell>
                    <TableCell>{m.mime || "—"}</TableCell>
                    <TableCell>
                      {typeof m.sizeBytes === "number"
                        ? `${m.sizeBytes} bytes`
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
