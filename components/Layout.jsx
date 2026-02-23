
        import React, { useEffect, useState } from "react";
import { NavLink, Link as RouterLink, useLocation } from "react-router-dom";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenuToggle, NavbarMenu, NavbarMenuItem, Input, Button, Avatar, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Badge, Switch, Card, Link } from "@heroui/react";
import { HomeIcon, MagnifyingGlassIcon, BellIcon, UserIcon, MapIcon, PlusIcon, ChatBubbleLeftIcon, Cog6ToothIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
        export default function Layout({ children }) {
  const [search, setSearch] = useState("");
  const [isDark, setIsDark] = useState(true);
  const location = useLocation();

  useEffect(() => {
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  }, [isDark]);

  const handleThemeToggle = (value) => {
  setIsDark(value);
  };

  const onUserMenuSelect = (key) => {
  // Handle user menu actions
  // e.g., navigate or open modals
  console.log("User menu:", key);
  };
        return (
            <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] flex">
    {/* Sidebar */}
    <aside className="hidden md:flex md:w-64 lg:w-72 flex-col gap-4 p-4 border-r border-[var(--color-border)] bg-[var(--color-background)]/80">
    <Card className="rounded-2xl p-4 bg-[var(--color-surface)] border border-[var(--color-border)] shadow-primary">
    <div className="flex items-center gap-2">
    <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)] flex items-center justify-center shadow-primary">
    <span className="text-xs font-bold text-[var(--color-text)]">SV</span>
    </div>
    <span className="text-lg font-semibold text-[var(--color-text)]">SnapView</span>
    </div>
    </Card>

    <nav className="flex-1 overflow-y-auto">
    <ul className="flex flex-col gap-1">
    {[
    { to: "/", label: "Landing", icon: <HomeIcon className="w-5 h-5 text-[var(--color-text)]" /> },
    { to: "/home", label: "Home", icon: <HomeIcon className="w-5 h-5 text-[var(--color-text)]" /> },
    { to: "/explore", label: "Explore", icon: <MagnifyingGlassIcon className="w-5 h-5 text-[var(--color-text)]" /> },
    { to: "/create", label: "Create", icon: <PlusIcon className="w-5 h-5 text-[var(--color-text)]" /> },
    { to: "/profile", label: "Profile", icon: <UserIcon className="w-5 h-5 text-[var(--color-text)]" /> },
    { to: "/messages", label: "Messages", icon: <ChatBubbleLeftIcon className="w-5 h-5 text-[var(--color-text)]" /> }
    ].map((item) => (
    <li key={item.to}>
    <NavLink
    to={item.to}
    exact
    activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
    className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[var(--color-primary)]/10 hover:text-[var(--color-primary)] transition-colors text-sm"
    >
    {item.icon}
    <span className="text-[var(--color-text)]">{item.label}</span>
    </NavLink>
    </li>
    ))}
    </ul>
    </nav>

    <div className="rounded-2xl p-4 bg-[var(--color-surface)] border border-[var(--color-border)]">
    <p className="text-sm text-[var(--color-text)]">Tip: Use the toggle above to switch themes.</p>
    </div>
    </aside>

    {/* Content area */}
    <div className="flex-1 flex flex-col min-w-0">
    {/* Header Navbar */}
    <Navbar
    maxWidth="xl"
    className="sticky top-0 z-40 backdrop-blur-md bg-[var(--color-background)]/80 text-[var(--color-text)] border-b border-[var(--color-border)] px-2"
    >
    <NavbarContent justify="start" className="gap-2">
    <NavbarMenuToggle className="text-[var(--color-text)] md:hidden" />
    <NavbarBrand className="md:hidden">
    <RouterLink to="/" className="text-[var(--color-text)] font-semibold">SnapView</RouterLink>
    </NavbarBrand>
    </NavbarContent>

    <NavbarContent className="hidden sm:flex" justify="center">
    <NavbarItem>
    <Input
    aria-label="Search"
    placeholder="Search..."
    value={search}
    onValueChange={setSearch}
    classNames={{
    base: "min-w-[280px]",
    inputWrapper: "backdrop-blur-sm bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl shadow-sm py-1",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]",
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    />
    </NavbarItem>
    </NavbarContent>

    <NavbarContent justify="end" className="gap-2">
    <NavbarItem className="hidden sm:flex">
    <Switch
    isSelected={isDark}
    onValueChange={handleThemeToggle}
    size="sm"
    className="text-[var(--color-text)]"
    >
    <span className="text-xs text-[var(--color-text)]">{isDark ? "Dark" : "Light"}</span>
    </Switch>
    </NavbarItem>

    <NavbarItem>
    <Dropdown>
    <DropdownTrigger>
    <Button isIconOnly className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
    <div className="relative">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="absolute -top-1 -right-1 inline-flex items-center justify-center text-[10px] w-4 h-4 rounded-full bg-[var(--color-accent)] text-white">3</span>
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="Notifications" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[220px]" }}>
    <DropdownItem key="n1" className="text-[var(--color-text)]">New comment on your post</DropdownItem>
    <DropdownItem key="n2" className="text-[var(--color-text)]">Follower request</DropdownItem>
    <DropdownItem key="n3" className="text-[var(--color-text)]">Update available</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarItem>

    <NavbarItem>
    <Dropdown>
    <DropdownTrigger>
    <Button className="rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] px-2 py-1">
    <div className="flex items-center gap-2">
    <Avatar size="sm" className="w-6 h-6" src="https://i.pravatar.cc/40?img=3" />
    <ChevronDownIcon className="w-4 h-4 text-[var(--color-text)]" />
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User menu" onAction={(key) => onUserMenuSelect(String(key))} classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[200px]" }}>
    <DropdownItem key="profile" className="text-[var(--color-text)]">Profile</DropdownItem>
    <DropdownItem key="settings" className="text-[var(--color-text)]">Settings</DropdownItem>
    <DropdownItem key="logout" className="text-[var(--color-text)]" color="danger">Logout</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarItem>
    </NavbarContent>

    <NavbarMenu className="bg-[var(--color-background)]/95 backdrop-blur-md border-t border-[var(--color-border)]">
    {[
    { to: "/", label: "Landing" },
    { to: "/home", label: "Home" },
    { to: "/explore", label: "Explore" },
    { to: "/create", label: "Create" },
    { to: "/profile", label: "Profile" },
    { to: "/messages", label: "Messages" }
    ].map((item) => (
    <NavbarMenuItem key={item.to}>
    <RouterLink to={item.to} className="text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors text-sm">{item.label}</RouterLink>
    </NavbarMenuItem>
    ))}
    </NavbarMenu>
    </Navbar>

    {/* Main content */}
    <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 bg-[var(--color-background)]">
    {children}
    </main>
    </div>
    </div>
        );
        }
