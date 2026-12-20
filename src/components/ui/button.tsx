import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap transition-colors [&_svg]:size-[1.15em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-forest-800 text-white hover:bg-forest-900",
        coral: "bg-coral text-forest-900 hover:bg-[#ff9a80]",
        link: "text-forest-800 underline decoration-2 underline-offset-[6px] decoration-ember/50 hover:decoration-ember",
        chip: "border border-current/25 hover:border-current aria-pressed:border-leaf aria-pressed:bg-leaf aria-pressed:text-forest-900",
      },
      size: {
        md: "h-12 rounded-[var(--radius-md)] px-6",
        sm: "h-11 rounded-[var(--radius-md)] px-4 text-[0.95rem]",
        inline: "min-h-11",
        icon: "size-11 rounded-[var(--radius-md)]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
