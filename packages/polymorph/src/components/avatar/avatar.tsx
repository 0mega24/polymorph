"use client";

import { Avatar as AvatarPrimitive } from "radix-ui";
import type { ComponentProps, ReactElement } from "react";

import { cn } from "../../lib/cn.ts";
import { useDefaults } from "../../provider/defaults.ts";

export function Avatar(ownProps: ComponentProps<typeof AvatarPrimitive.Root>): ReactElement {
  const { className, ...props } = useDefaults("Avatar", ownProps);
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn("relative flex size-8 shrink-0 overflow-hidden rounded-full", className)}
      {...props}
    />
  );
}

export function AvatarImage(ownProps: ComponentProps<typeof AvatarPrimitive.Image>): ReactElement {
  const { className, ...props } = useDefaults("AvatarImage", ownProps);
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full object-cover", className)}
      {...props}
    />
  );
}

export function AvatarFallback(ownProps: ComponentProps<typeof AvatarPrimitive.Fallback>): ReactElement {
  const { className, ...props } = useDefaults("AvatarFallback", ownProps);
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-muted text-sm text-foreground select-none",
        className,
      )}
      {...props}
    />
  );
}
