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
import { Copy, Check, Hash, Loader2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Label } from "@/components/ui/label";
import { ThemeToggle } from "@/components/theme-toggle";
import { ColorPicker } from "@/components/color-picker";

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
    <div className="relative flex min-h-screen w-full flex-col bg-background">
      {/* Animated gradient background */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      
      {/* Header with controls */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary shadow-sm">
              <Hash className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-bold tracking-tight">Hashify</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">SHA-256 Generator</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <ColorPicker />
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 flex flex-1 items-center justify-center p-4 sm:p-6">
        <Card className="w-full max-w-2xl border-border/50 shadow-2xl backdrop-blur-sm animate-in fade-in-0 zoom-in-95 duration-700">
          <CardHeader className="text-center space-y-4 pb-8">
            <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-primary/5 text-primary shadow-lg ring-1 ring-primary/20 sm:h-20 sm:w-20">
              <Sparkles className="h-8 w-8 sm:h-10 sm:w-10 animate-pulse" />
            </div>
            <div>
              <CardTitle className="text-3xl font-headline font-bold tracking-tight sm:text-4xl bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text">
                Generate SHA-256 Hash
              </CardTitle>
              <CardDescription className="mt-2 text-base text-muted-foreground sm:text-lg">
                Instantly generate secure cryptographic hashes from any text
              </CardDescription>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6 px-4 pb-6 sm:px-6 sm:pb-8">
            <div className="grid w-full gap-3">
              <div className="flex justify-between items-center">
                <Label htmlFor="text-input" className="text-sm font-semibold">
                  Your Text
                </Label>
                <Button 
                  variant="link" 
                  size="sm" 
                  className="h-auto p-0 text-xs font-medium" 
                  onClick={handleUseSampleText}
                >
                  Use sample text
                </Button>
              </div>
              <Textarea
                id="text-input"
                placeholder="Type or paste your text here..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                rows={6}
                className="resize-none border-border/50 bg-background/50 backdrop-blur-sm focus:border-primary/50 focus:ring-primary/20 transition-all"
              />
            </div>
            
            <Button
              onClick={handleGenerateHash}
              disabled={isGenerating || !input}
              className="w-full shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 disabled:shadow-none"
              size="lg"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Generating Hash...
                </>
              ) : (
                <>
                  <Hash className="mr-2 h-5 w-5" />
                  Generate Hash
                </>
              )}
            </Button>
            
            {(isGenerating || hash) && (
              <div className="space-y-3 pt-2 animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
                <Label htmlFor="hash-output" className="text-sm font-semibold">
                  Generated SHA-256 Hash
                </Label>
                {isGenerating ? (
                  <div className="flex h-[88px] w-full items-center justify-center rounded-lg border-2 border-dashed border-border/50 bg-muted/20">
                    <div className="flex flex-col items-center gap-2">
                      <Loader2 className="h-6 w-6 animate-spin text-primary" />
                      <span className="text-xs text-muted-foreground">Computing hash...</span>
                    </div>
                  </div>
                ) : (
                  <div className="group relative overflow-hidden rounded-lg border border-border/50 bg-muted/30 backdrop-blur-sm transition-all hover:border-primary/30 hover:shadow-lg">
                    <pre
                      id="hash-output"
                      className="w-full break-all p-4 pr-14 font-mono text-sm leading-relaxed"
                    >
                      <code className="text-foreground/90">{hash}</code>
                    </pre>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={handleCopyToClipboard}
                      className="absolute right-3 top-1/2 h-9 w-9 -translate-y-1/2 rounded-md text-muted-foreground transition-all hover:bg-primary/10 hover:text-primary"
                      aria-label="Copy hash"
                    >
                      {isCopied ? (
                        <Check className="h-5 w-5 text-green-500" />
                      ) : (
                        <Copy className="h-5 w-5" />
                      )}
                    </Button>
                    
                    {/* Shine effect on hover */}
                    <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/40 bg-background/80 backdrop-blur-md py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Made with <span className="text-primary">♥</span> by Henda, powered by Firebase Studio
          </p>
        </div>
      </footer>
    </div>
  );
}
