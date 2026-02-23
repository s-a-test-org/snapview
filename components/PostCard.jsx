
        import React from "react";
import { Card, CardHeader, CardBody, CardFooter, Avatar, Image, Button, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Chip } from "@heroui/react";
import { HeartIcon, ChatBubbleLeftIcon, PaperAirplaneIcon, BookmarkIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
        export default function PostCard({ post }) {
        return (
            <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-primary overflow-hidden">
    <CardHeader className="flex items-center justify-between px-4 py-3">
    <div className="flex items-center gap-3">
    <Avatar src={post?.author?.avatar || "https://i.pravatar.cc/80?img=5"} className="w-9 h-9" />
    <div className="flex flex-col">
    <span className="text-sm font-semibold text-[var(--color-text)]">{post?.author?.name || "Alex Lee"}</span>
    <span className="text-xs text-[var(--color-text)]/80">{post?.location || "Unknown"}</span>
    </div>
    </div>
    <Dropdown>
    <DropdownTrigger>
    <Button isIconOnly className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
    <ChevronDownIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="Post actions" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[180px]" }}>
    <DropdownItem key="save" className="text-[var(--color-text)]">Save</DropdownItem>
    <DropdownItem key="share" className="text-[var(--color-text)]">Share</DropdownItem>
    <DropdownItem key="report" className="text-[var(--color-text)]" color="danger">Report</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </CardHeader>

    <CardBody className="p-0">
    <Image
    src={post?.image || "https://picsum.photos/seed/post/900/600"}
    alt={post?.caption || "Post image"}
    className="w-full h-auto object-cover"
    removeWrapper
    />
    </CardBody>

    <CardFooter className="flex flex-col gap-3 px-4 py-3">
    <div className="flex items-center justify-between">
    <div className="flex items-center gap-2">
    <Button isIconOnly className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
    <HeartIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Button>
    <Button isIconOnly className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
    <ChatBubbleLeftIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Button>
    <Button isIconOnly className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
    <PaperAirplaneIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Button>
    </div>
    <Button isIconOnly className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
    <BookmarkIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Button>
    </div>

    <div className="flex items-center gap-2">
    <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{post?.likes || 128} likes</Chip>
    <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">{post?.comments || 24} comments</Chip>
    </div>

    <p className="text-sm text-[var(--color-text)]">
    <span className="font-semibold text-[var(--color-text)]">{post?.author?.name || "Alex Lee"}</span>
    <span className="ml-2 text-[var(--color-text)]/90">{post?.caption || "Enjoying the view from the top! #sunset #travel"}</span>
    </p>
    </CardFooter>
    </Card>
        );
        }
