export function navLinkClass(isActive: boolean) {
  return `rounded-full px-5 py-2.5 font-medium transition-colors ${
    isActive
      ? "bg-accent text-primary"
      : "text-muted-foreground hover:bg-muted hover:text-foreground"
  }`;
}
