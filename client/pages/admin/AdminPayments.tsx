import { AdminPageLayout } from "../../components/admin/AdminPageLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

const paymentStats = [
  { label: "Total Transactions", value: "₦45.2M", color: "blue" as const },
  { label: "This Month", value: "₦8.7M", color: "green" as const },
  { label: "Pending", value: "₦234K", color: "yellow" as const },
  { label: "Failed", value: "₦89K", color: "red" as const },
];

export function AdminPayments() {
  return (
    <AdminPageLayout
      title="Payment & Subscription Management"
      description="Manage payment transactions, subscriptions, and financial data"
      searchPlaceholder="Search transactions by user, amount, or reference..."
      stats={paymentStats}
    >
      <Card>
        <CardHeader>
          <CardTitle>Payment Management Features</CardTitle>
          <CardDescription>
            Comprehensive payment and subscription management including:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>
              • View all payment transactions with search, filter, and
              pagination
            </p>
            <p>• View detailed transaction information</p>
            <p>• Initiate refunds (if backend API supports)</p>
            <p>• View and manage user subscriptions</p>
            <p>• Change subscription plans and status</p>
            <p>• Financial analytics and reports</p>
            <p>• Payment gateway monitoring</p>
          </div>
        </CardContent>
      </Card>
    </AdminPageLayout>
  );
}
