"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import * as React from "react";
import { toast } from "sonner";

import { client } from "@/lib/rpc";
import { Button } from "@/components/ui/button";
import { FriendForm, type FriendFormValues } from "@/components/friend-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type AddFriendDialogProps = {
  triggerVariant?: React.ComponentProps<typeof Button>["variant"];
  triggerLabel?: string;
};

export function AddFriendDialog({ triggerVariant = "default", triggerLabel = "Add a friend" }: AddFriendDialogProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [formKey, setFormKey] = useState(0);

  function onOpenChange(next: boolean) {
    setOpen(next);
  }

  function onSubmit(values: FriendFormValues) {
    startTransition(async () => {
      try {
        const res = await client.api.friends.$post({ json: values });
        if (!res.ok) {
          toast("Could not create friend", {
            description: res.statusText || "Please try again.",
          });
          return;
        }
        setFormKey((prev) => prev + 1);
        router.refresh();
        setOpen(false);
      } catch {
        toast("Something went wrong", {
          description: "Please try again.",
        });
      }
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button variant={triggerVariant}>{triggerLabel}</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a friend</DialogTitle>
          <DialogDescription>Fill in at least the name. Others are optional.</DialogDescription>
        </DialogHeader>
        <FriendForm
          key={formKey}
          initialValues={{
            name: "",
            title: "",
            email: "",
            phone: "",
            xProfile: "",
            instagramProfile: "",
          }}
          onSubmit={onSubmit}
          submitLabel={isPending ? "Adding..." : "Add friend"}
          isPending={isPending}
        />
      </DialogContent>
    </Dialog>
  );
}
