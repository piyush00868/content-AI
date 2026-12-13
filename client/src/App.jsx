import { Button } from "@/components/ui/button";
import { Routes, Route, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import { useState } from "react";
import { Navigate } from "react-router-dom";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Sparkles } from "lucide-react";

function AuthScreen() {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="flex flex-col items-center text-center">
          <div className="mb flex size-12 items-center justify-center rounded-xl bg-gray-800">
            <Sparkles className="size-6" color="white" />
          </div>

          <CardTitle className="text-2xl ">Welcome to ContentAI</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Please login or register to continue
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-3">
          <Button
            onClick={() => navigate("/login")}
            className="w-full bg-gray-800"
          >
            Login
          </Button>
          <Button
            onClick={() => navigate("/register")}
            className="w-full"
            variant="outline"
          >
            Create Account
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);

  return (
    <Routes>
      <Route
        path="/"
        element={user ? <Navigate to="/Dashboard" replace /> : <AuthScreen />}
      />
      <Route
        path="/login"
        element={user ? <Navigate to="/Dashboard" replace /> : <Login onLogin={setUser} />}
      />
      <Route path="/register" element={user ? <Navigate to = "/Dashboard" replace/> :<Register onLogin={setUser} />} />
      <Route path="/Dashboard" element={ user ?<Dashboard user={user}/> : <Navigate to="/" replace/>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
