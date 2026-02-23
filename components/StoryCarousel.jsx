
        import React from "react";
import { Avatar, Button, Card } from "@heroui/react";
        export default function StoryCarousel({ stories }) {
        return (
            <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] p-3 overflow-hidden">
    <div className="flex items-center gap-4 overflow-x-auto no-scrollbar py-2">
    {stories?.map((s, idx) => (
    <button key={idx} className="flex flex-col items-center gap-2 focus:outline-none">
    <div className="p-[2px] rounded-full bg-gradient-to-tr from-[var(--color-primary)] to-[var(--color-accent)]">
    <Avatar src={s.avatar} className="w-14 h-14 border-2 border-[var(--color-surface)]" />
    </div>
    <span className="text-[10px] text-[var(--color-text)]">{s.name}</span>
    </button>
    ))}
    </div>
    </Card>
        );
        }
