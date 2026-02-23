
        import React, { useState } from "react";
import { Input, Button } from "@heroui/react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
        export default function SearchBar() {
  const [value, setValue] = useState("");
        return (
            <div className="flex items-center gap-2">
    <Input
    aria-label="Search"
    placeholder="Search..."
    value={value}
    onValueChange={setValue}
    classNames={{
    base: "w-full max-w-xs",
    inputWrapper: "backdrop-blur-sm bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70",
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    />
    <Button className="rounded-xl bg-[var(--color-primary)] text-white px-4">Search</Button>
    </div>
        );
        }
