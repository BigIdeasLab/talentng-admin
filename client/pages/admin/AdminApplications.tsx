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

export function AdminApplications() {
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
          "/api/v1/applications",
          state.authToken,
        );
        const list = Array.isArray(data) ? data : ((data as any)?.data ?? []);
        setItems(list);
        setFiltered(list);
      } catch (e: any) {
        setError(e.message || "Failed to load applications");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [state.authToken]);

  return (
    <AdminPageLayout
      title="Application Management"
      description="Manage job applications and their status across all opportunities"
      searchPlaceholder="Search applications by applicant name or opportunity..."
      onSearch={(q) => {
        const s = q.toLowerCase();
        setFiltered(
          items.filter(
            (a) =>
              (a.user?.email || a.userEmail || "").toLowerCase().includes(s) ||
              (a.opportunity?.title || a.opportunityTitle || "")
                .toLowerCase()
                .includes(s),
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
          <CardTitle>Applications ({filtered.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="p-2 text-sm text-gray-500">Loading...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Applicant</TableHead>
                  <TableHead>Opportunity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Applied</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((a) => (
                  <TableRow key={a.id}>
                    <TableCell>{a.user?.email || a.userEmail || "—"}</TableCell>
                    <TableCell>
                      {a.opportunity?.title || a.opportunityTitle || "—"}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        {(a.status || "").toString()}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {a.createdAt
                        ? new Date(a.createdAt).toLocaleDateString()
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
