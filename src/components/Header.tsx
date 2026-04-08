import { Button } from "@/components/ui/button";
import { KeyRound } from "lucide-react";

interface HeaderProps {
  onApiKeyClick: () => void;
  hasApiKey: boolean;
}

export function Header({ onApiKeyClick, hasApiKey }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-night/10 bg-ivory/95 backdrop-blur supports-[backdrop-filter]:bg-ivory/60">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <h1 className="font-display text-xl font-bold italic tracking-[-0.02em] text-auburn">
          ChannelFinder
        </h1>
        <Button
          variant="outline"
          size="sm"
          onClick={onApiKeyClick}
          className="gap-2 border-night/20 bg-transparent text-night hover:border-auburn hover:bg-auburn/5 hover:text-auburn"
        >
          <KeyRound className="h-4 w-4" />
          {hasApiKey ? "Clé API" : "Ajouter clé API"}
        </Button>
      </div>
    </header>
  );
}
