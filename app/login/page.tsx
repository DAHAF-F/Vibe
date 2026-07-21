import type { Metadata } from "next";
import LoginForm from "@/components/LoginForm";

export const metadata: Metadata = {
  title: "Sign in — LaunchDesk",
  description: "Sign in to your LaunchDesk account.",
};

export default function LoginPage() {
  return <LoginForm />;
}
