"use client";

import * as React from "react";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { client } from "@/lib/rpc";
import { FriendForm, type FriendFormValues } from "@/components/friend-form";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

type UpdateFriendDialogProps = {
  friend: {
    id: string;
    name: string;
    title: string | null;
    email: string | null;
    phone: string | null;
    xProfile: string | null;
    instagramProfile: string | null;
  };
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function UpdateFriendDialog({ friend, open, onOpenChange }: UpdateFriendDialogProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const initialValues: FriendFormValues = {
    name: friend.name,
    title: friend.title ?? "",
    email: friend.email ?? "",
    phone: friend.phone ?? "",
    xProfile: friend.xProfile ?? "",
    instagramProfile: friend.instagramProfile ?? "",
  };

  function onSubmit(values: FriendFormValues) {
    startTransition(async () => {
      try {
        const res = await client.api.friends[":id"].$put({ param: { id: friend.id }, json: values });
        if (!res.ok) {
          toast("Could not update friend", { description: res.statusText || "Please try again." });
          return;
        }
        router.refresh();
        onOpenChange(false);
      } catch {
        toast("Something went wrong", { description: "Please try again." });
      }
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Update friend</DialogTitle>
          <DialogDescription>Modify any details and save when done.</DialogDescription>
        </DialogHeader>
        <FriendForm
          initialValues={initialValues}
          onSubmit={onSubmit}
          submitLabel={isPending ? "Saving..." : "Save"}
          isPending={isPending}
          showDiscard
          onDiscard={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}


