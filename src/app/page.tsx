"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Copy, Check, Hash, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Label } from "@/components/ui/label";

const SAMPLE_TEXT = "The quick brown fox jumps over the lazy dog.";

export default function Home() {
  const [input, setInput] = useState<string>("");
  const [hash, setHash] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const { toast } = useToast();

  const handleGenerateHash = async () => {
    if (!input.trim()) {
      toast({
        variant: "destructive",
        title: "Input required",
        description: "Please enter some text to generate a hash.",
      });
      return;
    }
    setIsGenerating(true);
    setHash("");

    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const encoder = new TextEncoder();
      const data = encoder.encode(input);
      const hashBuffer = await crypto.subtle.digest("SHA-256", data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
      setHash(hashHex);
    } catch (error) {
      console.error("Hashing error:", error);
      toast({
        variant: "destructive",
        title: "Error generating hash",
        description: "Could not generate hash. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyToClipboard = () => {
    if (!hash) return;
    navigator.clipboard.writeText(hash).then(
      () => {
        setIsCopied(true);
        toast({
          title: "Copied to clipboard!",
          description: "The SHA-256 hash is now on your clipboard.",
        });
        setTimeout(() => {
          setIsCopied(false);
        }, 2500);
      },
      () => {
        toast({
          variant: "destructive",
          title: "Copy failed",
          description: "Could not copy the hash to your clipboard.",
        });
      }
    );
  };
  
  const handleUseSampleText = () => {
    setInput(SAMPLE_TEXT);
  }

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 sm:p-6">
      <Card className="w-full max-w-2xl shadow-2xl animate-in fade-in-0 zoom-in-95 duration-500">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary sm:h-16 sm:w-16">
            <Hash className="h-7 w-7 sm:h-8 sm:w-8" />
          </div>
          <CardTitle className="text-2xl font-headline font-bold tracking-tight sm:text-3xl">
            Hashify
          </CardTitle>
          <CardDescription className="text-sm text-muted-foreground sm:text-base">
            Instantly generate a SHA-256 hash from your text.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 px-4 pb-4 sm:space-y-6 sm:px-6 sm:pb-6">
          <div className="grid w-full gap-2">
            <div className="flex justify-between items-center">
              <Label htmlFor="text-input" className="text-sm font-medium">
                Your Text
              </Label>
              <Button variant="link" size="sm" className="px-1" onClick={handleUseSampleText}>
                Use sample text
              </Button>
            </div>
            <Textarea
              id="text-input"
              placeholder="Type or paste your text here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              rows={5}
              className="resize-none"
            />
          </div>
          <Button
            onClick={handleGenerateHash}
            disabled={isGenerating || !input}
            className="w-full"
            size="lg"
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Generating...
              </>
            ) : (
              "Generate Hash"
            )}
          </Button>
          {(isGenerating || hash) && (
            <div className="space-y-2 pt-2 sm:pt-4 animate-in fade-in-0 duration-500">
              <Label htmlFor="hash-output" className="text-sm font-medium">
                Generated SHA-256 Hash
              </Label>
              {isGenerating ? (
                <div className="flex h-[76px] w-full items-center justify-center rounded-md border border-dashed">
                  <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                </div>
              ) : (
                <div className="relative">
                  <pre
                    id="hash-output"
                    className="w-full break-all rounded-md border bg-muted/30 p-3 pr-12 font-mono text-sm"
                  >
                    <code>{hash}</code>
                  </pre>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleCopyToClipboard}
                    className="absolute right-2 top-1/2 h-8 w-8 -translate-y-1/2 text-muted-foreground"
                    aria-label="Copy hash"
                  >
                    {isCopied ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
      <footer className="mt-8 text-center text-sm text-muted-foreground">
        Made by Henda, powered by Firebase Studio
      </footer>
    </div>
  );
}
