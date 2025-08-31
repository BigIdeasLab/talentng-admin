import { useEffect, useMemo, useState } from "react";
import { useApp } from "../../contexts/AppContext";
import { apiGet } from "../../lib/http";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  Users,
  Building2,
  Briefcase,
  FileText,
  TrendingUp,
  Clock,
  BarChart3,
  Activity,
  Bell,
} from "lucide-react";

export function AdminDashboard() {
  const { state } = useApp();
  const [selectedTimeRange, setSelectedTimeRange] = useState("7d");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [stats, setStats] = useState<{
    totalUsers: number;
    newUsersLastPeriod: number;
    totalOrganizations: number;
    newOrganizationsLastPeriod: number;
    activeOpportunities: number;
    newOpportunitiesLastPeriod: number;
    totalApplications: number;
    newApplicationsLastPeriod: number;
  } | null>(null);

  const [tasks, setTasks] = useState<{
    pendingVerificationRequests: number;
    pendingContentReports: number;
    pendingPaymentIssues: number;
  } | null>(null);

  const [activity, setActivity] = useState<any[]>([]);

  useEffect(() => {
    const fetchAll = async () => {
      if (!state.authToken) return;
      setLoading(true);
      setError(null);
      try {
        const [statsRes, tasksRes, activityRes] = await Promise.all([
          apiGet<any>("/api/v1/admin/dashboard/stats", state.authToken),
          apiGet<any>("/api/v1/admin/tasks/summary", state.authToken),
          apiGet<any[]>("/api/v1/audit-logs", state.authToken, {
            limit: 10,
            sortBy: "createdAt:desc",
          }),
        ]);

        setStats(statsRes ?? null);
        setTasks(tasksRes ?? null);
        setActivity(
          Array.isArray(activityRes)
            ? activityRes
            : ((activityRes as any)?.data ?? []),
        );
      } catch (e: any) {
        setError(e.message || "Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [state.authToken]);

  const cards = useMemo(() => {
    return [
      {
        title: "Total Users",
        value: stats?.totalUsers ?? 0,
        change: stats ? `+${stats.newUsersLastPeriod}` : "+0",
        icon: Users,
        colorClass: "text-blue-600",
      },
      {
        title: "Organizations",
        value: stats?.totalOrganizations ?? 0,
        change: stats ? `+${stats.newOrganizationsLastPeriod}` : "+0",
        icon: Building2,
        colorClass: "text-green-600",
      },
      {
        title: "Active Opportunities",
        value: stats?.activeOpportunities ?? 0,
        change: stats ? `+${stats.newOpportunitiesLastPeriod}` : "+0",
        icon: Briefcase,
        colorClass: "text-purple-600",
      },
      {
        title: "Applications",
        value: stats?.totalApplications ?? 0,
        change: stats ? `+${stats.newApplicationsLastPeriod}` : "+0",
        icon: FileText,
        colorClass: "text-orange-600",
      },
    ];
  }, [stats]);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Overview of platform activity and administrative tasks
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={selectedTimeRange}
            onChange={(e) => setSelectedTimeRange(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm"
          >
            <option value="24h">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <Button variant="outline" size="sm">
            <BarChart3 className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {error && (
        <Card className="border-red-200">
          <CardContent className="p-4 text-red-600">{error}</CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <IconComponent className={`w-4 h-4 ${stat.colorClass}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">
                  {stat.value}
                </div>
                <div className="flex items-center space-x-1 text-xs text-gray-500">
                  <TrendingUp className="w-3 h-3 text-green-500" />
                  <span className="text-green-600">{stat.change}</span>
                  <span>since last period</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Pending Tasks</span>
            </CardTitle>
            <CardDescription>
              Administrative tasks requiring attention
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                title: "Verification Requests",
                count: tasks?.pendingVerificationRequests ?? 0,
                urgency: "high" as const,
                description: "Organization and user verifications pending",
              },
              {
                title: "Content Reports",
                count: tasks?.pendingContentReports ?? 0,
                urgency: "medium" as const,
                description: "Reported content awaiting review",
              },
              {
                title: "Payment Issues",
                count: tasks?.pendingPaymentIssues ?? 0,
                urgency: "high" as const,
                description: "Transaction disputes requiring attention",
              },
            ].map((task, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="text-sm font-medium text-gray-900">
                      {task.title}
                    </h4>
                    <Badge
                      variant={
                        task.urgency === "high"
                          ? "destructive"
                          : task.urgency === "medium"
                            ? "default"
                            : "secondary"
                      }
                      className="text-xs"
                    >
                      {task.count}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {task.description}
                  </p>
                </div>
                <Button variant="ghost" size="sm">
                  View
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="w-5 h-5" />
              <span>Recent Activity</span>
            </CardTitle>
            <CardDescription>
              Latest platform activities and events
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activity.map((log: any) => (
                <div
                  key={log.id}
                  className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg"
                >
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <Activity className="w-4 h-4 text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">
                      {log.message ||
                        `${log.action || "action"} on ${log.entity || "entity"}`}
                    </p>
                    <p className="text-xs text-gray-500">
                      {log.createdAt
                        ? new Date(log.createdAt).toLocaleString()
                        : ""}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <Button variant="outline" className="w-full">
                View All Activity
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common administrative tasks and shortcuts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center space-y-2"
            >
              <Users className="w-6 h-6" />
              <span className="text-sm">Create User</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center space-y-2"
            >
              <Building2 className="w-6 h-6" />
              <span className="text-sm">Add Organization</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center space-y-2"
            >
              <Bell className="w-6 h-6" />
              <span className="text-sm">Send Notification</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center space-y-2"
            >
              <BarChart3 className="w-6 h-6" />
              <span className="text-sm">View Analytics</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
