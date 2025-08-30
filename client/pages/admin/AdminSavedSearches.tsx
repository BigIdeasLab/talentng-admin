import { AdminPageLayout } from "../../components/admin/AdminPageLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

const searchStats = [
  { label: "Total Saved Searches", value: "8,924", color: "blue" as const },
  { label: "Active Users", value: "3,456", color: "green" as const },
  { label: "This Month", value: "1,234", color: "purple" as const },
  { label: "Popular Terms", value: "567", color: "yellow" as const },
];

export function AdminSavedSearches() {
  return (
    <AdminPageLayout
      title="Saved Searches"
      description="View and analyze user saved search patterns and behavior"
      searchPlaceholder="Search saved searches by user or terms..."
      stats={searchStats}
    >
      <Card>
        <CardHeader>
          <CardTitle>Saved Search Analytics</CardTitle>
          <CardDescription>
            User search behavior analysis including:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>• View users' saved search queries with search and filter</p>
            <p>• Analyze popular search terms and trends</p>
            <p>• User search behavior patterns</p>
            <p>• Search performance metrics</p>
            <p>• Content gap analysis based on searches</p>
            <p>• Search-to-conversion analytics</p>
            <p>• Export search data for analysis</p>
          </div>
        </CardContent>
      </Card>
    </AdminPageLayout>
  );
}
