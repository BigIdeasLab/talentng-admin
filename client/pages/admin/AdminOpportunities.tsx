import { AdminPageLayout } from "../../components/admin/AdminPageLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

const opportunityStats = [
  { label: "Total Opportunities", value: "1,234", color: "blue" as const },
  { label: "Active", value: "987", color: "green" as const },
  { label: "Draft", value: "156", color: "yellow" as const },
  { label: "Closed", value: "91", color: "red" as const },
];

export function AdminOpportunities() {
  return (
    <AdminPageLayout
      title="Opportunity Management"
      description="Manage job opportunities, their status, and associated applications"
      searchPlaceholder="Search opportunities by title, company, or location..."
      stats={opportunityStats}
    >
      <Card>
        <CardHeader>
          <CardTitle>Opportunity Management</CardTitle>
          <CardDescription>
            This page will contain comprehensive opportunity management features
            including:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>• View all opportunities with search, filter, and pagination</p>
            <p>• View detailed opportunity listings</p>
            <p>• Create, Edit, Delete opportunities</p>
            <p>• Change opportunity status (Active, Closed, Draft)</p>
            <p>• Manage applications for each opportunity</p>
            <p>• Filter by company, location, job type, salary range</p>
            <p>• Bulk actions for multiple opportunities</p>
          </div>
        </CardContent>
      </Card>
    </AdminPageLayout>
  );
}
