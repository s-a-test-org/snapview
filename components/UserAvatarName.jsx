
        import React from "react";
import { Avatar, Button, Chip } from "@heroui/react";
        export default function UserAvatarName({ user }) {
        return (
            <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
    <div className="flex items-center gap-3">
    <Avatar src={user?.avatar || "https://i.pravatar.cc/80?img=11"} className="w-10 h-10" />
    <div className="flex flex-col">
    <span className="text-sm font-semibold text-[var(--color-text)]">{user?.name || "Taylor"}</span>
    <span className="text-xs text-[var(--color-text)]/80">@{user?.handle || "taylor"}</span>
    </div>
    </div>
    <div className="flex items-center gap-2">
    <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{user?.followers ?? 0} followers</Chip>
    <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-white px-3">Follow</Button>
    </div>
    </div>
        );
        }
