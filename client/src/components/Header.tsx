import { Calculator } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="container mx-auto px-3 sm:px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <div className="flex items-center gap-2 min-w-0">
              <Calculator className="h-5 w-5 sm:h-6 sm:w-6 text-primary flex-shrink-0" />
              <h1 className="text-base sm:text-xl font-semibold text-foreground truncate">
                <span className="hidden sm:inline">Real Estate Deal Analyzer</span>
                <span className="sm:hidden">Deal Analyzer</span>
              </h1>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}