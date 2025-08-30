import { ReactNode } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";
import {
  Search,
  Filter,
  Download,
  Plus,
  RefreshCw,
  MoreHorizontal,
} from "lucide-react";

interface AdminPageLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;
  onFilter?: () => void;
  onExport?: () => void;
  onCreate?: () => void;
  createLabel?: string;
  stats?: Array<{
    label: string;
    value: string | number;
    color?: "blue" | "green" | "yellow" | "red" | "purple" | "gray";
  }>;
}

export function AdminPageLayout({
  title,
  description,
  children,
  searchPlaceholder = "Search...",
  onSearch,
  onFilter,
  onExport,
  onCreate,
  createLabel = "Create New",
  stats = [],
}: AdminPageLayoutProps) {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
          <p className="text-gray-600 mt-1">{description}</p>
        </div>
        <div className="flex items-center space-x-3">
          {onExport && (
            <Button variant="outline" size="sm" onClick={onExport}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          )}
          {onCreate && (
            <Button size="sm" onClick={onCreate}>
              <Plus className="w-4 h-4 mr-2" />
              {createLabel}
            </Button>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      {stats.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-gray-900">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Search and Filter Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder={searchPlaceholder}
                className="pl-10"
                onChange={(e) => onSearch?.(e.target.value)}
              />
            </div>
            {onFilter && (
              <Button variant="outline" onClick={onFilter}>
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            )}
            <Button variant="outline" size="sm">
              <RefreshCw className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="space-y-6">{children}</div>
    </div>
  );
}
