"use client";

import * as React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PhoneInput } from "@/components/ui/phone-input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

export const FriendFormSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  title: z
    .string()
    .optional()
    .or(z.literal("").transform(() => undefined)),
  email: z
    .string()
    .email()
    .optional()
    .or(z.literal("").transform(() => undefined)),
  phone: z
    .string()
    .optional()
    .or(z.literal("").transform(() => undefined)),
  xProfile: z
    .string()
    .optional()
    .or(z.literal("").transform(() => undefined)),
  instagramProfile: z
    .string()
    .optional()
    .or(z.literal("").transform(() => undefined)),
});

export type FriendFormValues = z.infer<typeof FriendFormSchema>;

type FriendFormProps = {
  initialValues: FriendFormValues;
  onSubmit: (values: FriendFormValues) => void;
  submitLabel: string;
  isPending?: boolean;
  showDiscard?: boolean;
  onDiscard?: () => void;
};

export function FriendForm({ initialValues, onSubmit, submitLabel, isPending, showDiscard, onDiscard }: FriendFormProps) {
  const form = useForm<FriendFormValues>({
    resolver: zodResolver(FriendFormSchema),
    defaultValues: initialValues,
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-3">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Jane Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Product Manager" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="jane@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone</FormLabel>
              <FormControl>
                <PhoneInput placeholder="Enter a phone number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="xProfile"
          render={({ field }) => (
            <FormItem>
              <FormLabel>X profile</FormLabel>
              <FormControl>
                <Input placeholder="https://x.com/username" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="instagramProfile"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Instagram</FormLabel>
              <FormControl>
                <Input placeholder="https://instagram.com/username" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          {showDiscard ? (
            <Button type="button" variant="outline" onClick={onDiscard} disabled={isPending}>
              Discard
            </Button>
          ) : null}
          <Button type="submit" disabled={isPending} className="w-full sm:w-auto">
            {submitLabel}
          </Button>
        </div>
      </form>
    </Form>
  );
}


