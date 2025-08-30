import { AdminPageLayout } from "../../components/admin/AdminPageLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

const notificationStats = [
  { label: "Total Sent", value: "45,891", color: "blue" as const },
  { label: "This Month", value: "8,234", color: "green" as const },
  { label: "Pending", value: "156", color: "yellow" as const },
  { label: "Failed", value: "23", color: "red" as const },
];

export function AdminNotifications() {
  return (
    <AdminPageLayout
      title="Notifications Management"
      description="Send and manage notifications to users and groups"
      searchPlaceholder="Search notifications by content or recipient..."
      stats={notificationStats}
      onCreate={() => {
        /* Open create notification dialog */
      }}
      createLabel="Send Notification"
    >
      <Card>
        <CardHeader>
          <CardTitle>Notification Management Features</CardTitle>
          <CardDescription>
            Comprehensive notification system including:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>• View all sent notifications with search and filter</p>
            <p>• Send custom notifications to specific users or groups</p>
            <p>• Manage notification templates</p>
            <p>• Schedule notifications for future delivery</p>
            <p>• Track delivery status and engagement metrics</p>
            <p>• Bulk notification sending</p>
            <p>• Notification analytics and open rates</p>
          </div>
        </CardContent>
      </Card>
    </AdminPageLayout>
  );
}
