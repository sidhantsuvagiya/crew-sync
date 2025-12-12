import Link from "next/link";

import routes from "@/lib/routes";
import SignupForm from "@/features/auth/components/SignupForm";

function SignupPage() {
  return (
    <div className="min-h-screen flex justify-center items-center">
      {/* Right signup panel */}
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2 px-6">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-2">Create your account</h2>
          <p className="text-muted-foreground mb-6">
            Sign up and start collaborating with your team.
          </p>

          <SignupForm />

          {/* Footer link */}
          <p className="text-center text-sm mt-4 text-muted-foreground">
            Already have an account?{" "}
            <Link
              href={routes.login}
              className="text-primary font-semibold hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;
