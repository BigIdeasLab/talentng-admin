import { AdminPageLayout } from "../../components/admin/AdminPageLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

const applicationStats = [
  { label: "Total Applications", value: "8,921", color: "blue" as const },
  { label: "Applied", value: "5,234", color: "yellow" as const },
  { label: "Shortlisted", value: "2,187", color: "green" as const },
  { label: "Hired", value: "1,500", color: "purple" as const },
];

export function AdminApplications() {
  return (
    <AdminPageLayout
      title="Application Management"
      description="Manage job applications and their status across all opportunities"
      searchPlaceholder="Search applications by applicant name or opportunity..."
      stats={applicationStats}
    >
      <Card>
        <CardHeader>
          <CardTitle>Application Management Features</CardTitle>
          <CardDescription>
            Comprehensive application management system including:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>• View all applications with search, filter, and pagination</p>
            <p>• View detailed application submissions</p>
            <p>
              • Update application status (Applied, Shortlisted, Rejected,
              Hired)
            </p>
            <p>• Filter by opportunity, applicant, status, date range</p>
            <p>• Bulk status updates</p>
            <p>• Application analytics and metrics</p>
            <p>• Export application data</p>
          </div>
        </CardContent>
      </Card>
    </AdminPageLayout>
  );
}
