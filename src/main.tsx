import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { WishlistProvider } from "./lib/wishlist";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TooltipProvider>
      <WishlistProvider>
        <App />
        <Toaster />
      </WishlistProvider>
    </TooltipProvider>
  </StrictMode>
);
