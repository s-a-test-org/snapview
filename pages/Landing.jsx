import { ChatBubbleLeftIcon, FireIcon, HeartIcon, PaperAirplaneIcon, StarIcon, UserIcon } from "@heroicons/react/24/outline";
import { Avatar, Button, Card, CardBody, CardFooter, Image } from "@heroui/react";
import React from "react";

export default function Landing() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="relative py-16 sm:py-20 bg-[var(--color-background)]">
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/10 via-transparent to-[var(--color-secondary)]/10" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
      <div className="space-y-6">
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[var(--color-text)]">Share your world visually</h1>
      <p className="text-[var(--color-text)]/90 text-base sm:text-lg max-w-xl">Create, explore, and connect through stunning visuals. SnapView is your canvas for creativity and community.</p>
      <div className="flex flex-wrap gap-3">
      <Button className="rounded-full bg-[var(--color-primary)] text-white px-6 py-2 shadow-primary hover:opacity-95 transition">Get Started</Button>
      <Button variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)] px-6 py-2">Learn More</Button>
      </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
      {[
      "https://pixabay.com/get/g172d882a07e3935fe5db9075e6eb0c3c675eb4af99ae7cbb200315fcbd12e1e596cb30f270bc14ede88133b3e852ea4a64ff7031731d297213a27114d0aa66d3_640.jpg",
      "https://pixabay.com/get/g872d757dcd0df5f316031e90838d57fe7a985bf534309e7694f94da8c01a4b7746e09e1905961b2c4efe7d34ff0dc8e0527e8973aa8cf18955fbcffa7a9334aa_640.jpg",
      "https://pixabay.com/get/gebf3066921e8c4b3173eb8a244e622da7fe3c5d736172f888f1902982d468687755bdadc9d94ae5b55fc37849c25af3c_640.jpg",
      "https://pixabay.com/get/gdc0d9ce26475242c010008a4eb9503dfc8f3198d2ac3cc0c08b0a8accf26a105730b0f756f9f36a4b69ab7dde4b926816f37f1e647a446dabec2e52a40f6d4e4_640.jpg",
      "https://pixabay.com/get/gdd14bdf97f67c45895158b3eec7464177739c985430970d9f5eb28de4fc1ef5a4e5db02cb2de6d31c18e29c5521324e61c4838fb27bea24eb4e46866bb9f3072_640.jpg",
      "https://pixabay.com/get/g0428aa023529cb812af5389ce4b534af4413660f5bb48a4bd7fd87f296b70001b4876366859985d80b613bd1a97f149ec89f7938b0418d327fd126b76c189c15_640.jpg",
      "https://pixabay.com/get/g537ed5af303a75f0098520e7e71d3d02e8816e0e3528cbbc6024f6ba790395375ec566eef7a71e958dcbab2d684956fe0f7ec839c34d97cb5947db866c1e7afe_640.jpg",
      "https://pixabay.com/get/g3dd74b73958d92f6e131405175b7b9bc5f27922d49833e1542842059d360f55aa7c719003f4e59b31dd92eecf9bc10f1df376bad3b552a1cf486326ab5f5f9f5_640.jpg",
      "https://pixabay.com/get/gc25b32b2e3a8f6f7c87233d750d00dad138d5249ee70b5a5cb040699b97ac39294f9d07f5d6b316e2fa0af2ff938e6ab70995effc86cb0574c189ae901fb9e77_640.jpg"
      ].map((src, idx) => (
      <Card key={idx} className="rounded-2xl overflow-hidden bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardBody className="p-0">
      <Image src={src} alt={`gallery-${idx}`} className="w-full h-36 sm:h-44 object-cover" removeWrapper />
      </CardBody>
      </Card>
      ))}
      </div>
      </div>
      </div>
      </section>
  <section className="py-2">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
      { title: "Create", desc: "Upload, edit, and publish your best shots with powerful tools.", icon: <FireIcon className="w-6 h-6 text-[var(--color-accent)]" /> },
      { title: "Explore", desc: "Discover trending visuals and fresh creators daily.", icon: <StarIcon className="w-6 h-6 text-[var(--color-secondary)]" /> },
      { title: "Connect", desc: "Follow, chat, and build your creative community.", icon: <UserIcon className="w-6 h-6 text-[var(--color-primary)]" /> }
      ].map((f, idx) => (
      <Card key={idx} className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:shadow-primary transition-shadow">
      <CardBody className="space-y-3 p-6">
      <div className="w-10 h-10 rounded-xl bg-[var(--color-background)] flex items-center justify-center border border-[var(--color-border)]">{f.icon}</div>
      <h3 className="text-lg font-semibold text-[var(--color-text)]">{f.title}</h3>
      <p className="text-sm text-[var(--color-text)]/85">{f.desc}</p>
      <Button size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)] w-max">Learn more</Button>
      </CardBody>
      </Card>
      ))}
      </div>
      </section>
  <section className="py-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[
      "https://pixabay.com/get/gc882469477f34fa3d5dffa927c021c83d5a7cd25d5d7187b7175ab2eb6d35eb208ef797400a969df231c242f83c1eb1318bd914d64a34dd0e92db49a0f0cd3d6_640.jpg",
      "https://pixabay.com/get/gcde02af9c866d807f2bc0b6dd7a6ed8e6974d603bac580a5cc3cd45c8c52457121f1713b79c9c8897aeb892c97bfe857dc93d3551a28835fcb945a32590bc27b_640.jpg",
      "https://pixabay.com/get/gd3e6d221ac34830379d117351e05f00d5a1c5182b0295422204e7e6ef87dd4c7447087d6cdeb811301a408472f05b2b483a5d8e284401ce4e33100532843564a_640.jpg",
      "https://pixabay.com/get/g88b4e1ed60e9124202f7f20ad0c57810cd833b45aabfff236a1d8bf61d0e97f0cf8ce9f9105ae1303c214133637004d3_640.jpg",
      "https://pixabay.com/get/g05f2e21650885bd40b9f214c0666529a90ce6463bc309d5e45a5352e57b8faea8275d443a35bb6d366dea4558cf76fa7dd1ed349418b6a9e1d338f5b202de268_640.jpg",
      "https://pixabay.com/get/g7d3dbc5565baa394a4bf7bbf7490e9fa57a9013c12d994de7b3fed22d6c991c9978d20bbb98a5cc4f9f060c1a341970f70e4e5eafec8b60d31c42d140272046c_640.jpg"
      ].map((src, idx) => (
      <Card key={idx} className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] overflow-hidden">
      <CardBody className="p-0">
      <div className="relative">
      <Image src={src} alt={`trending-${idx}`} className="w-full h-56 object-cover" removeWrapper />
      <div className="absolute top-3 left-3 flex items-center gap-2">
      <Avatar size="sm" src={`https://i.pravatar.cc/40?img=${idx+2}`} />
      <span className="text-xs font-medium text-[var(--color-text)]">@creator{idx+1}</span>
      </div>
      </div>
      </CardBody>
      <CardFooter className="flex items-center justify-between px-3 py-2">
      <div className="flex items-center gap-1">
      <Button isIconOnly className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]"><HeartIcon className="w-5 h-5 text-[var(--color-text)]" /></Button>
      <Button isIconOnly className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]"><ChatBubbleLeftIcon className="w-5 h-5 text-[var(--color-text)]" /></Button>
      <Button isIconOnly className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]"><PaperAirplaneIcon className="w-5 h-5 text-[var(--color-text)]" /></Button>
      </div>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-white px-3">Open</Button>
      </CardFooter>
      </Card>
      ))}
      </div>
      </section>
      </div>
    </div>
  );
}
