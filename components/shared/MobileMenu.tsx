"use client";

import Link from "next/link";
import Image from "next/image";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MarketingLink {
  href: string;
  label: string;
}

interface MobileMenuUser {
  name?: string | null;
  username?: string;
  image?: string | null;
}

interface MobileMenuProps {
  marketingLinks: readonly MarketingLink[];
  user: MobileMenuUser | null | undefined;
  signOutAction: () => Promise<void>;
}

export default function MobileMenu({
  marketingLinks,
  user,
  signOutAction,
}: MobileMenuProps): React.JSX.Element {
  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </DialogPrimitive.Trigger>

      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          className={cn(
            "fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
          )}
        />
        <DialogPrimitive.Content
          className={cn(
            "fixed inset-y-0 right-0 z-50 flex h-full w-full max-w-sm flex-col border-l border-white/10 bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right"
          )}
        >
          <div className="flex items-center justify-between">
            <DialogPrimitive.Title className="text-[15px] font-semibold tracking-tight">
              Menu
            </DialogPrimitive.Title>
            <DialogPrimitive.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Close menu">
                <X className="h-5 w-5" />
              </Button>
            </DialogPrimitive.Close>
          </div>

          <nav className="mt-8 flex flex-col gap-1">
            {marketingLinks.map(({ href, label }) => (
              <DialogPrimitive.Close asChild key={href}>
                <Link
                  href={href}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                >
                  {label}
                </Link>
              </DialogPrimitive.Close>
            ))}
          </nav>

          <div className="mt-6 border-t border-white/10 pt-6">
            {user ? (
              <div className="flex flex-col gap-3">
                {user.image ? (
                  <div className="flex items-center gap-3 px-3">
                    <Image
                      src={user.image}
                      alt={user.name ?? "User avatar"}
                      width={32}
                      height={32}
                      className="rounded-full"
                    />
                    <span className="text-sm font-medium">{user.name}</span>
                  </div>
                ) : null}
                <DialogPrimitive.Close asChild>
                  <Button
                    asChild
                    variant="ghost"
                    className="w-full justify-start"
                  >
                    <Link href="/dashboard">Dashboard</Link>
                  </Button>
                </DialogPrimitive.Close>
                {user.username ? (
                  <DialogPrimitive.Close asChild>
                    <Button
                      asChild
                      variant="ghost"
                      className="w-full justify-start"
                    >
                      <Link href={`/${user.username}`}>My Portfolio</Link>
                    </Button>
                  </DialogPrimitive.Close>
                ) : null}
                <form action={signOutAction}>
                  <Button
                    variant="outline"
                    type="submit"
                    className="w-full border-white/15 bg-transparent hover:bg-white/5"
                  >
                    Sign out
                  </Button>
                </form>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <DialogPrimitive.Close asChild>
                  <Button
                    asChild
                    variant="ghost"
                    className="w-full justify-start"
                  >
                    <Link href="/login">Log in</Link>
                  </Button>
                </DialogPrimitive.Close>
                <DialogPrimitive.Close asChild>
                  <Button asChild className="w-full">
                    <Link href="/register">Get started</Link>
                  </Button>
                </DialogPrimitive.Close>
              </div>
            )}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
