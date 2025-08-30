import { useState } from "react";
import { useApp } from "../contexts/AppContext";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Alert, AlertDescription } from "./ui/alert";
import { Loader2, Shield } from "lucide-react";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { state, login } = useApp();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password");
      return;
    }

    try {
      await login(email, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">
            Talent.ng API Tester
          </CardTitle>
          <CardDescription>
            Sign in to access the intelligent API client and testing tools
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={state.isLoading}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={state.isLoading}
                className="w-full"
              />
            </div>

            <Button type="submit" className="w-full" disabled={state.isLoading}>
              {state.isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            <p>This is a testing client for the Talent.ng API</p>
            <p className="mt-1">
              Use your Talent.ng credentials to authenticate
            </p>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  // Demo mode - bypass authentication with ADMIN user
                  const demoUser = {
                    id: "demo-admin-123",
                    email: "admin@talent.ng",
                    firstName: "Demo",
                    lastName: "Admin",
                    role: "ADMIN",
                    isEmailVerified: true,
                    isPhoneVerified: true,
                  };
                  // Simulate login success
                  localStorage.setItem(
                    "talent_auth_token",
                    "demo-admin-token-123",
                  );
                  localStorage.setItem(
                    "talent_current_user",
                    JSON.stringify(demoUser),
                  );
                  window.location.reload();
                }}
                className="text-xs"
              >
                🚀 Try Demo Mode
              </Button>
              <p className="text-xs text-gray-400 mt-2">
                No authentication required
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
