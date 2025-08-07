"use client";

import * a_s React from "react";
import { Languages } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function LanguageSwitcher() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Languages className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Change language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem>
          <span className="mr-2">🇺🇸</span> English
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span className="mr-2">🇫🇷</span> French
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span className="mr-2">🇪🇸</span> Spanish
        </DropdownMenuItem>
        <DropdownMenuItem>
          <span className="mr-2">🇭🇹</span> Haitian Kreyol
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
