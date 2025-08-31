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

export function AdminMentorship() {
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
          "/api/v1/mentorships",
          state.authToken,
        );
        const list = Array.isArray(data) ? data : ((data as any)?.data ?? []);
        setItems(list);
        setFiltered(list);
      } catch (e: any) {
        setError(e.message || "Failed to load mentorships");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [state.authToken]);

  return (
    <AdminPageLayout
      title="Mentorship Management"
      description="Manage mentorship sessions, mentors, and mentee relationships"
      searchPlaceholder="Search mentorship sessions by mentor or mentee..."
      onSearch={(q) => {
        const s = q.toLowerCase();
        setFiltered(
          items.filter(
            (m) =>
              (m.topics?.join(", ") || "").toLowerCase().includes(s) ||
              (m.mentor?.email || m.mentorId || "").toLowerCase().includes(s) ||
              (m.mentee?.email || m.menteeId || "").toLowerCase().includes(s),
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
          <CardTitle>Mentorships ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="p-2 text-sm text-gray-500">Loading...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mentor</TableHead>
                  <TableHead>Mentee</TableHead>
                  <TableHead>Topics</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((m) => (
                  <TableRow key={m.id}>
                    <TableCell>
                      {m.mentor?.email || m.mentorId || "—"}
                    </TableCell>
                    <TableCell>
                      {m.mentee?.email || m.menteeId || "—"}
                    </TableCell>
                    <TableCell>
                      {Array.isArray(m.topics) ? m.topics.join(", ") : "—"}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {(m.status || "").toString()}
                      </Badge>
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
