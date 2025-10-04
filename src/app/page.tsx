import { client } from "@/lib/rpc";
import { FriendsList } from "@/components/friends-list";
import { Diamond } from "lucide-react";
import { AddFriendDialog } from "@/components/add-friend-dialog";

import styles from "./effects.module.css";

export const revalidate = 0;

export default async function Home() {
  const res = await client.api.friends.$get();
  if (!res.ok) {
    return <div>Error: {res.statusText}</div>;
  }

  const friends = await res.json();

  if (friends.length === 0) {
    return (
      <div className="mx-auto flex min-h-[calc(100vh-65px)] max-w-2xl flex-col items-center justify-center gap-4 p-6 text-center">
        <Diamond strokeWidth={3} className={`size-18 ${styles.iconGlow}`} />
        <h1 className="mb-2 text-4xl font-semibold tracking-tighter">Social is better with friends.</h1>
        <AddFriendDialog triggerVariant="secondary" />
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="mb-4 text-2xl font-semibold">Your friends</h1>
      <FriendsList friends={friends} />
    </div>
  );
}
