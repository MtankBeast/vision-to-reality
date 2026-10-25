import lightLogo from "@/assets/tend-logo-light.png.asset.json";
import darkLogo from "@/assets/tend-logo-dark.png.asset.json";
import { brand } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Theme-aware logo. `onDark` forces the white variant for navy backgrounds. */
export function Logo({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  if (onDark) {
    return <img src={darkLogo.url} alt={brand.name} className={cn("h-10 w-auto", className)} />;
  }
  return (
    <>
      <img src={lightLogo.url} alt={brand.name} className={cn("h-10 w-auto dark:hidden", className)} />
      <img src={darkLogo.url} alt={brand.name} className={cn("hidden h-10 w-auto dark:block", className)} />
    </>
  );
}
