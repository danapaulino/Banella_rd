import type { ComponentChildren, JSX } from "preact";

type Variant = "primary" | "secondary" | "tertiary" | "danger";

interface ButtonProps
  extends Omit<JSX.IntrinsicElements["button"], "class" | "children"> {
  variant?: Variant;
  block?: boolean;
  size?: "md" | "sm";
  children: ComponentChildren;
}

export function Button({
  variant = "primary",
  block = false,
  size = "md",
  children,
  ...rest
}: ButtonProps) {
  const classes = [
    "btn",
    `btn-${variant}`,
    size === "sm" ? "btn-sm" : "",
    block ? "btn-block" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button class={classes} {...rest}>
      {children}
    </button>
  );
}
