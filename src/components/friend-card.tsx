"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Card } from "@/components/ui/card";
import { AtSign, CircleSlash, Phone, MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { X } from "@/components/icons/x";
import { Instagram } from "@/components/icons/instagram";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { client } from "@/lib/rpc";
import { toast } from "sonner";
import { UpdateFriendDialog } from "@/components/update-friend-dialog";

export interface FriendCardProps {
  friend: {
    id: string;
    name: string;
    title: string | null;
    email: string | null;
    phone: string | null;
    xProfile: string | null;
    instagramProfile: string | null;
  };
}

export function FriendCard({ friend }: FriendCardProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [updateDialogOpen, setUpdateDialogOpen] = React.useState(false);

  async function handleDelete() {
    try {
      const res = await client.api.friends[":id"].$delete({ param: { id: friend.id } });
      if (!res.ok) {
        toast("Could not delete friend", { description: res.statusText || "Please try again." });
        return;
      }
      startTransition(() => {
        router.refresh();
      });
    } catch {
      toast("Something went wrong", { description: "Please try again." });
    }
  }
  const initials = friend.name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0]!)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <Card className="hover:bg-card/80 p-4 transition-colors">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Avatar className="size-12">
              <AvatarFallback className="text-muted-foreground font-semibold">{initials}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="truncate text-lg leading-tight font-medium">{friend.name}</div>
              <div className="text-muted-foreground truncate text-xs">{friend.title || "N/A"}</div>
            </div>
          </div>
          <AlertDialog>
            <DropdownMenu modal={false}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open actions">
                  <MoreHorizontal className="size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-44">
                <DropdownMenuItem onSelect={(e) => e.preventDefault()} onClick={() => setUpdateDialogOpen(true)}>
                  Update friend
                </DropdownMenuItem>
                <AlertDialogTrigger asChild>
                  <DropdownMenuItem variant="destructive">Delete friend</DropdownMenuItem>
                </AlertDialogTrigger>
              </DropdownMenuContent>
            </DropdownMenu>
            <UpdateFriendDialog key={friend.id} friend={friend} open={updateDialogOpen} onOpenChange={setUpdateDialogOpen} />
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete friend?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action will remove {friend.name} from your friends list. You can’t undo this.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete} disabled={isPending} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                  {isPending ? "Deleting..." : "Delete"}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        <div className="flex items-center gap-0.5">
          {friend.phone && (
            <a
              href={`tel:${friend.phone}`}
              title="Phone available"
              aria-label="Phone available"
              className="bg-background text-muted-foreground hover:bg-accent flex size-7 items-center justify-center rounded-md border transition-colors"
            >
              <Phone className="size-3" />
            </a>
          )}

          {friend.email && (
            <a
              href={`mailto:${friend.email}`}
              title="Email available"
              aria-label="Email available"
              className="bg-background text-muted-foreground hover:bg-accent flex size-7 items-center justify-center rounded-md border transition-colors"
            >
              <AtSign className="size-3" />
            </a>
          )}

          {friend.xProfile && (
            <Link
              href={friend.xProfile}
              title="View X profile"
              aria-label="View X profile"
              className="bg-background text-muted-foreground hover:bg-accent hover:text-accent-foreground flex size-7 items-center justify-center rounded-md border transition-colors"
            >
              <X className="size-2.5 fill-zinc-400" />
            </Link>
          )}

          {friend.instagramProfile && (
            <Link
              href={friend.instagramProfile}
              title="View Instagram profile"
              aria-label="View Instagram profile"
              className="bg-background text-muted-foreground hover:bg-accent hover:text-accent-foreground flex size-7 items-center justify-center rounded-md border transition-colors"
            >
              <Instagram className="size-2.5 fill-zinc-400" />
            </Link>
          )}

          {!friend.email && !friend.phone && !friend.xProfile && !friend.instagramProfile && (
            <Tooltip>
              <TooltipTrigger asChild>
                <div
                  title="No additional info"
                  aria-label="No additional info"
                  className="bg-background text-muted-foreground flex size-7 cursor-default items-center justify-center rounded-md border"
                >
                  <CircleSlash className="size-3" />
                </div>
              </TooltipTrigger>
              <TooltipContent side="right">No additional info</TooltipContent>
            </Tooltip>
          )}
        </div>
      </div>
    </Card>
  );
}
