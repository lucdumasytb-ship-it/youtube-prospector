import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ApiKeyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  apiKey: string;
  onSave: (key: string) => void;
  onClear: () => void;
}

export function ApiKeyDialog({
  open,
  onOpenChange,
  apiKey,
  onSave,
  onClear,
}: ApiKeyDialogProps) {
  const [value, setValue] = useState(apiKey);

  const handleSave = () => {
    if (value.trim()) {
      onSave(value.trim());
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Clé API YouTube</DialogTitle>
          <DialogDescription>
            Entre ta clé YouTube Data API v3. Elle est stockée uniquement dans
            ton navigateur (localStorage).
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          <Label htmlFor="api-key">Clé API</Label>
          <Input
            id="api-key"
            type="password"
            placeholder="AIza..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
          />
        </div>
        <DialogFooter className="gap-2">
          {apiKey && (
            <Button
              variant="destructive"
              onClick={() => {
                onClear();
                setValue("");
                onOpenChange(false);
              }}
            >
              Supprimer
            </Button>
          )}
          <Button onClick={handleSave} disabled={!value.trim()}>
            Enregistrer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
