import { useState, useEffect } from "react";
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
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  Activity,
  Bell,
} from "lucide-react";

// Mock data for dashboard stats
const dashboardStats = [
  {
    title: "Total Users",
    value: "12,847",
    change: "+12%",
    trend: "up",
    icon: Users,
    color: "blue",
  },
  {
    title: "Organizations",
    value: "487",
    change: "+8%",
    trend: "up",
    icon: Building2,
    color: "green",
  },
  {
    title: "Active Opportunities",
    value: "1,234",
    change: "+15%",
    trend: "up",
    icon: Briefcase,
    color: "purple",
  },
  {
    title: "Applications",
    value: "8,921",
    change: "+23%",
    trend: "up",
    icon: FileText,
    color: "orange",
  },
];

const recentActivity = [
  {
    type: "user_registration",
    message: "New user John Doe registered",
    time: "2 minutes ago",
    icon: Users,
    color: "blue",
  },
  {
    type: "opportunity_posted",
    message: "TechCorp posted Senior Developer position",
    time: "15 minutes ago",
    icon: Briefcase,
    color: "green",
  },
  {
    type: "application_submitted",
    message: "Jane Smith applied for Product Manager role",
    time: "32 minutes ago",
    icon: FileText,
    color: "purple",
  },
  {
    type: "organization_verified",
    message: "StartupXYZ verification approved",
    time: "1 hour ago",
    icon: CheckCircle,
    color: "green",
  },
  {
    type: "report_submitted",
    message: "New content report submitted",
    time: "2 hours ago",
    icon: AlertTriangle,
    color: "red",
  },
];

const pendingTasks = [
  {
    title: "Verification Requests",
    count: 23,
    urgency: "high",
    description: "Organization and user verifications pending",
  },
  {
    title: "Content Reports",
    count: 7,
    urgency: "medium",
    description: "Reported content awaiting review",
  },
  {
    title: "Payment Issues",
    count: 3,
    urgency: "high",
    description: "Transaction disputes requiring attention",
  },
  {
    title: "System Alerts",
    count: 12,
    urgency: "low",
    description: "Non-critical system notifications",
  },
];

export function AdminDashboard() {
  const [selectedTimeRange, setSelectedTimeRange] = useState("7d");

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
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

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dashboardStats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <IconComponent className={`w-4 h-4 text-${stat.color}-600`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">
                  {stat.value}
                </div>
                <div className="flex items-center space-x-1 text-xs text-gray-500">
                  <TrendingUp className="w-3 h-3 text-green-500" />
                  <span className="text-green-600">{stat.change}</span>
                  <span>from last period</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Tasks */}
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
            {pendingTasks.map((task, index) => (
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

        {/* Recent Activity */}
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
              {recentActivity.map((activity, index) => {
                const IconComponent = activity.icon;
                return (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg"
                  >
                    <div
                      className={`w-8 h-8 bg-${activity.color}-100 rounded-full flex items-center justify-center`}
                    >
                      <IconComponent
                        className={`w-4 h-4 text-${activity.color}-600`}
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">
                        {activity.message}
                      </p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <Button variant="outline" className="w-full">
                View All Activity
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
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
