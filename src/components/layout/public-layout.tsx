import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./header";
import { Footer } from "./footer";

const TRANSPARENT_HEADER_ROUTES = ["/"];

export function PublicLayout() {
  const location = useLocation();
  const variant = TRANSPARENT_HEADER_ROUTES.includes(location.pathname) ? "transparent" : "solid";

  return (
    <div className="flex min-h-screen flex-col">
      <Header variant={variant} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
