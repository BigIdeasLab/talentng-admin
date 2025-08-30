import { AdminPageLayout } from "../../components/admin/AdminPageLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

const reportStats = [
  { label: "Total Reports", value: "287", color: "blue" as const },
  { label: "Pending Review", value: "45", color: "yellow" as const },
  { label: "Resolved", value: "198", color: "green" as const },
  { label: "Dismissed", value: "44", color: "gray" as const },
];

export function AdminReports() {
  return (
    <AdminPageLayout
      title="Reports Management"
      description="Manage reported content and user behavior violations"
      searchPlaceholder="Search reports by content, reporter, or type..."
      stats={reportStats}
    >
      <Card>
        <CardHeader>
          <CardTitle>Report Management Features</CardTitle>
          <CardDescription>
            Comprehensive report management system including:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>• View all reported content/users with search and filter</p>
            <p>
              • Update report status (Pending, Reviewed, Resolved, Dismissed)
            </p>
            <p>• View details of reported entities</p>
            <p>• Content moderation workflows</p>
            <p>• Reporter and reported user management</p>
            <p>• Automated flagging and review queues</p>
            <p>• Report analytics and trends</p>
          </div>
        </CardContent>
      </Card>
    </AdminPageLayout>
  );
}
