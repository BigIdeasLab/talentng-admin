import { AdminPageLayout } from "../../components/admin/AdminPageLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

const badgeStats = [
  { label: "Total Badges", value: "156", color: "blue" as const },
  { label: "Awarded This Month", value: "892", color: "green" as const },
  { label: "Active Badges", value: "134", color: "purple" as const },
  { label: "Draft Badges", value: "22", color: "yellow" as const },
];

export function AdminBadges() {
  return (
    <AdminPageLayout
      title="Badges & Achievements"
      description="Manage user badges, achievements, and recognition system"
      searchPlaceholder="Search badges by name or description..."
      stats={badgeStats}
      onCreate={() => {
        /* Open create badge dialog */
      }}
      createLabel="Create Badge"
    >
      <Card>
        <CardHeader>
          <CardTitle>Badge Management Features</CardTitle>
          <CardDescription>
            Comprehensive badge and achievement system including:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>• View all awarded badges with search and filter</p>
            <p>• Create and manage badge types</p>
            <p>• Award new badges to users manually</p>
            <p>• Set up automated badge criteria</p>
            <p>• Badge analytics and achievement metrics</p>
            <p>• User badge progress tracking</p>
            <p>• Badge leaderboards and rankings</p>
          </div>
        </CardContent>
      </Card>
    </AdminPageLayout>
  );
}
