import type { Metadata } from "next";
import { Suspense } from "react";
import SignupForm from "@/components/SignupForm";

export const metadata: Metadata = {
  title: "Create your account — LaunchDesk",
  description: "Start free. No card needed.",
};

export default function SignupPage() {
  return (
    <Suspense fallback={null}>
      <SignupForm />
    </Suspense>
  );
}
