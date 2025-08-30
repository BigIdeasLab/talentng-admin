import { AdminPageLayout } from "../../components/admin/AdminPageLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

const learningStats = [
  { label: "Total Resources", value: "2,341", color: "blue" as const },
  { label: "Published", value: "1,987", color: "green" as const },
  { label: "Pending Approval", value: "234", color: "yellow" as const },
  { label: "Draft", value: "120", color: "gray" as const },
];

export function AdminLearningResources() {
  return (
    <AdminPageLayout
      title="Learning Resources Management"
      description="Manage learning content, courses, and educational materials"
      searchPlaceholder="Search learning resources by title, category, or author..."
      stats={learningStats}
    >
      <Card>
        <CardHeader>
          <CardTitle>Learning Resources Features</CardTitle>
          <CardDescription>
            Comprehensive learning resource management including:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>
              • View all learning resources with search, filter, and pagination
            </p>
            <p>• Create, Edit, Delete learning resources</p>
            <p>• Approve/Reject pending learning resources</p>
            <p>• Filter by category, difficulty level, author</p>
            <p>• Content moderation and quality control</p>
            <p>• Learning analytics and engagement metrics</p>
            <p>• Resource recommendations and curation</p>
          </div>
        </CardContent>
      </Card>
    </AdminPageLayout>
  );
}
