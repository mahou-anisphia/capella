import { AppMenu } from "~/components/layout/app-menu";
import { InstallAppButton } from "~/components/pwa/install-app-button";
import { ThemeToggle } from "~/components/theme/theme-toggle";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-2xl items-center justify-between px-4 py-3">
      <AppMenu />
      <div className="flex items-center gap-1">
        <InstallAppButton />
        <ThemeToggle />
      </div>
    </header>
  );
}
