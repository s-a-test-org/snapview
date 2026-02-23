import BottomNav from "../components/BottomNav";
import { BookmarkIcon, HeartIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Avatar, Button, Card, CardBody, Chip, Image, Input, Select, SelectItem, Tab, Tabs } from "@heroui/react";
import React, { useState } from "react";

export default function Explore() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [activeTab, setActiveTab] = useState("popular");
    const [filters, setFilters] = useState(["HD", "Portrait"]);
    const removeFilter = (idx) => setFilters((prev) => prev.filter((_, i) => i !== idx));
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-6">
          <section className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] p-4">
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-end">
      <Input
      aria-label="Search posts"
      placeholder="Search posts, creators, tags"
      value={searchTerm}
      onValueChange={setSearchTerm}
      classNames={{
      base: "flex-1",
      inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70",
      }}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      />
      <Select
      label="Category"
      selectedKeys={selectedCategory ? [selectedCategory] : []}
      onSelectionChange={(keys) => setSelectedCategory(Array.from(keys)[0] || "")}
      classNames={{
      trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12",
      label: "text-[var(--color-text)]",
      popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl",
      }}
      >
      <SelectItem key="all">All</SelectItem>
      <SelectItem key="travel">Travel</SelectItem>
      <SelectItem key="people">People</SelectItem>
      <SelectItem key="nature">Nature</SelectItem>
      </Select>
      <Button className="rounded-xl bg-[var(--color-primary)] text-white">Search</Button>
      </div>

      <div className="flex flex-wrap gap-2 mt-3">
      {filters.map((f, idx) => (
      <Chip key={idx} onClose={() => removeFilter(idx)} variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{f}</Chip>
      ))}
      </div>

      <div className="mt-4">
      <Tabs
      selectedKey={activeTab}
      onSelectionChange={(key) => setActiveTab(String(key))}
      classNames={{
      tabList: "bg-[var(--color-background)] rounded-xl p-1",
      cursor: "bg-[var(--color-primary)] rounded-lg",
      tab: "rounded-lg text-[var(--color-text)]",
      tabContent: "group-data-[selected=true]:text-[var(--color-text)]",
      }}
      >
      <Tab key="popular" title="Popular" />
      <Tab key="latest" title="Latest" />
      <Tab key="nearby" title="Nearby" />
      </Tabs>
      </div>
      </section>
  <section>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
      {[
      "https://pixabay.com/get/gc882469477f34fa3d5dffa927c021c83d5a7cd25d5d7187b7175ab2eb6d35eb208ef797400a969df231c242f83c1eb1318bd914d64a34dd0e92db49a0f0cd3d6_640.jpg",
      "https://pixabay.com/get/gcde02af9c866d807f2bc0b6dd7a6ed8e6974d603bac580a5cc3cd45c8c52457121f1713b79c9c8897aeb892c97bfe857dc93d3551a28835fcb945a32590bc27b_640.jpg",
      "https://pixabay.com/get/gd3e6d221ac34830379d117351e05f00d5a1c5182b0295422204e7e6ef87dd4c7447087d6cdeb811301a408472f05b2b483a5d8e284401ce4e33100532843564a_640.jpg",
      "https://pixabay.com/get/g88b4e1ed60e9124202f7f20ad0c57810cd833b45aabfff236a1d8bf61d0e97f0cf8ce9f9105ae1303c214133637004d3_640.jpg",
      "https://pixabay.com/get/g05f2e21650885bd40b9f214c0666529a90ce6463bc309d5e45a5352e57b8faea8275d443a35bb6d366dea4558cf76fa7dd1ed349418b6a9e1d338f5b202de268_640.jpg",
      "https://pixabay.com/get/g7d3dbc5565baa394a4bf7bbf7490e9fa57a9013c12d994de7b3fed22d6c991c9978d20bbb98a5cc4f9f060c1a341970f70e4e5eafec8b60d31c42d140272046c_640.jpg",
      "https://pixabay.com/get/g55313b68043a4c275818574c716ab105d6f77525405851fe509cef21517b9f9e1bed6912b18db7473a6ba101504ffb2cd82ab619ee384f423719cb9f91ac8c80_640.jpg",
      "https://pixabay.com/get/g49e573d6b0a9a21cffc932e6b7a5e4308dd8405549deea41f7f3ae2776918d9a0ab143e033eb26023f5e540b839bd253_640.jpg",
      "https://pixabay.com/get/g1a4af8a4062864e0d1ec5a24460e4acbb81497f0112fc63db4eaee4771bd94edc9a72466204d96c2e56288d6cc94f855_640.jpg",
      "https://pixabay.com/get/ge7ae7098df436867c89c0095df40ca566590b14e7cc8eb6d992858745cf21b0e6beedc3270109ef468a27dc867f52fbd_640.jpg",
      "https://pixabay.com/get/g31989df6e7e895bf8e9e73db7c05fdfd22681443c61deea9cbf84448e6fe7b95cda48dad3849b7addfe737bf69dfc05b684b39175b61a591901b3c3e05910c02_640.jpg",
      "https://pixabay.com/get/g11bcc64684fb4387bdab436d76462c75cd2287ea6daf7d74fe01cf826a81c95d1fe7080e4b41816774d36ef401a43e347a10716c54b3729dcc93c575c9e718bd_640.jpg"
      ].map((src, idx) => (
      <Card key={idx} className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden">
      <CardBody className="p-0">
      <div className="relative">
      <Image src={src} alt={`explore-${idx}`} className="w-full h-40 object-cover" removeWrapper />
      <div className="absolute top-2 left-2 flex items-center gap-2">
      <Avatar size="sm" src={`https://i.pravatar.cc/40?img=${idx+3}`} />
      <span className="text-[10px] font-medium text-[var(--color-text)]">@snap{idx+1}</span>
      </div>
      <div className="absolute bottom-2 right-2 flex items-center gap-1">
      <Button isIconOnly className="rounded-xl bg-[var(--color-background)]/80 border border-[var(--color-border)]"><HeartIcon className="w-5 h-5 text-[var(--color-text)]" /></Button>
      <Button isIconOnly className="rounded-xl bg-[var(--color-background)]/80 border border-[var(--color-border)]"><BookmarkIcon className="w-5 h-5 text-[var(--color-text)]" /></Button>
      </div>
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
