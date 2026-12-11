import { Card } from "@/components/ui/card";
import React from "react";
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Label } from "@/components/ui/label";
import { Input } from "@base-ui/react";
import { CardContent } from "@/components/ui/card";


function Register() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-200 p-4 text-white sm:p-6">
      <Card className=" w-full max-w-lg gap-0 overflow-hidden rounded-2xl border-[#292929] bg-[#171717] py-0 sm:rounded-3xl">
        <CardHeader className="p-5 sm:p-8">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <CardTitle className="text-xl text-white font-medium sm:text-2xl">
                Create an account
              </CardTitle>
              <CardDescription className="mt-2 text-sm leading-6 text-gray-400 sm:text-base sm:leading-7">
                Enter your name,email and password below to create your account
              </CardDescription>
            </div>
            <Link
              to="/login"
              className="shrink-0 text-sm font-medium text-white hover:underline sm:text-base"
            >
              Sign in
            </Link>
          </div>
        </CardHeader>
        <CardContent className="px-5 pb-5 sm:px-8 sm:pb-8">
          <form className="space-y-5 sm:space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm text-white sm:text-base">
                Name
              </Label>
              <Input
                id="name"
                placeholder="Enter your name"
                required
                className="h-12 w-full rounded-xl border-2 border-[#404040] bg-[#202020] px-4 text-sm text-white sm:h-14 sm:text-base"
              />
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default Register;
