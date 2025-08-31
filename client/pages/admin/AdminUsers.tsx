import { useState, useEffect } from "react";
import { useApp } from "../../contexts/AppContext";
import { apiGet } from "../../lib/http";
import { AdminPageLayout } from "../../components/admin/AdminPageLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../components/ui/dialog";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import {
  User,
  Mail,
  Phone,
  Shield,
  Ban,
  UserCheck,
  Edit,
  Eye,
  MoreHorizontal,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";

// Mock user data
const mockUsers = [
  {
    id: "1",
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    role: "TALENT",
    status: "ACTIVE",
    isEmailVerified: true,
    isPhoneVerified: false,
    createdAt: "2024-01-15T10:30:00Z",
    lastLoginAt: "2024-01-20T14:22:00Z",
    profileCompletion: 85,
  },
  {
    id: "2",
    firstName: "Jane",
    lastName: "Smith",
    email: "jane.smith@company.com",
    role: "EMPLOYER",
    status: "ACTIVE",
    isEmailVerified: true,
    isPhoneVerified: true,
    createdAt: "2024-01-10T08:15:00Z",
    lastLoginAt: "2024-01-21T09:45:00Z",
    profileCompletion: 95,
  },
  {
    id: "3",
    firstName: "Mike",
    lastName: "Johnson",
    email: "mike.j@mentor.com",
    role: "MENTOR",
    status: "SUSPENDED",
    isEmailVerified: true,
    isPhoneVerified: true,
    createdAt: "2024-01-05T16:20:00Z",
    lastLoginAt: "2024-01-18T11:30:00Z",
    profileCompletion: 78,
  },
  {
    id: "4",
    firstName: "Sarah",
    lastName: "Wilson",
    email: "sarah.wilson@example.com",
    role: "TALENT",
    status: "PENDING",
    isEmailVerified: false,
    isPhoneVerified: false,
    createdAt: "2024-01-22T12:00:00Z",
    lastLoginAt: null,
    profileCompletion: 30,
  },
];

const userStats = [
  { label: "Total Users", value: "12,847", color: "blue" as const },
  { label: "Active Users", value: "11,203", color: "green" as const },
  { label: "Pending Verification", value: "1,234", color: "yellow" as const },
  { label: "Suspended", value: "410", color: "red" as const },
];

export function AdminUsers() {
  const { state } = useApp();
  const [users, setUsers] = useState<any[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<any[]>([]);
  const [stats, setStats] = useState([
    { label: "Total Users", value: "0", color: "blue" as const },
    { label: "Active Users", value: "0", color: "green" as const },
    { label: "Pending Verification", value: "0", color: "yellow" as const },
    { label: "Suspended", value: "0", color: "red" as const },
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await apiGet<any[]>("/api/v1/users/", state.authToken);
        const list = Array.isArray(data) ? data : ((data as any)?.data ?? []);
        setUsers(list);
        setFilteredUsers(list);
        const total = list.length;
        const active = list.filter((u: any) =>
          ["ACTIVE", "active", true].includes(
            (u.status ?? u.isActive ?? "").toString().toUpperCase(),
          ),
        ).length;
        const pending = list.filter(
          (u: any) => (u.status ?? "").toString().toUpperCase() === "PENDING",
        ).length;
        const suspended = list.filter(
          (u: any) => (u.status ?? "").toString().toUpperCase() === "SUSPENDED",
        ).length;
        setStats([
          {
            label: "Total Users",
            value: String(total),
            color: "blue" as const,
          },
          {
            label: "Active Users",
            value: String(active),
            color: "green" as const,
          },
          {
            label: "Pending Verification",
            value: String(pending),
            color: "yellow" as const,
          },
          {
            label: "Suspended",
            value: String(suspended),
            color: "red" as const,
          },
        ]);
      } catch (e: any) {
        setError(e.message || "Failed to load users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [state.authToken]);

  // Filter users based on search and filters
  useEffect(() => {
    let filtered = users;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (user) =>
          user.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          user.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          user.email.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    // Role filter
    if (roleFilter !== "ALL") {
      filtered = filtered.filter((user) => user.role === roleFilter);
    }

    // Status filter
    if (statusFilter !== "ALL") {
      filtered = filtered.filter((user) => user.status === statusFilter);
    }

    setFilteredUsers(filtered);
  }, [users, searchQuery, roleFilter, statusFilter]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleStatusChange = (userId: string, newStatus: string) => {
    setUsers(
      users.map((user) =>
        user.id === userId ? { ...user, status: newStatus } : user,
      ),
    );
  };

  const handleRoleChange = (userId: string, newRole: string) => {
    setUsers(
      users.map((user) =>
        user.id === userId ? { ...user, role: newRole } : user,
      ),
    );
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "ADMIN":
        return "destructive";
      case "EMPLOYER":
        return "default";
      case "MENTOR":
        return "secondary";
      case "TALENT":
        return "outline";
      default:
        return "outline";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return "text-green-600";
      case "SUSPENDED":
        return "text-red-600";
      case "PENDING":
        return "text-yellow-600";
      case "BANNED":
        return "text-red-800";
      default:
        return "text-gray-600";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return <CheckCircle className="w-4 h-4" />;
      case "SUSPENDED":
        return <XCircle className="w-4 h-4" />;
      case "PENDING":
        return <Clock className="w-4 h-4" />;
      case "BANNED":
        return <Ban className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <AdminPageLayout
      title="User Management"
      description="Manage user accounts, roles, and permissions across the platform"
      searchPlaceholder="Search users by name or email..."
      onSearch={handleSearch}
      stats={stats}
    >
      {/* Filters */}
      {error && (
        <Card className="border-red-200">
          <CardContent className="p-4 text-red-600">{error}</CardContent>
        </Card>
      )}

      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Label>Role:</Label>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All Roles</SelectItem>
                  <SelectItem value="ADMIN">Admin</SelectItem>
                  <SelectItem value="EMPLOYER">Employer</SelectItem>
                  <SelectItem value="MENTOR">Mentor</SelectItem>
                  <SelectItem value="TALENT">Talent</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2">
              <Label>Status:</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All Status</SelectItem>
                  <SelectItem value="ACTIVE">Active</SelectItem>
                  <SelectItem value="PENDING">Pending</SelectItem>
                  <SelectItem value="SUSPENDED">Suspended</SelectItem>
                  <SelectItem value="BANNED">Banned</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>Users ({filteredUsers.length})</CardTitle>
          <CardDescription>
            Manage user accounts and their permissions
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading && (
            <div className="p-2 text-sm text-gray-500">Loading users...</div>
          )}
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Verification</TableHead>
                <TableHead>Profile</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium">
                          {user.firstName || (user as any).first_name || ""}{" "}
                          {user.lastName || (user as any).last_name || ""}
                        </div>
                        <div className="text-sm text-gray-500">
                          {user.email || (user as any).username}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={getRoleColor(
                        user.role || (user as any).roleName || "TALENT",
                      )}
                    >
                      {user.role || (user as any).roleName || "TALENT"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div
                      className={`flex items-center space-x-1 ${getStatusColor(user.status)}`}
                    >
                      {getStatusIcon(user.status)}
                      <span className="text-sm font-medium">{user.status}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-1">
                      {user.isEmailVerified || (user as any).emailVerified ? (
                        <Badge
                          variant="outline"
                          className="text-green-600 border-green-200"
                        >
                          <Mail className="w-3 h-3 mr-1" />
                          Email
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-gray-400">
                          <Mail className="w-3 h-3 mr-1" />
                          Email
                        </Badge>
                      )}
                      {user.isPhoneVerified || (user as any).phoneVerified ? (
                        <Badge
                          variant="outline"
                          className="text-green-600 border-green-200"
                        >
                          <Phone className="w-3 h-3 mr-1" />
                          Phone
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-gray-400">
                          <Phone className="w-3 h-3 mr-1" />
                          Phone
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {user.profileCompletion}% complete
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-gray-500">
                      {user.lastLoginAt || (user as any).last_login_at
                        ? new Date(
                            (user.lastLoginAt ||
                              (user as any).last_login_at) as string,
                          ).toLocaleDateString()
                        : "—"}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Dialog
                        open={showViewDialog && selectedUser?.id === user.id}
                        onOpenChange={setShowViewDialog}
                      >
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedUser(user)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>User Details</DialogTitle>
                            <DialogDescription>
                              View detailed information about{" "}
                              {selectedUser?.firstName ||
                                (selectedUser as any)?.first_name ||
                                ""}{" "}
                              {selectedUser?.lastName ||
                                (selectedUser as any)?.last_name ||
                                ""}
                            </DialogDescription>
                          </DialogHeader>
                          {selectedUser && (
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>First Name</Label>
                                  <div className="text-sm font-medium">
                                    {selectedUser.firstName ||
                                      (selectedUser as any).first_name}
                                  </div>
                                </div>
                                <div>
                                  <Label>Last Name</Label>
                                  <div className="text-sm font-medium">
                                    {selectedUser.lastName ||
                                      (selectedUser as any).last_name}
                                  </div>
                                </div>
                                <div>
                                  <Label>Email</Label>
                                  <div className="text-sm font-medium">
                                    {selectedUser.email ||
                                      (selectedUser as any).username}
                                  </div>
                                </div>
                                <div>
                                  <Label>Role</Label>
                                  <Badge
                                    variant={getRoleColor(
                                      selectedUser.role ||
                                        (selectedUser as any).roleName,
                                    )}
                                  >
                                    {selectedUser.role ||
                                      (selectedUser as any).roleName}
                                  </Badge>
                                </div>
                                <div>
                                  <Label>Status</Label>
                                  <div
                                    className={`text-sm font-medium ${getStatusColor(selectedUser.status)}`}
                                  >
                                    {selectedUser.status}
                                  </div>
                                </div>
                                <div>
                                  <Label>Created</Label>
                                  <div className="text-sm font-medium">
                                    {new Date(
                                      selectedUser.createdAt,
                                    ).toLocaleDateString()}
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>

                      <Dialog
                        open={showEditDialog && selectedUser?.id === user.id}
                        onOpenChange={setShowEditDialog}
                      >
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedUser(user)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Edit User</DialogTitle>
                            <DialogDescription>
                              Modify user information and permissions
                            </DialogDescription>
                          </DialogHeader>
                          {selectedUser && (
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>Role</Label>
                                  <Select
                                    value={selectedUser.role}
                                    onValueChange={(value) =>
                                      handleRoleChange(selectedUser.id, value)
                                    }
                                  >
                                    <SelectTrigger>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="ADMIN">
                                        Admin
                                      </SelectItem>
                                      <SelectItem value="EMPLOYER">
                                        Employer
                                      </SelectItem>
                                      <SelectItem value="MENTOR">
                                        Mentor
                                      </SelectItem>
                                      <SelectItem value="TALENT">
                                        Talent
                                      </SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div>
                                  <Label>Status</Label>
                                  <Select
                                    value={selectedUser.status}
                                    onValueChange={(value) =>
                                      handleStatusChange(selectedUser.id, value)
                                    }
                                  >
                                    <SelectTrigger>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="ACTIVE">
                                        Active
                                      </SelectItem>
                                      <SelectItem value="PENDING">
                                        Pending
                                      </SelectItem>
                                      <SelectItem value="SUSPENDED">
                                        Suspended
                                      </SelectItem>
                                      <SelectItem value="BANNED">
                                        Banned
                                      </SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>
                              <div className="flex space-x-2">
                                <Button
                                  variant="outline"
                                  onClick={() => {
                                    /* Trigger email verification */
                                  }}
                                >
                                  <Mail className="w-4 h-4 mr-2" />
                                  Send Email Verification
                                </Button>
                                <Button
                                  variant="outline"
                                  onClick={() => {
                                    /* Reset password */
                                  }}
                                >
                                  Reset Password
                                </Button>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AdminPageLayout>
  );
}
