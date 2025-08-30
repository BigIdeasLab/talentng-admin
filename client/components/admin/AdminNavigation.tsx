import { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { Button } from '../ui/button';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';
import { Badge } from '../ui/badge';
import { 
  User, 
  LogOut, 
  Settings, 
  Users, 
  Building2, 
  Briefcase, 
  FileText, 
  GraduationCap, 
  Heart, 
  MessageSquare, 
  CreditCard, 
  Bell, 
  ImageIcon,
  ClipboardList,
  Flag,
  Award,
  BookOpen,
  Shield,
  Eye,
  BarChart3,
  ArrowLeft,
  Home
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const adminMenuItems = [
  { 
    id: 'dashboard', 
    name: 'Dashboard', 
    icon: Home, 
    path: '/admin',
    description: 'Overview and analytics'
  },
  { 
    id: 'users', 
    name: 'User Management', 
    icon: Users, 
    path: '/admin/users',
    description: 'Manage user accounts and profiles'
  },
  { 
    id: 'organizations', 
    name: 'Organizations', 
    icon: Building2, 
    path: '/admin/organizations',
    description: 'Manage organizations and members'
  },
  { 
    id: 'opportunities', 
    name: 'Opportunities', 
    icon: Briefcase, 
    path: '/admin/opportunities',
    description: 'Manage job opportunities'
  },
  { 
    id: 'applications', 
    name: 'Applications', 
    icon: FileText, 
    path: '/admin/applications',
    description: 'Manage job applications'
  },
  { 
    id: 'learning-resources', 
    name: 'Learning Resources', 
    icon: GraduationCap, 
    path: '/admin/learning-resources',
    description: 'Manage learning content'
  },
  { 
    id: 'mentorship', 
    name: 'Mentorship', 
    icon: Heart, 
    path: '/admin/mentorship',
    description: 'Manage mentorship sessions'
  },
  { 
    id: 'notifications', 
    name: 'Notifications', 
    icon: Bell, 
    path: '/admin/notifications',
    description: 'Send and manage notifications'
  },
  { 
    id: 'payments', 
    name: 'Payments & Subscriptions', 
    icon: CreditCard, 
    path: '/admin/payments',
    description: 'Manage transactions and subscriptions'
  },
  { 
    id: 'media', 
    name: 'Media Assets', 
    icon: ImageIcon, 
    path: '/admin/media',
    description: 'Manage uploaded media'
  },
  { 
    id: 'audit-logs', 
    name: 'Audit Logs', 
    icon: ClipboardList, 
    path: '/admin/audit-logs',
    description: 'View system audit logs'
  },
  { 
    id: 'reports', 
    name: 'Reports', 
    icon: Flag, 
    path: '/admin/reports',
    description: 'Manage reported content'
  },
  { 
    id: 'badges', 
    name: 'Badges & Achievements', 
    icon: Award, 
    path: '/admin/badges',
    description: 'Manage user badges'
  },
  { 
    id: 'saved-searches', 
    name: 'Saved Searches', 
    icon: BookOpen, 
    path: '/admin/saved-searches',
    description: 'View user saved searches'
  },
  { 
    id: 'verification', 
    name: 'Verification Requests', 
    icon: Shield, 
    path: '/admin/verification',
    description: 'Review verification requests'
  },
];

export function AdminNavigation() {
  const { state, logout } = useApp();
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/admin') {
      return location.pathname === '/admin';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="w-80 h-full bg-white border-r border-gray-200 flex flex-col">
      {/* Admin Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
            <Settings className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-semibold text-gray-900">Admin Panel</h2>
            <p className="text-sm text-gray-500">Talent.ng Management</p>
          </div>
        </div>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">
                {state.currentUser?.firstName} {state.currentUser?.lastName}
              </p>
              <Badge variant="destructive" className="text-xs">
                ADMIN
              </Badge>
            </div>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <Link to="/">
            <Button variant="outline" size="sm" className="flex-1">
              <ArrowLeft className="w-4 h-4 mr-2" />
              API Tester
            </Button>
          </Link>
          <Button variant="outline" size="sm" onClick={logout}>
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Admin Menu */}
      <div className="flex-1 overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
            Management
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            Administrative functions
          </p>
        </div>
        
        <ScrollArea className="flex-1">
          <div className="p-2">
            {adminMenuItems.map((item) => {
              const IconComponent = item.icon;
              const active = isActive(item.path);
              
              return (
                <Link key={item.id} to={item.path}>
                  <Button
                    variant={active ? "default" : "ghost"}
                    className="w-full justify-start p-3 h-auto mb-1"
                  >
                    <div className="flex items-center space-x-3 w-full">
                      <IconComponent className="w-5 h-5 text-current" />
                      <div className="flex-1 text-left">
                        <p className="text-sm font-medium">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.description}</p>
                      </div>
                    </div>
                  </Button>
                </Link>
              );
            })}
          </div>
        </ScrollArea>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          Talent.ng Admin Panel
        </p>
        <p className="text-xs text-gray-400 text-center mt-1">
          Management Dashboard
        </p>
      </div>
    </div>
  );
}
