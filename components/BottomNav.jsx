
        import React from "react";
import { Navbar, Button, Link, Badge } from "@heroui/react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { HomeIcon, MagnifyingGlassIcon, PlusIcon, UserIcon } from "@heroicons/react/24/outline";
        export default function BottomNav() {
        return (
            <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden">
    <Navbar maxWidth="full" className="bg-[var(--color-surface)] border-t border-[var(--color-border)] text-[var(--color-text)] px-2 py-1">
    <div className="grid grid-cols-4 gap-2 w-full">
    <RouterLink to="/home" className="flex flex-col items-center justify-center py-2 rounded-xl hover:bg-[var(--color-background)]/60 transition-colors">
    <HomeIcon className="w-6 h-6 text-[var(--color-text)]" />
    <span className="text-[10px] text-[var(--color-text)]">Home</span>
    </RouterLink>
    <RouterLink to="/explore" className="flex flex-col items-center justify-center py-2 rounded-xl hover:bg-[var(--color-background)]/60 transition-colors">
    <MagnifyingGlassIcon className="w-6 h-6 text-[var(--color-text)]" />
    <span className="text-[10px] text-[var(--color-text)]">Explore</span>
    </RouterLink>
    <RouterLink to="/create" className="flex flex-col items-center justify-center py-2 rounded-xl hover:bg-[var(--color-background)]/60 transition-colors">
    <PlusIcon className="w-6 h-6 text-[var(--color-text)]" />
    <span className="text-[10px] text-[var(--color-text)]">Create</span>
    </RouterLink>
    <RouterLink to="/profile" className="flex flex-col items-center justify-center py-2 rounded-xl hover:bg-[var(--color-background)]/60 transition-colors">
    <UserIcon className="w-6 h-6 text-[var(--color-text)]" />
    <span className="text-[10px] text-[var(--color-text)]">Profile</span>
    </RouterLink>
    </div>
    </Navbar>
    </div>
        );
        }
