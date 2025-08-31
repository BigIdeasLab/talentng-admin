import { useState } from "react";
import { useApp } from "../contexts/AppContext";
import { getActionsByCategory } from "../data/apiActions";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import {
  User,
  LogOut,
  ChevronDown,
  ChevronRight,
  Shield,
  Users,
  Building2,
  Briefcase,
  FileText,
  GraduationCap,
  Heart,
  MessageSquare,
  CreditCard,
  Bell,
  Wrench,
  UserPlus,
  Mail,
  Settings,
} from "lucide-react";
import { Link } from "react-router-dom";

const categoryIcons: Record<string, any> = {
  Authentication: Shield,
  "User Management": Users,
  Organizations: Building2,
  "Organization Members": UserPlus,
  "Organization Invites": Mail,
  Opportunities: Briefcase,
  Applications: FileText,
  "Talent Profiles": User,
  Mentorship: GraduationCap,
  "Learning Resources": Heart,
  Reports: MessageSquare,
  Payments: CreditCard,
  Notifications: Bell,
  Utility: Wrench,
};

export function Sidebar() {
  const { state, dispatch, logout } = useApp();
  const [openCategories, setOpenCategories] = useState<Set<string>>(
    new Set(["Authentication", "User Management", "Organizations"]),
  );

  const actionsByCategory = getActionsByCategory();

  const toggleCategory = (category: string) => {
    const newOpenCategories = new Set(openCategories);
    if (newOpenCategories.has(category)) {
      newOpenCategories.delete(category);
    } else {
      newOpenCategories.add(category);
    }
    setOpenCategories(newOpenCategories);
  };

  const selectAction = (action: any) => {
    dispatch({ type: "SELECT_ACTION", action });
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case "GET":
        return "bg-green-100 text-green-800 border-green-200";
      case "POST":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "PATCH":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "DELETE":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="w-80 h-full bg-white border-r border-gray-200 flex flex-col">
      {/* User Section */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {state.currentUser?.firstName} {state.currentUser?.lastName}
            </p>
            <p className="text-xs text-gray-500 truncate">
              {state.currentUser?.email}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between mb-3">
          <Badge variant="secondary" className="text-xs">
            {state.currentUser?.role || "User"}
          </Badge>
          <div className="flex space-x-1">
            {state.currentUser?.isEmailVerified && (
              <Badge variant="outline" className="text-xs text-green-600">
                Email ✓
              </Badge>
            )}
            {state.currentUser?.isPhoneVerified && (
              <Badge variant="outline" className="text-xs text-green-600">
                Phone ✓
              </Badge>
            )}
          </div>
        </div>

        <div className="space-y-2">
          {state.currentUser?.role === "ADMIN" && (
            <Link to="/">
              <Button variant="default" size="sm" className="w-full">
                <Settings className="w-4 h-4 mr-2" />
                Admin Panel
              </Button>
            </Link>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={logout}
            className="w-full"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Actions Section */}
      <div className="flex-1 flex flex-col min-h-0">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
            API Actions
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Select an action to test the API
          </p>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-2">
            {Object.entries(actionsByCategory).map(([category, actions]) => {
              const IconComponent = categoryIcons[category] || Wrench;
              const isOpen = openCategories.has(category);

              return (
                <Collapsible
                  key={category}
                  open={isOpen}
                  onOpenChange={() => toggleCategory(category)}
                >
                  <CollapsibleTrigger asChild>
                    <Button
                      variant="ghost"
                      className="w-full justify-start p-2 h-auto mb-1"
                    >
                      <div className="flex items-center space-x-2 w-full">
                        <IconComponent className="w-4 h-4 text-gray-600" />
                        <span className="text-sm font-medium flex-1 text-left">
                          {category}
                        </span>
                        <div className="flex items-center space-x-1">
                          <Badge variant="secondary" className="text-xs">
                            {actions.length}
                          </Badge>
                          {isOpen ? (
                            <ChevronDown className="w-3 h-3" />
                          ) : (
                            <ChevronRight className="w-3 h-3" />
                          )}
                        </div>
                      </div>
                    </Button>
                  </CollapsibleTrigger>

                  <CollapsibleContent className="ml-2 space-y-1">
                    {actions.map((action) => {
                      const isSelected = state.selectedAction?.id === action.id;
                      const canAccess =
                        !action.requiresAuth || state.isAuthenticated;
                      const isAdmin = state.currentUser?.role === "ADMIN";
                      const adminAccess = !action.requiresAdmin || isAdmin;

                      return (
                        <Button
                          key={action.id}
                          variant={isSelected ? "default" : "ghost"}
                          size="sm"
                          className={`w-full justify-start p-2 h-auto ${
                            !canAccess || !adminAccess
                              ? "opacity-50 cursor-not-allowed"
                              : ""
                          }`}
                          onClick={() =>
                            canAccess && adminAccess && selectAction(action)
                          }
                          disabled={!canAccess || !adminAccess}
                        >
                          <div className="flex items-center space-x-2 w-full">
                            <Badge
                              className={`text-xs font-mono ${getMethodColor(action.method)} px-1.5 py-0.5`}
                            >
                              {action.method}
                            </Badge>
                            <div className="flex-1 text-left">
                              <p className="text-xs font-medium">
                                {action.name}
                              </p>
                              <p className="text-xs text-gray-500 truncate">
                                {action.description}
                              </p>
                            </div>
                          </div>
                        </Button>
                      );
                    })}
                  </CollapsibleContent>
                </Collapsible>
              );
            })}
          </div>
        </ScrollArea>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          Talent.ng API Testing Client
        </p>
        <p className="text-xs text-gray-400 text-center mt-1">
          Smart • Context-Aware • Workflow-Oriented
        </p>
      </div>
    </div>
  );
}
