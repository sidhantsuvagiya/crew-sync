"use client";

import { useState } from "react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { useAuthActions } from "@convex-dev/auth/react";

import GoogleIcon from "@/assets/icons/social/google.svg";
import GithubIcon from "@/assets/icons/social/github.svg";

type Provider = "google" | "github";

function SocialAuth() {
  const { signIn } = useAuthActions();

  const [isLoading, setIsLoading] = useState(false);

  const onSelectProvider = (provider: Provider) => {
    setIsLoading(true);
    signIn(provider).finally(() => setIsLoading(false));
  };

  return (
    <div className="space-y-3">
      <Button
        variant="outline"
        className="w-full"
        isLoading={isLoading}
        onClick={() => onSelectProvider("google")}
      >
        <Image width={16} src={GoogleIcon} alt="" />
        Continue with Google
      </Button>

      <Button
        variant="outline"
        className="w-full"
        isLoading={isLoading}
        onClick={() => onSelectProvider("github")}
      >
        <Image width={16} src={GithubIcon} alt="" />
        Continue with GitHub
      </Button>
    </div>
  );
}

export default SocialAuth;
