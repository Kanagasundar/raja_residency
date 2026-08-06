import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { PublicLayout } from "@/components/layout/public-layout";
import { OwnerLayout } from "@/components/layout/owner-layout";
import { EmployeeLayout } from "@/components/layout/employee-layout";
import { ScrollToTop } from "@/components/layout/scroll-to-top";

import LandingPage from "@/pages/landing";
import SearchResultsPage from "@/pages/search-results";
import PropertyDetailPage from "@/pages/property-detail";
import WishlistPage from "@/pages/wishlist";
import TripsPage from "@/pages/trips";
import ProfilePage from "@/pages/profile";
import NotificationsPage from "@/pages/notifications";
import SupportPage from "@/pages/support";
import OffersPage from "@/pages/offers";
import ContactPage from "@/pages/contact";
import BlogPage from "@/pages/blog";
import AboutPage from "@/pages/about";
import TermsPage from "@/pages/terms";
import PrivacyPage from "@/pages/privacy";
import NotFoundPage from "@/pages/not-found";
import ServerErrorPage from "@/pages/server-error";

import GuestDetailsPage from "@/pages/booking/guest-details";
import PaymentPage from "@/pages/booking/payment";
import ConfirmationPage from "@/pages/booking/confirmation";

import OwnerDashboardPage from "@/pages/owner/dashboard";
import OwnerPropertiesPage from "@/pages/owner/properties";
import OwnerPropertyDetailPage from "@/pages/owner/properties/detail";
import OwnerNewPropertyPage from "@/pages/owner/properties/new";
import OwnerAvailabilityPage from "@/pages/owner/availability";
import OwnerPricingPage from "@/pages/owner/pricing";
import OwnerBookingsPage from "@/pages/owner/bookings";
import OwnerRevenuePage from "@/pages/owner/revenue";
import OwnerReportsPage from "@/pages/owner/reports";
import OwnerStaffPage from "@/pages/owner/staff";
import OwnerSupportPage from "@/pages/owner/support";
import OwnerSettingsPage from "@/pages/owner/settings";

import EmployeeDashboardPage from "@/pages/employee/dashboard";
import EmployeeCheckInPage from "@/pages/employee/check-in";
import EmployeeCheckOutPage from "@/pages/employee/check-out";
import EmployeeRoomsPage from "@/pages/employee/rooms";
import EmployeeHousekeepingPage from "@/pages/employee/housekeeping";
import EmployeeRequestsPage from "@/pages/employee/requests";
import EmployeeMaintenancePage from "@/pages/employee/maintenance";
import EmployeeLostFoundPage from "@/pages/employee/lost-found";
import EmployeeShiftPage from "@/pages/employee/shift";
import EmployeeInventoryPage from "@/pages/employee/inventory";
import EmployeeNotificationsPage from "@/pages/employee/notifications";
import EmployeeProfilePage from "@/pages/employee/profile";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/search" element={<SearchResultsPage />} />
          <Route path="/property/:slug" element={<PropertyDetailPage />} />

          <Route path="/booking/guest-details" element={<GuestDetailsPage />} />
          <Route path="/booking/payment" element={<PaymentPage />} />
          <Route path="/booking/confirmation" element={<ConfirmationPage />} />

          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/trips" element={<TripsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/faq" element={<SupportPage />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />

          <Route path="/500" element={<ServerErrorPage />} />
          <Route path="/404" element={<NotFoundPage />} />
        </Route>

        <Route path="/owner" element={<OwnerLayout />}>
          <Route index element={<Navigate to="/owner/dashboard" replace />} />
          <Route path="dashboard" element={<OwnerDashboardPage />} />
          <Route path="properties" element={<OwnerPropertiesPage />} />
          <Route path="properties/new" element={<OwnerNewPropertyPage />} />
          <Route path="properties/:id" element={<OwnerPropertyDetailPage />} />
          <Route path="availability" element={<OwnerAvailabilityPage />} />
          <Route path="pricing" element={<OwnerPricingPage />} />
          <Route path="bookings" element={<OwnerBookingsPage />} />
          <Route path="revenue" element={<OwnerRevenuePage />} />
          <Route path="reports" element={<OwnerReportsPage />} />
          <Route path="staff" element={<OwnerStaffPage />} />
          <Route path="support" element={<OwnerSupportPage />} />
          <Route path="settings" element={<OwnerSettingsPage />} />
        </Route>

        <Route path="/employee" element={<EmployeeLayout />}>
          <Route index element={<Navigate to="/employee/dashboard" replace />} />
          <Route path="dashboard" element={<EmployeeDashboardPage />} />
          <Route path="check-in" element={<EmployeeCheckInPage />} />
          <Route path="check-out" element={<EmployeeCheckOutPage />} />
          <Route path="rooms" element={<EmployeeRoomsPage />} />
          <Route path="housekeeping" element={<EmployeeHousekeepingPage />} />
          <Route path="requests" element={<EmployeeRequestsPage />} />
          <Route path="maintenance" element={<EmployeeMaintenancePage />} />
          <Route path="lost-found" element={<EmployeeLostFoundPage />} />
          <Route path="shift" element={<EmployeeShiftPage />} />
          <Route path="inventory" element={<EmployeeInventoryPage />} />
          <Route path="notifications" element={<EmployeeNotificationsPage />} />
          <Route path="profile" element={<EmployeeProfilePage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
