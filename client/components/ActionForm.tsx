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
import { z } from "zod";
import {
  RegisterUserSchema,
  LoginUserSchema,
  VerifyEmailSchema,
  VerifyPhoneSchema,
  ForgotPasswordSchema,
  ResetPasswordSchema,
  UpdateUserSchema,
  CreateOrgSchema,
  UpdateOrgSchema,
  CreateOpportunitySchema,
  CreateApplicationSchema,
  CreateTalentProfileSchema,
  CreateReportSchema,
  CreateMentorshipSchema,
} from "../../shared/schemas";

interface ActionFormProps {
  action: APIAction;
  onChange: (data: Record<string, any>) => void;
  initialData: Record<string, any>;
}

// A new component to render a form based on a Zod schema
function DynamicZodForm({ schema, onChange }: { schema: z.ZodObject<any, any, any>, onChange: (data: Record<string, any>) => void; }) {
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [showPassword, setShowPassword] = useState<Record<string, boolean>>({});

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

  const renderField = (name: string, fieldSchema: z.ZodType<any, any, any>) => {
    const value = formData[name] || "";
    const isRequired = !fieldSchema.isOptional();
    const description = fieldSchema.description;

    // Infer input type from schema
    let inputType = "text";
    if (fieldSchema instanceof z.ZodString) {
      if (name.toLowerCase().includes("password")) {
        inputType = "password";
      } else if (fieldSchema.isEmail) {
        inputType = "email";
      }
    } else if (fieldSchema instanceof z.ZodNumber) {
      inputType = "number";
    }

    const label = name.charAt(0).toUpperCase() + name.slice(1);

    return (
      <div key={name} className="space-y-2">
        <Label htmlFor={name}>
          {label}
          {isRequired && <span className="text-red-500 ml-1">*</span>}
        </Label>
        {inputType === "password" ? (
          <div className="relative">
            <Input
              type={showPassword[name] ? "text" : "password"}
              value={value}
              onChange={(e) => handleFieldChange(name, e.target.value)}
            />
            <button
              type="button"
              onClick={() => togglePasswordVisibility(name)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword[name] ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        ) : (
          <Input
            type={inputType}
            value={value}
            onChange={(e) => handleFieldChange(name, e.target.value)}
          />
        )}
        {description && (
          <p className="text-sm text-gray-500">{description}</p>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {Object.keys(schema.shape).map((name) =>
        renderField(name, schema.shape[name])
      )}
    </div>
  );
}


// Field configurations for different actions
const getFieldConfig = (actionId: string, currentUser: any) => {
  const configs: Record<string, any> = {
    // All actions are now handled by DynamicZodForm
  };

  return configs[actionId] || { fields: [] };
};

export function ActionForm({ action, onChange, initialData }: ActionFormProps) {
  const { state } = useApp();
  const [formData, setFormData] = useState<Record<string, any>>(initialData);
  const [showPassword, setShowPassword] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setFormData(initialData);
  }, [initialData]);

  const config = getFieldConfig(action.id, state.currentUser);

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

  if (action.id === 'auth-register') {
    return <DynamicZodForm schema={RegisterUserSchema} onChange={onChange} />;
  }

  if (action.id === 'auth-login') {
    return <DynamicZodForm schema={LoginUserSchema} onChange={onChange} />;
  }

  if (action.id === 'auth-verify-email-confirm') {
    return <DynamicZodForm schema={VerifyEmailSchema} onChange={onChange} />;
  }

  if (action.id === 'auth-verify-phone-confirm') {
    return <DynamicZodForm schema={VerifyPhoneSchema} onChange={onChange} />;
  }

  if (action.id === 'auth-forgot-password') {
    return <DynamicZodForm schema={ForgotPasswordSchema} onChange={onChange} />;
  }

  if (action.id === 'auth-reset-password') {
    return <DynamicZodForm schema={ResetPasswordSchema} onChange={onChange} />;
  }

  if (action.id === 'users-update-me') {
    return <DynamicZodForm schema={UpdateUserSchema} onChange={onChange} />;
  }

  if (action.id === 'orgs-create') {
    return <DynamicZodForm schema={CreateOrgSchema} onChange={onChange} />;
  }

  if (action.id === 'orgs-update') {
    return <DynamicZodForm schema={UpdateOrgSchema} onChange={onChange} />;
  }

  if (action.id === 'opportunities-create') {
    return <DynamicZodForm schema={CreateOpportunitySchema} onChange={onChange} />;
  }

  if (action.id === 'applications-create') {
    return <DynamicZodForm schema={CreateApplicationSchema} onChange={onChange} />;
  }

  if (action.id === 'talent-profiles-create-me') {
    return <DynamicZodForm schema={CreateTalentProfileSchema} onChange={onChange} />;
  }

  if (action.id === 'reports-create') {
    return <DynamicZodForm schema={CreateReportSchema} onChange={onChange} />;
  }

  if (action.id === 'mentorships-create') {
    return <DynamicZodForm schema={CreateMentorshipSchema} onChange={onChange} />;
  }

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
