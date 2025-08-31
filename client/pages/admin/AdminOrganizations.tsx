import { useState, useEffect } from "react";
import { AdminPageLayout } from "../../components/admin/AdminPageLayout";
import { useApp } from "../../contexts/AppContext";
import { apiGet } from "../../lib/http";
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
  Building2,
  Users,
  Briefcase,
  Edit,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  Globe,
  MapPin,
} from "lucide-react";

// Mock organization data
const mockOrganizations = [
  {
    id: "1",
    name: "TechCorp Solutions",
    slug: "techcorp-solutions",
    description: "Leading technology solutions provider in Nigeria",
    website: "https://techcorp.ng",
    industry: "Technology",
    size: "LARGE",
    status: "VERIFIED",
    location: "Lagos, Nigeria",
    memberCount: 45,
    opportunityCount: 12,
    createdAt: "2024-01-10T10:30:00Z",
    ownerName: "John Doe",
  },
  {
    id: "2",
    name: "StartupXYZ",
    slug: "startupxyz",
    description: "Innovative fintech startup",
    website: "https://startupxyz.com",
    industry: "Fintech",
    size: "STARTUP",
    status: "PENDING",
    location: "Abuja, Nigeria",
    memberCount: 8,
    opportunityCount: 3,
    createdAt: "2024-01-15T14:20:00Z",
    ownerName: "Jane Smith",
  },
  {
    id: "3",
    name: "Global Consulting",
    slug: "global-consulting",
    description: "International consulting firm",
    website: "https://globalconsulting.com",
    industry: "Consulting",
    size: "ENTERPRISE",
    status: "VERIFIED",
    location: "Lagos, Nigeria",
    memberCount: 156,
    opportunityCount: 28,
    createdAt: "2024-01-05T09:15:00Z",
    ownerName: "Mike Johnson",
  },
];

const organizationStats = [
  { label: "Total Organizations", value: "487", color: "blue" as const },
  { label: "Verified", value: "423", color: "green" as const },
  { label: "Pending Verification", value: "64", color: "yellow" as const },
  { label: "Active Opportunities", value: "1,234", color: "purple" as const },
];

export function AdminOrganizations() {
  const { state } = useApp();
  const [organizations, setOrganizations] = useState<any[]>([]);
  const [filteredOrganizations, setFilteredOrganizations] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sizeFilter, setSizeFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedOrg, setSelectedOrg] = useState<any>(null);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState([
    { label: "Total Organizations", value: "0", color: "blue" as const },
    { label: "Verified", value: "0", color: "green" as const },
    { label: "Pending Verification", value: "0", color: "yellow" as const },
    { label: "Active Opportunities", value: "0", color: "purple" as const },
  ]);

  useEffect(() => {
    const fetchOrgs = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await apiGet<any[]>(
          "/api/v1/organizations",
          state.authToken,
        );
        const list = Array.isArray(data) ? data : ((data as any)?.data ?? []);
        setOrganizations(list);
        setFilteredOrganizations(list);
        const total = list.length;
        const active = list.filter(
          (o: any) => (o.status ?? "").toString().toLowerCase() === "active",
        ).length;
        const pending = list.filter(
          (o: any) => (o.status ?? "").toString().toLowerCase() === "pending",
        ).length;
        setStats([
          {
            label: "Total Organizations",
            value: String(total),
            color: "blue" as const,
          },
          { label: "Verified", value: String(active), color: "green" as const },
          {
            label: "Pending Verification",
            value: String(pending),
            color: "yellow" as const,
          },
          {
            label: "Active Opportunities",
            value: "0",
            color: "purple" as const,
          },
        ]);
      } catch (e: any) {
        setError(e.message || "Failed to load organizations");
      } finally {
        setLoading(false);
      }
    };
    fetchOrgs();
  }, [state.authToken]);

  // Filter organizations based on search and filters
  useEffect(() => {
    let filtered = organizations;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (org) =>
          org.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          org.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
          org.location.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    // Size filter
    if (sizeFilter !== "ALL") {
      filtered = filtered.filter((org) => org.size === sizeFilter);
    }

    // Status filter
    if (statusFilter !== "ALL") {
      filtered = filtered.filter((org) => org.status === statusFilter);
    }

    setFilteredOrganizations(filtered);
  }, [organizations, searchQuery, sizeFilter, statusFilter]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleStatusChange = (orgId: string, newStatus: string) => {
    setOrganizations(
      organizations.map((org) =>
        org.id === orgId ? { ...org, status: newStatus } : org,
      ),
    );
  };

  const getSizeColor = (size: string) => {
    switch (size) {
      case "STARTUP":
        return "outline";
      case "SMALL":
        return "secondary";
      case "MEDIUM":
        return "default";
      case "LARGE":
        return "default";
      case "ENTERPRISE":
        return "destructive";
      default:
        return "outline";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "VERIFIED":
        return "text-green-600";
      case "PENDING":
        return "text-yellow-600";
      case "REJECTED":
        return "text-red-600";
      case "SUSPENDED":
        return "text-red-800";
      default:
        return "text-gray-600";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "VERIFIED":
        return <CheckCircle className="w-4 h-4" />;
      case "PENDING":
        return <Clock className="w-4 h-4" />;
      case "REJECTED":
        return <XCircle className="w-4 h-4" />;
      case "SUSPENDED":
        return <XCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getSizeLabel = (size: string) => {
    switch (size) {
      case "STARTUP":
        return "1-10 employees";
      case "SMALL":
        return "11-50 employees";
      case "MEDIUM":
        return "51-200 employees";
      case "LARGE":
        return "201-1000 employees";
      case "ENTERPRISE":
        return "1000+ employees";
      default:
        return size;
    }
  };

  return (
    <AdminPageLayout
      title="Organization Management"
      description="Manage organizations, verify accounts, and oversee organizational activities"
      searchPlaceholder="Search organizations by name, industry, or location..."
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
              <Label>Size:</Label>
              <Select value={sizeFilter} onValueChange={setSizeFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All Sizes</SelectItem>
                  <SelectItem value="STARTUP">Startup (1-10)</SelectItem>
                  <SelectItem value="SMALL">Small (11-50)</SelectItem>
                  <SelectItem value="MEDIUM">Medium (51-200)</SelectItem>
                  <SelectItem value="LARGE">Large (201-1000)</SelectItem>
                  <SelectItem value="ENTERPRISE">Enterprise (1000+)</SelectItem>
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
                  <SelectItem value="VERIFIED">Verified</SelectItem>
                  <SelectItem value="PENDING">Pending</SelectItem>
                  <SelectItem value="REJECTED">Rejected</SelectItem>
                  <SelectItem value="SUSPENDED">Suspended</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Organizations Table */}
      <Card>
        <CardHeader>
          <CardTitle>Organizations ({filteredOrganizations.length})</CardTitle>
          <CardDescription>
            Manage organizational accounts and their verification status
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading && (
            <div className="p-2 text-sm text-gray-500">
              Loading organizations...
            </div>
          )}
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Organization</TableHead>
                <TableHead>Industry</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Members</TableHead>
                <TableHead>Opportunities</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrganizations.map((org) => (
                <TableRow key={org.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Building2 className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium">{org.name}</div>
                        <div className="text-sm text-gray-500 flex items-center space-x-1">
                          <MapPin className="w-3 h-3" />
                          <span>{org.location || "—"}</span>
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{org.industry || "—"}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getSizeColor(org.size)}>{org.size}</Badge>
                    <div className="text-xs text-gray-500 mt-1">
                      {getSizeLabel(org.size)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div
                      className={`flex items-center space-x-1 ${getStatusColor((org.status ?? "").toString().toUpperCase())}`}
                    >
                      {getStatusIcon(
                        (org.status ?? "").toString().toUpperCase(),
                      )}
                      <span className="text-sm font-medium">
                        {(org.status ?? "").toString().toUpperCase()}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">{org.memberCount ?? 0}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Briefcase className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">
                        {org.opportunityCount ?? 0}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-gray-500">
                      {org.createdAt
                        ? new Date(org.createdAt).toLocaleDateString()
                        : "—"}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Dialog
                        open={showViewDialog && selectedOrg?.id === org.id}
                        onOpenChange={setShowViewDialog}
                      >
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedOrg(org)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Organization Details</DialogTitle>
                            <DialogDescription>
                              View detailed information about{" "}
                              {selectedOrg?.name}
                            </DialogDescription>
                          </DialogHeader>
                          {selectedOrg && (
                            <div className="space-y-6">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>Organization Name</Label>
                                  <div className="text-sm font-medium">
                                    {selectedOrg.name}
                                  </div>
                                </div>
                                <div>
                                  <Label>Slug</Label>
                                  <div className="text-sm font-medium">
                                    {selectedOrg.slug || "—"}
                                  </div>
                                </div>
                                <div>
                                  <Label>Industry</Label>
                                  <div className="text-sm font-medium">
                                    {selectedOrg.industry || "—"}
                                  </div>
                                </div>
                                <div>
                                  <Label>Size</Label>
                                  <Badge
                                    variant={getSizeColor(
                                      selectedOrg.size || "STARTUP",
                                    )}
                                  >
                                    {selectedOrg.size || "—"}
                                  </Badge>
                                </div>
                                <div>
                                  <Label>Status</Label>
                                  <div
                                    className={`text-sm font-medium ${getStatusColor((selectedOrg.status ?? "").toString().toUpperCase())}`}
                                  >
                                    {(selectedOrg.status ?? "")
                                      .toString()
                                      .toUpperCase()}
                                  </div>
                                </div>
                                <div>
                                  <Label>Owner</Label>
                                  <div className="text-sm font-medium">
                                    {selectedOrg.ownerName || "—"}
                                  </div>
                                </div>
                              </div>
                              <div>
                                <Label>Description</Label>
                                <div className="text-sm mt-1">
                                  {selectedOrg.description || "—"}
                                </div>
                              </div>
                              <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-1">
                                  <Globe className="w-4 h-4 text-gray-400" />
                                  <a
                                    href={selectedOrg.website || "#"}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-600 hover:underline text-sm"
                                  >
                                    {selectedOrg.website || "—"}
                                  </a>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <MapPin className="w-4 h-4 text-gray-400" />
                                  <span className="text-sm">
                                    {selectedOrg.location || "—"}
                                  </span>
                                </div>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>

                      <Dialog
                        open={showEditDialog && selectedOrg?.id === org.id}
                        onOpenChange={setShowEditDialog}
                      >
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedOrg(org)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Edit Organization</DialogTitle>
                            <DialogDescription>
                              Modify organization status and information
                            </DialogDescription>
                          </DialogHeader>
                          {selectedOrg && (
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label>Status</Label>
                                  <Select
                                    value={selectedOrg.status}
                                    onValueChange={(value) =>
                                      handleStatusChange(selectedOrg.id, value)
                                    }
                                  >
                                    <SelectTrigger>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="VERIFIED">
                                        Verified
                                      </SelectItem>
                                      <SelectItem value="PENDING">
                                        Pending
                                      </SelectItem>
                                      <SelectItem value="REJECTED">
                                        Rejected
                                      </SelectItem>
                                      <SelectItem value="SUSPENDED">
                                        Suspended
                                      </SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div>
                                  <Label>Size</Label>
                                  <Select value={selectedOrg.size}>
                                    <SelectTrigger>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="STARTUP">
                                        Startup
                                      </SelectItem>
                                      <SelectItem value="SMALL">
                                        Small
                                      </SelectItem>
                                      <SelectItem value="MEDIUM">
                                        Medium
                                      </SelectItem>
                                      <SelectItem value="LARGE">
                                        Large
                                      </SelectItem>
                                      <SelectItem value="ENTERPRISE">
                                        Enterprise
                                      </SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>
                              <div className="space-y-2">
                                <Label>Organization Name</Label>
                                <Input value={selectedOrg.name} />
                              </div>
                              <div className="space-y-2">
                                <Label>Description</Label>
                                <Textarea value={selectedOrg.description} />
                              </div>
                              <div className="flex space-x-2">
                                <Button
                                  onClick={() => setShowEditDialog(false)}
                                >
                                  Save Changes
                                </Button>
                                <Button
                                  variant="outline"
                                  onClick={() => setShowEditDialog(false)}
                                >
                                  Cancel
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
