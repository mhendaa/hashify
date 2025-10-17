"use client";

import * as React from "react";
import { Palette, Check } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

const PRESET_COLORS = [
  { name: "Blue", hue: 207 },
  { name: "Purple", hue: 270 },
  { name: "Pink", hue: 330 },
  { name: "Red", hue: 0 },
  { name: "Orange", hue: 30 },
  { name: "Yellow", hue: 50 },
  { name: "Green", hue: 140 },
  { name: "Teal", hue: 180 },
];

export function ColorPicker() {
  const { primaryHue, setPrimaryHue } = useTheme();
  const [localHue, setLocalHue] = React.useState(primaryHue);

  React.useEffect(() => {
    setLocalHue(primaryHue);
  }, [primaryHue]);

  const handleHueChange = (value: number[]) => {
    setLocalHue(value[0]);
    setPrimaryHue(value[0]);
  };

  const handlePresetClick = (hue: number) => {
    setLocalHue(hue);
    setPrimaryHue(hue);
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative h-10 w-10 rounded-full transition-all hover:bg-primary/10"
        >
          <Palette className="h-5 w-5" />
          <span className="sr-only">Customize colors</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium">Theme Color</Label>
            <p className="text-xs text-muted-foreground">
              Customize the primary color of the application
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div
                className="h-10 w-10 shrink-0 rounded-full border-2 border-border shadow-sm transition-all"
                style={{
                  background: `hsl(${localHue}, 89%, 68%)`,
                }}
              />
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium">Hue</span>
                  <span className="text-xs text-muted-foreground">{localHue}°</span>
                </div>
                <Slider
                  value={[localHue]}
                  onValueChange={handleHueChange}
                  min={0}
                  max={360}
                  step={1}
                  className="w-full"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-xs font-medium">Presets</Label>
              <div className="grid grid-cols-4 gap-2">
                {PRESET_COLORS.map((color) => (
                  <button
                    key={color.hue}
                    onClick={() => handlePresetClick(color.hue)}
                    className="group relative flex flex-col items-center gap-1 rounded-md p-2 hover:bg-accent transition-colors"
                  >
                    <div
                      className="h-8 w-8 rounded-full border-2 border-border shadow-sm transition-all group-hover:scale-110"
                      style={{
                        background: `hsl(${color.hue}, 89%, 68%)`,
                      }}
                    />
                    {primaryHue === color.hue && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm">
                          <Check className="h-4 w-4 text-foreground" />
                        </div>
                      </div>
                    )}
                    <span className="text-[10px] font-medium text-muted-foreground">
                      {color.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
