"use client";

import { LogOut } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

import useUser from "../hooks/useUser";
import useLogout from "../hooks/useLogout";

function UserMenu() {
  const handleLogout = useLogout();
  const { user, isLoading } = useUser();

  if (isLoading)
    return (
      <Button size="icon" variant="ghost" className="rounded-full">
        <Spinner />
      </Button>
    );

  if (!user) return null;

  const name = user.name ?? "";
  const image = user.image ?? undefined;
  const fallbackChar = name.trim()?.[0]?.toUpperCase() ?? "?";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          size="icon"
          variant="ghost"
          aria-label="User menu"
          className="rounded-full"
        >
          <Avatar className="size-8">
            <AvatarImage src={image} alt={name || "User"} />
            <AvatarFallback>{fallbackChar}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-40">
        <DropdownMenuItem
          onClick={handleLogout}
          className="text-red-500 focus:text-red-500"
        >
          <LogOut className="text-red-500" />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default UserMenu;
