import Link from "next/link";

import routes from "@/lib/routes";
import LoginForm from "@/features/auth/components/LoginForm";

function SignInPage() {
  return (
    <div className="min-h-screen w-full flex justify-center items-center">
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 px-6">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-2">Sign in to CrewSync</h2>
          <p className="text-muted-foreground mb-6">
            Welcome back! Enter your credentials to continue.
          </p>
          <LoginForm />
          <p className="text-center text-sm mt-4 text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              href={routes.signup}
              className="text-primary font-semibold hover:underline"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignInPage;
