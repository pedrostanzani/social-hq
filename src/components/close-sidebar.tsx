"use client";

import * as React from "react";
import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useSidebar } from "@/components/ui/sidebar";

type CloseSidebarProps = {
  className?: string;
};

export function CloseSidebar({ className }: CloseSidebarProps) {
  const { isMobile, setOpen, setOpenMobile } = useSidebar();

  const handleClose = React.useCallback(() => {
    if (isMobile) {
      setOpenMobile(false);
    } else {
      setOpen(false);
    }
  }, [isMobile, setOpen, setOpenMobile]);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          onClick={handleClose}
          className={"hover:bg-secondary h-6 w-6 bg-transparent p-0 transition-colors " + (className ?? "")}
          variant="secondary"
          size="sm"
          aria-label="Close"
        >
          <X className="size-3.5" />
          <span className="sr-only">Close</span>
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">Close (⌘ + B)</TooltipContent>
    </Tooltip>
  );
}
