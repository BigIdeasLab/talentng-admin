import { useState, useEffect } from "react";
import { useApp } from "../contexts/AppContext";
import { APIAction } from "../contexts/AppContext";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import { Separator } from "./ui/separator";
import { Info, User, Lock, Eye, EyeOff } from "lucide-react";

interface ActionFormProps {
  action: APIAction;
  onChange: (data: Record<string, any>) => void;
}

// Field configurations for different actions
const getFieldConfig = (actionId: string, currentUser: any) => {
  const configs: Record<string, any> = {
    // Authentication
    "auth-register": {
      fields: [
        { name: "email", type: "email", label: "Email", required: true },
        {
          name: "password",
          type: "password",
          label: "Password",
          required: true,
        },
        {
          name: "firstName",
          type: "text",
          label: "First Name",
          required: true,
        },
        { name: "lastName", type: "text", label: "Last Name", required: true },
        { name: "phoneNumber", type: "tel", label: "Phone Number" },
      ],
    },
    "auth-login": {
      fields: [
        { name: "email", type: "email", label: "Email", required: true },
        {
          name: "password",
          type: "password",
          label: "Password",
          required: true,
        },
      ],
    },
    "auth-verify-email-confirm": {
      fields: [
        {
          name: "code",
          type: "text",
          label: "Verification Code",
          required: true,
          description: "Enter the 6-digit code sent to your email",
        },
      ],
    },
    "auth-verify-phone-confirm": {
      fields: [
        {
          name: "code",
          type: "text",
          label: "Verification Code",
          required: true,
          description: "Enter the 6-digit code sent to your phone",
        },
      ],
    },
    "auth-forgot-password": {
      fields: [
        { name: "email", type: "email", label: "Email", required: true },
      ],
    },
    "auth-reset-password": {
      fields: [
        { name: "token", type: "text", label: "Reset Token", required: true },
        {
          name: "newPassword",
          type: "password",
          label: "New Password",
          required: true,
        },
      ],
    },

    // User Management
    "users-update-me": {
      fields: [
        { name: "firstName", type: "text", label: "First Name" },
        { name: "lastName", type: "text", label: "Last Name" },
        { name: "phoneNumber", type: "tel", label: "Phone Number" },
        { name: "bio", type: "textarea", label: "Bio" },
      ],
    },

    // Organizations
    "orgs-create": {
      fields: [
        {
          name: "name",
          type: "text",
          label: "Organization Name",
          required: true,
        },
        {
          name: "slug",
          type: "text",
          label: "URL Slug",
          required: true,
          description: "Unique identifier for the organization URL",
        },
        { name: "description", type: "textarea", label: "Description" },
        { name: "website", type: "url", label: "Website URL" },
        { name: "industry", type: "text", label: "Industry" },
        {
          name: "size",
          type: "select",
          label: "Company Size",
          options: [
            { value: "STARTUP", label: "1-10 employees" },
            { value: "SMALL", label: "11-50 employees" },
            { value: "MEDIUM", label: "51-200 employees" },
            { value: "LARGE", label: "201-1000 employees" },
            { value: "ENTERPRISE", label: "1000+ employees" },
          ],
        },
      ],
      autoFields: [
        {
          name: "ownerUserId",
          value: currentUser?.id,
          hidden: true,
          description: "Auto-filled with your user ID",
        },
      ],
    },
    "orgs-update": {
      fields: [
        {
          name: "id",
          type: "text",
          label: "Organization ID",
          required: true,
          description: "ID of the organization to update",
        },
        { name: "name", type: "text", label: "Organization Name" },
        { name: "description", type: "textarea", label: "Description" },
        { name: "website", type: "url", label: "Website URL" },
        { name: "industry", type: "text", label: "Industry" },
      ],
    },

    // Opportunities
    "opportunities-create": {
      fields: [
        { name: "title", type: "text", label: "Job Title", required: true },
        {
          name: "description",
          type: "textarea",
          label: "Job Description",
          required: true,
        },
        { name: "requirements", type: "textarea", label: "Requirements" },
        { name: "location", type: "text", label: "Location" },
        { name: "salaryMin", type: "number", label: "Minimum Salary" },
        { name: "salaryMax", type: "number", label: "Maximum Salary" },
        {
          name: "currency",
          type: "select",
          label: "Currency",
          options: [
            { value: "NGN", label: "Nigerian Naira (NGN)" },
            { value: "USD", label: "US Dollar (USD)" },
            { value: "EUR", label: "Euro (EUR)" },
            { value: "GBP", label: "British Pound (GBP)" },
          ],
        },
        {
          name: "type",
          type: "select",
          label: "Job Type",
          options: [
            { value: "FULL_TIME", label: "Full Time" },
            { value: "PART_TIME", label: "Part Time" },
            { value: "CONTRACT", label: "Contract" },
            { value: "INTERNSHIP", label: "Internship" },
          ],
        },
        { name: "remote", type: "checkbox", label: "Remote Work Available" },
        {
          name: "orgId",
          type: "text",
          label: "Organization ID",
          required: true,
          description: "ID of the organization posting this job",
        },
      ],
      autoFields: [
        {
          name: "postedById",
          value: currentUser?.id,
          hidden: true,
          description: "Auto-filled with your user ID",
        },
      ],
    },

    // Applications
    "applications-create": {
      fields: [
        {
          name: "opportunityId",
          type: "text",
          label: "Opportunity ID",
          required: true,
          description: "ID of the job opportunity you're applying for",
        },
        { name: "coverLetter", type: "textarea", label: "Cover Letter" },
        { name: "resumeUrl", type: "url", label: "Resume URL" },
      ],
      autoFields: [
        {
          name: "applicantId",
          value: currentUser?.id,
          hidden: true,
          description: "Auto-filled with your user ID",
        },
      ],
    },

    // Talent Profiles
    "talent-profiles-create-me": {
      fields: [
        {
          name: "title",
          type: "text",
          label: "Professional Title",
          required: true,
        },
        {
          name: "bio",
          type: "textarea",
          label: "Professional Bio",
          required: true,
        },
        {
          name: "skills",
          type: "textarea",
          label: "Skills",
          description: "Comma-separated list of skills",
        },
        { name: "experience", type: "textarea", label: "Work Experience" },
        { name: "education", type: "textarea", label: "Education" },
        { name: "portfolioUrl", type: "url", label: "Portfolio URL" },
        { name: "githubUrl", type: "url", label: "GitHub URL" },
        { name: "linkedinUrl", type: "url", label: "LinkedIn URL" },
        { name: "hourlyRate", type: "number", label: "Hourly Rate" },
        {
          name: "currency",
          type: "select",
          label: "Currency",
          options: [
            { value: "NGN", label: "Nigerian Naira (NGN)" },
            { value: "USD", label: "US Dollar (USD)" },
          ],
        },
        { name: "available", type: "checkbox", label: "Available for Work" },
      ],
    },

    // Reports
    "reports-create": {
      fields: [
        {
          name: "type",
          type: "select",
          label: "Report Type",
          required: true,
          options: [
            { value: "SPAM", label: "Spam" },
            { value: "HARASSMENT", label: "Harassment" },
            { value: "INAPPROPRIATE_CONTENT", label: "Inappropriate Content" },
            { value: "FRAUD", label: "Fraud" },
            { value: "OTHER", label: "Other" },
          ],
        },
        {
          name: "reason",
          type: "textarea",
          label: "Reason",
          required: true,
          description: "Detailed explanation of the report",
        },
        {
          name: "reportedUserId",
          type: "text",
          label: "Reported User ID",
          description: "ID of the user being reported",
        },
        {
          name: "reportedContentId",
          type: "text",
          label: "Reported Content ID",
          description: "ID of the content being reported",
        },
      ],
      autoFields: [
        {
          name: "reporterId",
          value: currentUser?.id,
          hidden: true,
          description: "Auto-filled with your user ID",
        },
      ],
    },

    // Mentorship
    "mentorships-create": {
      fields: [
        {
          name: "title",
          type: "text",
          label: "Mentorship Title",
          required: true,
        },
        {
          name: "description",
          type: "textarea",
          label: "Description",
          required: true,
        },
        {
          name: "expertise",
          type: "textarea",
          label: "Areas of Expertise",
          description: "Comma-separated list of skills/areas you can mentor in",
        },
        {
          name: "duration",
          type: "number",
          label: "Duration (hours)",
          description: "Expected duration of mentorship session",
        },
        { name: "price", type: "number", label: "Price per Session" },
        {
          name: "currency",
          type: "select",
          label: "Currency",
          options: [
            { value: "NGN", label: "Nigerian Naira (NGN)" },
            { value: "USD", label: "US Dollar (USD)" },
          ],
        },
        {
          name: "type",
          type: "select",
          label: "Mentorship Type",
          options: [
            { value: "ONE_ON_ONE", label: "One-on-One" },
            { value: "GROUP", label: "Group Session" },
            { value: "WORKSHOP", label: "Workshop" },
          ],
        },
      ],
      autoFields: [
        {
          name: "mentorId",
          value: currentUser?.id,
          hidden: true,
          description: "Auto-filled with your user ID",
        },
      ],
    },
  };

  return configs[actionId] || { fields: [] };
};

export function ActionForm({ action, onChange }: ActionFormProps) {
  const { state } = useApp();
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [showPassword, setShowPassword] = useState<Record<string, boolean>>({});

  const config = getFieldConfig(action.id, state.currentUser);

  useEffect(() => {
    // Initialize form with auto-filled fields
    const initialData: Record<string, any> = {};

    if (config.autoFields) {
      config.autoFields.forEach((field: any) => {
        initialData[field.name] = field.value;
      });
    }

    setFormData(initialData);
    onChange(initialData);
  }, [action.id, state.currentUser]);

  const handleFieldChange = (name: string, value: any) => {
    const newFormData = { ...formData, [name]: value };
    setFormData(newFormData);
    onChange(newFormData);
  };

  const togglePasswordVisibility = (fieldName: string) => {
    setShowPassword((prev) => ({
      ...prev,
      [fieldName]: !prev[fieldName],
    }));
  };

  const renderField = (field: any) => {
    const value = formData[field.name] || "";

    switch (field.type) {
      case "textarea":
        return (
          <Textarea
            value={value}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            placeholder={field.placeholder}
            className="min-h-[100px]"
          />
        );

      case "select":
        return (
          <Select
            value={value}
            onValueChange={(val) => handleFieldChange(field.name, val)}
          >
            <SelectTrigger>
              <SelectValue placeholder={`Select ${field.label}`} />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((option: any) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      case "checkbox":
        return (
          <div className="flex items-center space-x-2">
            <Checkbox
              checked={value}
              onCheckedChange={(checked) =>
                handleFieldChange(field.name, checked)
              }
            />
            <Label className="text-sm font-normal">{field.label}</Label>
          </div>
        );

      case "password":
        return (
          <div className="relative">
            <Input
              type={showPassword[field.name] ? "text" : "password"}
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              placeholder={field.placeholder}
            />
            <button
              type="button"
              onClick={() => togglePasswordVisibility(field.name)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword[field.name] ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        );

      default:
        return (
          <Input
            type={field.type}
            value={value}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            placeholder={field.placeholder}
          />
        );
    }
  };

  // For GET requests with IDs, show a simple ID input
  if (action.method === "GET" && action.endpoint.includes("{id}")) {
    return (
      <div className="space-y-4">
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            This is a GET request that requires an ID parameter in the URL.
          </AlertDescription>
        </Alert>

        <div className="space-y-2">
          <Label htmlFor="id">ID *</Label>
          <Input
            id="id"
            type="text"
            value={formData.id || ""}
            onChange={(e) => handleFieldChange("id", e.target.value)}
            placeholder="Enter the ID for this request"
          />
          <p className="text-sm text-gray-500">
            The ID of the resource you want to fetch
          </p>
        </div>
      </div>
    );
  }

  // For endpoints that don't require parameters
  if (config.fields.length === 0 && !config.autoFields) {
    return (
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          This endpoint doesn't require any parameters. Click "Execute Request"
          to call the API.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-6">
      {/* Auto-filled fields info */}
      {config.autoFields && config.autoFields.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span>Auto-filled Fields</span>
            </CardTitle>
            <CardDescription className="text-xs">
              These fields are automatically populated based on your current
              session
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {config.autoFields.map((field: any) => (
              <div
                key={field.name}
                className="flex items-center justify-between py-2 px-3 bg-green-50 rounded-md"
              >
                <div>
                  <span className="text-sm font-medium text-green-800">
                    {field.name}
                  </span>
                  <p className="text-xs text-green-600">{field.description}</p>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {field.value}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Regular form fields */}
      {config.fields.length > 0 && (
        <div className="space-y-4">
          {config.fields.map((field: any) => (
            <div key={field.name} className="space-y-2">
              {field.type !== "checkbox" && (
                <Label htmlFor={field.name}>
                  {field.label}
                  {field.required && (
                    <span className="text-red-500 ml-1">*</span>
                  )}
                </Label>
              )}

              {renderField(field)}

              {field.description && (
                <p className="text-sm text-gray-500">{field.description}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Authentication notice */}
      {action.requiresAuth && (
        <Alert>
          <Lock className="h-4 w-4" />
          <AlertDescription>
            This request requires authentication. Your JWT token will be
            automatically included.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
