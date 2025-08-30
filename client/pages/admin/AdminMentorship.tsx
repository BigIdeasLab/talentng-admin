import { AdminPageLayout } from "../../components/admin/AdminPageLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

const mentorshipStats = [
  { label: "Total Sessions", value: "1,567", color: "blue" as const },
  { label: "Active Mentors", value: "234", color: "green" as const },
  { label: "Completed Sessions", value: "1,234", color: "purple" as const },
  { label: "Pending Requests", value: "89", color: "yellow" as const },
];

export function AdminMentorship() {
  return (
    <AdminPageLayout
      title="Mentorship Management"
      description="Manage mentorship sessions, mentors, and mentee relationships"
      searchPlaceholder="Search mentorship sessions by mentor or mentee..."
      stats={mentorshipStats}
    >
      <Card>
        <CardHeader>
          <CardTitle>Mentorship Management Features</CardTitle>
          <CardDescription>
            Comprehensive mentorship management including:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>
              • View all mentorship listings/sessions with search, filter, and
              pagination
            </p>
            <p>• Manage mentorship session statuses</p>
            <p>• View mentor/mentee details and profiles</p>
            <p>• Monitor session quality and feedback</p>
            <p>• Approve/reject mentor applications</p>
            <p>• Mentorship analytics and success metrics</p>
            <p>• Handle disputes and issues</p>
          </div>
        </CardContent>
      </Card>
    </AdminPageLayout>
  );
}
