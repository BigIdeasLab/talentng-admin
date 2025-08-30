import { AdminPageLayout } from "../../components/admin/AdminPageLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

const mediaStats = [
  { label: "Total Assets", value: "23,456", color: "blue" as const },
  { label: "Images", value: "18,234", color: "green" as const },
  { label: "Videos", value: "3,456", color: "purple" as const },
  { label: "Documents", value: "1,766", color: "yellow" as const },
];

export function AdminMedia() {
  return (
    <AdminPageLayout
      title="Media Asset Management"
      description="Manage uploaded media assets and content moderation"
      searchPlaceholder="Search media by filename, uploader, or type..."
      stats={mediaStats}
    >
      <Card>
        <CardHeader>
          <CardTitle>Media Management Features</CardTitle>
          <CardDescription>
            Comprehensive media asset management including:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>• View all uploaded media assets</p>
            <p>• Delete inappropriate media assets</p>
            <p>• Content moderation and approval workflows</p>
            <p>• Media usage analytics</p>
            <p>• Storage management and optimization</p>
            <p>• Bulk operations for media management</p>
            <p>• Media categorization and tagging</p>
          </div>
        </CardContent>
      </Card>
    </AdminPageLayout>
  );
}
