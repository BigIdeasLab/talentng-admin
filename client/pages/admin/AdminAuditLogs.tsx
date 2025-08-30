import { AdminPageLayout } from "../../components/admin/AdminPageLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

const auditStats = [
  { label: "Total Logs", value: "145,892", color: "blue" as const },
  { label: "Today", value: "2,341", color: "green" as const },
  { label: "Critical Events", value: "23", color: "red" as const },
  { label: "User Actions", value: "1,789", color: "purple" as const },
];

export function AdminAuditLogs() {
  return (
    <AdminPageLayout
      title="Audit Logs"
      description="View system audit logs and user activity tracking"
      searchPlaceholder="Search logs by user, action, or entity..."
      stats={auditStats}
    >
      <Card>
        <CardHeader>
          <CardTitle>Audit Log Features</CardTitle>
          <CardDescription>
            Comprehensive audit logging system including:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>
              • View all audit log entries with search, filter, and pagination
            </p>
            <p>• Filter by user, action, entity, entity ID, and date range</p>
            <p>• Track user login/logout activities</p>
            <p>• Monitor data changes and modifications</p>
            <p>• Security event monitoring</p>
            <p>• Export audit logs for compliance</p>
            <p>• Real-time activity monitoring</p>
          </div>
        </CardContent>
      </Card>
    </AdminPageLayout>
  );
}
