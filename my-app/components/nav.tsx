import { BookOpen, Code2 } from "lucide-react";

export function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <a href="#" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent/10 text-accent font-mono text-xs">
            CX
          </span>
          ContextX
        </a>

        <div className="flex items-center gap-1 sm:gap-2">
          <a
            href="#how-it-works"
            className="hidden sm:inline-flex px-3 py-1.5 text-sm text-muted hover:text-foreground transition-colors"
          >
            How it works
          </a>
          <a
            href="#features"
            className="hidden sm:inline-flex px-3 py-1.5 text-sm text-muted hover:text-foreground transition-colors"
          >
            Features
          </a>
          <a
            href="https://github.com/Himmu09c5z/ContextX"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm text-muted hover:text-foreground hover:border-foreground/20 transition-colors"
          >
            <Code2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <a
            href="#get-started"
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent/10 px-3 py-1.5 text-sm font-medium text-accent hover:bg-accent/20 transition-colors"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Docs</span>
          </a>
        </div>
      </nav>
    </header>
  );
}