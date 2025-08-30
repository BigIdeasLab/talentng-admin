import { AdminPageLayout } from "../../components/admin/AdminPageLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

const verificationStats = [
  { label: "Total Requests", value: "456", color: "blue" as const },
  { label: "Pending Review", value: "89", color: "yellow" as const },
  { label: "Approved", value: "312", color: "green" as const },
  { label: "Rejected", value: "55", color: "red" as const },
];

export function AdminVerification() {
  return (
    <AdminPageLayout
      title="Verification Requests"
      description="Review and manage user and organization verification requests"
      searchPlaceholder="Search verification requests by user or organization..."
      stats={verificationStats}
    >
      <Card>
        <CardHeader>
          <CardTitle>Verification Management Features</CardTitle>
          <CardDescription>
            Comprehensive verification system including:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>
              • View all verification requests (KYC, Organization) with search
              and filter
            </p>
            <p>• Approve or Reject verification requests</p>
            <p>• Add review notes and feedback</p>
            <p>• Document verification workflows</p>
            <p>• Identity verification processes</p>
            <p>• Organization legitimacy checks</p>
            <p>• Verification analytics and approval rates</p>
          </div>
        </CardContent>
      </Card>
    </AdminPageLayout>
  );
}
