import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { WishlistProvider } from "./lib/wishlist";
import { RecentlyViewedProvider } from "./lib/recently-viewed";
import { CompareProvider } from "./lib/compare";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TooltipProvider>
      <WishlistProvider>
        <RecentlyViewedProvider>
          <CompareProvider>
            <App />
            <Toaster />
          </CompareProvider>
        </RecentlyViewedProvider>
      </WishlistProvider>
    </TooltipProvider>
  </StrictMode>
);
