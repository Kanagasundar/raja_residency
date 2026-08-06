import * as React from "react";
import { WifiOff } from "lucide-react";

export function OfflineBanner() {
  const [offline, setOffline] = React.useState(() => typeof navigator !== "undefined" && !navigator.onLine);

  React.useEffect(() => {
    const goOffline = () => setOffline(true);
    const goOnline = () => setOffline(false);
    window.addEventListener("offline", goOffline);
    window.addEventListener("online", goOnline);
    return () => {
      window.removeEventListener("offline", goOffline);
      window.removeEventListener("online", goOnline);
    };
  }, []);

  if (!offline) return null;

  return (
    <div className="fixed top-0 inset-x-0 z-[60] bg-foreground text-background text-sm py-2 px-4 flex items-center justify-center gap-2 print:hidden">
      <WifiOff className="size-3.5" />
      You're offline — some features may not work until your connection is back.
    </div>
  );
}
