import { useState } from "react";
import { useApp } from "../contexts/AppContext";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ScrollArea } from "./ui/scroll-area";
import { Alert, AlertDescription } from "./ui/alert";
import { Separator } from "./ui/separator";
import {
  Play,
  Code,
  CheckCircle,
  XCircle,
  Clock,
  Zap,
  FileText,
  AlertCircle,
} from "lucide-react";
import { ActionForm } from "./ActionForm";

export function MainContent() {
  const { state, executeAction } = useApp();
  const [formData, setFormData] = useState<Record<string, any>>({});

  const handleFormChange = (data: Record<string, any>) => {
    setFormData(data);
  };

  const handleExecute = async () => {
    if (!state.selectedAction) return;

    console.log("Request Body:", formData);

    try {
      await executeAction(formData);
    } catch (error) {
      console.error("Execution error:", error);
    }
  };

  const handleClearForm = () => {
    setFormData({}); // Clear the form data
  };

  const getStatusColor = (status: number) => {
    if (status >= 200 && status < 300) return "text-green-600";
    if (status >= 400 && status < 500) return "text-red-600";
    if (status >= 500) return "text-red-800";
    return "text-gray-600";
  };

  const getStatusIcon = (status: number) => {
    if (status >= 200 && status < 300)
      return <CheckCircle className="w-4 h-4 text-green-600" />;
    if (status >= 400) return <XCircle className="w-4 h-4 text-red-600" />;
    return <Clock className="w-4 h-4 text-gray-600" />;
  };

  const formatJSON = (obj: any) => {
    if (typeof obj === "string") {
      try {
        return JSON.stringify(JSON.parse(obj), null, 2);
      } catch {
        return obj;
      }
    }
    return JSON.stringify(obj, null, 2);
  };

  if (!state.selectedAction) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Zap className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Welcome to Talent.ng API Tester
          </h3>
          <p className="text-gray-600 mb-4">
            Select an action from the sidebar to start testing the API
            endpoints. This intelligent client will help you build requests with
            proper authentication and context-aware form fields.
          </p>
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <CheckCircle className="w-4 h-4" />
              <span>Smart Forms</span>
            </div>
            <div className="flex items-center space-x-1">
              <CheckCircle className="w-4 h-4" />
              <span>Auto Authentication</span>
            </div>
            <div className="flex items-center space-x-1">
              <CheckCircle className="w-4 h-4" />
              <span>Context Aware</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-screen overflow-auto">
      {/* Action Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Badge
              className={`font-mono text-xs ${
                state.selectedAction.method === "GET"
                  ? "bg-green-100 text-green-800"
                  : state.selectedAction.method === "POST"
                    ? "bg-blue-100 text-blue-800"
                    : state.selectedAction.method === "PATCH"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-red-100 text-red-800"
              }`}
            >
              {state.selectedAction.method}
            </Badge>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">
                {state.selectedAction.name}
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                {state.selectedAction.description}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {state.selectedAction.requiresAuth && (
              <Badge variant="outline" className="text-xs">
                <AlertCircle className="w-3 h-3 mr-1" />
                Auth Required
              </Badge>
            )}
            {state.selectedAction.requiresAdmin && (
              <Badge variant="destructive" className="text-xs">
                Admin Only
              </Badge>
            )}
          </div>
        </div>

        <div className="mt-3 px-3 py-2 bg-gray-50 rounded-md">
          <code className="text-sm text-gray-700 font-mono">
            {state.selectedAction.endpoint}
          </code>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Form Section */}
        <div className="w-full lg:w-1/2 lg:border-r border-gray-200">
          <div className="p-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="w-5 h-5" />
                  <span>Request Configuration</span>
                </CardTitle>
                <CardDescription>
                  Configure the request parameters for this API endpoint
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ActionForm
                  action={state.selectedAction}
                  onChange={handleFormChange}
                  initialData={formData}
                />

                <Separator className="my-6" />

                <div className="flex space-x-2">
                  <Button
                    onClick={handleExecute}
                    disabled={state.isLoading}
                    className="flex-1"
                    size="lg"
                  >
                    {state.isLoading ? (
                      <>
                        <Clock className="w-4 h-4 mr-2 animate-spin" />
                        Executing...
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Execute Request
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={handleClearForm}
                    variant="outline"
                    className="flex-1"
                    size="lg"
                    disabled={state.isLoading}
                  >
                    Clear Form
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Response Section */}
        <div className="w-full lg:w-1/2">
          <div className="p-6">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Code className="w-5 h-5" />
                    <span>Response</span>
                  </div>
                  {state.lastResponse && !state.lastResponse.error && (
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(state.lastResponse.status)}
                      <span
                        className={`text-sm font-mono ${getStatusColor(state.lastResponse.status)}`}
                      >
                        {state.lastResponse.status}{" "}
                        {state.lastResponse.statusText}
                      </span>
                    </div>
                  )}
                </CardTitle>
                <CardDescription>
                  API response will appear here after executing the request
                </CardDescription>
              </CardHeader>
              <CardContent className="h-full">
                {state.lastResponse ? (
                  <Tabs defaultValue="body" className="h-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="body">Response Body</TabsTrigger>
                      <TabsTrigger value="headers">Headers</TabsTrigger>
                      <TabsTrigger value="raw">Raw Response</TabsTrigger>
                    </TabsList>

                    <TabsContent value="body" className="h-full mt-4">
                      <ScrollArea className="h-96 w-full border rounded-md p-4">
                        {state.lastResponse.error ? (
                          <Alert variant="destructive">
                            <XCircle className="h-4 w-4" />
                            <AlertDescription>
                              {state.lastResponse.error}
                            </AlertDescription>
                          </Alert>
                        ) : (
                          <pre className="text-sm text-gray-800 whitespace-pre-wrap">
                            {formatJSON(state.lastResponse.data)}
                          </pre>
                        )}
                      </ScrollArea>
                    </TabsContent>

                    <TabsContent value="headers" className="h-full mt-4">
                      <ScrollArea className="h-96 w-full border rounded-md p-4">
                        <pre className="text-sm text-gray-800">
                          {state.lastResponse.headers
                            ? formatJSON(state.lastResponse.headers)
                            : "No headers available"}
                        </pre>
                      </ScrollArea>
                    </TabsContent>

                    <TabsContent value="raw" className="h-full mt-4">
                      <ScrollArea className="h-96 w-full border rounded-md p-4">
                        <pre className="text-sm text-gray-800">
                          {formatJSON(state.lastResponse)}
                        </pre>
                      </ScrollArea>
                    </TabsContent>
                  </Tabs>
                ) : (
                  <div className="flex items-center justify-center h-96 text-gray-500">
                    <div className="text-center">
                      <Code className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                      <p>No response yet</p>
                      <p className="text-sm">
                        Execute a request to see the response
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
