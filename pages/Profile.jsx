import BottomNav from "../components/BottomNav";
import { Avatar, Button, Card, CardBody, Chip, Image, Tab, Tabs } from "@heroui/react";
import React, { useState } from "react";

export default function Profile() {
    const [tab, setTab] = useState("posts");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-6">
          <section>
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardBody className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4">
      <Avatar src="https://i.pravatar.cc/120?img=15" className="w-24 h-24" />
      <div className="flex-1 w-full space-y-2">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
      <h2 className="text-xl font-semibold text-[var(--color-text)]">Alex Lee</h2>
      <p className="text-sm text-[var(--color-text)]/80">@alexlee</p>
      </div>
      <div className="flex items-center gap-2">
      <Button className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">Edit Profile</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-white">Share</Button>
      </div>
      </div>
      <div className="flex items-center gap-2">
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">256 Posts</Chip>
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">12.4k Followers</Chip>
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-accent)]/15 text-[var(--color-accent)]">835 Following</Chip>
      </div>
      <p className="text-sm text-[var(--color-text)]/85">Photographer & traveler. Capturing moments one snap at a time.</p>
      </div>
      </CardBody>
      </Card>
      </section>
  <section>
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardBody>
      <Tabs
      selectedKey={tab}
      onSelectionChange={(key) => setTab(String(key))}
      classNames={{
      tabList: "bg-[var(--color-background)] rounded-xl p-1",
      cursor: "bg-[var(--color-primary)] rounded-lg",
      tab: "rounded-lg text-[var(--color-text)]",
      tabContent: "group-data-[selected=true]:text-[var(--color-text)]",
      }}
      >
      <Tab key="posts" title="Posts" />
      <Tab key="saved" title="Saved" />
      <Tab key="tagged" title="Tagged" />
      </Tabs>
      </CardBody>
      </Card>
      </section>
  <section>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
      {[1,2,3,4,5,6,7,8,9].map((i) => (
      <Card key={i} className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden group">
      <CardBody className="p-0">
      <div className="relative">
      <Image src={`https://picsum.photos/seed/profile${i}/600/600`} alt={`post-${i}`} className="w-full h-40 object-cover" removeWrapper />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
      </div>
      </CardBody>
      </Card>
      ))}
      </div>
      </section>
  <section>
      <BottomNav />
      </section>
      </div>
    </div>
  );
}
