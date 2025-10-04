"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { FriendCard } from "@/components/friend-card";
import { AddFriendDialog } from "./add-friend-dialog";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/components/ui/sidebar";

export interface Friend {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  xProfile: string | null;
  instagramProfile: string | null;
  title: string | null;
}

interface FriendsListProps {
  friends: Friend[];
}

export function FriendsList({ friends }: FriendsListProps) {
  const [query, setQuery] = useState("");
  const { open, isMobile } = useSidebar();

  const filteredFriends = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return friends;
    return friends.filter((f) => {
      return (
        f.name.toLowerCase().includes(q) ||
        (f.email ? f.email.toLowerCase().includes(q) : false) ||
        (f.phone ? f.phone.toLowerCase().includes(q) : false) ||
        (f.xProfile ? f.xProfile.toLowerCase().includes(q) : false) ||
        (f.instagramProfile ? f.instagramProfile.toLowerCase().includes(q) : false)
      );
    });
  }, [friends, query]);

  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        <Input
          className="flex-1"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search friends"
          aria-label="Search friends"
        />
        <AddFriendDialog />
        {/* <Button asChild>
          <Link href="/friends/new">Add friend</Link>
        </Button> */}
      </div>
      {filteredFriends.length === 0 && query.trim() ? (
        <div className="rounded-md border border-dashed p-8 text-center text-sm text-muted-foreground">
          No friends match “{query}”.
        </div>
      ) : (
        <div
          className={cn(
            "grid grid-cols-1 gap-4",
            open && !isMobile
              ? "sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3"
              : "sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
          )}
        >
          {filteredFriends.map((friend) => (
            <FriendCard key={friend.id} friend={friend} />
          ))}
        </div>
      )}
    </div>
  );
}
