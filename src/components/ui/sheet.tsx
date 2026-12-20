"use client";

import { Dialog } from "radix-ui";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export const SheetClose = Dialog.Close;

export function SheetContent({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-forest-950/60" />
      <Dialog.Content
        aria-describedby={undefined}
        className={cn("fixed inset-y-0 right-0 z-50 w-[min(340px,86vw)] overflow-y-auto bg-paper p-6", className)}
      >
        <div className="mb-6 flex items-center justify-between">
          <Dialog.Title className="font-bold">{title}</Dialog.Title>
          <Dialog.Close className="-mr-2 grid size-11 place-items-center" aria-label="Close menu">
            <X className="size-6" />
          </Dialog.Close>
        </div>
        {children}
      </Dialog.Content>
    </Dialog.Portal>
  );
}
