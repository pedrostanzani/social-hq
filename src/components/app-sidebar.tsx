"use client";

import * as React from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarRail,
  SidebarInput,
} from "@/components/ui/sidebar";
import { Button } from "./ui/button";
import { History, Plus } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { CloseSidebar } from "@/components/close-sidebar";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const [prompt, setPrompt] = React.useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = prompt.trim();
    if (!value) return;
    // TODO: wire this up to your AI/search endpoint
    console.log("sidebar input:", value);
    setPrompt("");
  }

  return (
    <Sidebar {...props}>
      <SidebarContent>
        <SidebarGroup>
          <div className="flex items-center justify-between gap-2">
            <SidebarGroupLabel>AI pane</SidebarGroupLabel>
            <div className="flex items-center">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    className="hover:bg-secondary h-6 w-6 bg-transparent p-0 transition-colors"
                    variant="secondary"
                    size="sm"
                    aria-label="Add"
                  >
                    <Plus className="size-3.5" />
                    <span className="sr-only">New chat</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">New chat</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    className="hover:bg-secondary h-6 w-6 bg-transparent p-0 transition-colors"
                    variant="secondary"
                    size="sm"
                    aria-label="History"
                  >
                    <History className="size-3.5" />
                    <span className="sr-only">History</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">History</TooltipContent>
              </Tooltip>
              <CloseSidebar />
            </div>
          </div>
          <SidebarGroupContent>
            <SidebarMenu></SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <form onSubmit={handleSubmit} className="w-full">
          <SidebarInput
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Plan, search, build anything"
            aria-label="AI command input"
          />
        </form>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
