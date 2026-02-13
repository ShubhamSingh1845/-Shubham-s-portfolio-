export function Footer() {
  return (
    <footer className="w-full border-t border-border/40">
      <div className="container mx-auto py-6 text-center text-sm text-foreground/60">
        © {new Date().getFullYear()} Shubham Kumar. All Rights Reserved.
      </div>
    </footer>
  );
}
