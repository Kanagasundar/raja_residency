import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { PublicLayout } from "@/components/layout/public-layout";
import { OwnerLayout } from "@/components/layout/owner-layout";
import { EmployeeLayout } from "@/components/layout/employee-layout";
import { AdminLayout } from "@/components/layout/admin-layout";
import { ScrollToTop } from "@/components/layout/scroll-to-top";
import { DemoPanel } from "@/components/demo/demo-panel";
import { CompareBar } from "@/components/marketplace/compare-bar";
import { OfflineBanner } from "@/components/common/offline-banner";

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
import MaintenancePage from "@/pages/maintenance";

import BecomeAPartnerPage from "@/pages/become-a-partner";
import PartnerOnboardingPage from "@/pages/partner/onboarding";
import CollectionsPage from "@/pages/collections";
import ComparePage from "@/pages/compare";
import RewardsPage from "@/pages/rewards";
import ReferralsPage from "@/pages/referrals";
import GiftCardsPage from "@/pages/gift-cards";
import GuidesPage from "@/pages/guides";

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

import AdminDashboardPage from "@/pages/admin/dashboard";
import AdminApprovalsPage from "@/pages/admin/approvals";
import AdminPropertiesPage from "@/pages/admin/properties";
import AdminOwnersPage from "@/pages/admin/owners";
import AdminEmployeesPage from "@/pages/admin/employees";
import AdminBookingsPage from "@/pages/admin/bookings";
import AdminPaymentsPage from "@/pages/admin/payments";
import AdminMarketplacePage from "@/pages/admin/marketplace";
import AdminCmsPage from "@/pages/admin/cms";
import AdminSeoPage from "@/pages/admin/seo";
import AdminUsersPage from "@/pages/admin/users";
import AdminSupportPage from "@/pages/admin/support";
import AdminAnalyticsPage from "@/pages/admin/analytics";
import AdminAuditLogsPage from "@/pages/admin/audit-logs";
import AdminSettingsPage from "@/pages/admin/settings";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <OfflineBanner />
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

          <Route path="/become-a-partner" element={<BecomeAPartnerPage />} />
          <Route path="/partner/onboarding" element={<PartnerOnboardingPage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/rewards" element={<RewardsPage />} />
          <Route path="/referrals" element={<ReferralsPage />} />
          <Route path="/gift-cards" element={<GiftCardsPage />} />
          <Route path="/guides" element={<GuidesPage />} />

          <Route path="/500" element={<ServerErrorPage />} />
          <Route path="/maintenance" element={<MaintenancePage />} />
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

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="approvals" element={<AdminApprovalsPage />} />
          <Route path="properties" element={<AdminPropertiesPage />} />
          <Route path="owners" element={<AdminOwnersPage />} />
          <Route path="employees" element={<AdminEmployeesPage />} />
          <Route path="bookings" element={<AdminBookingsPage />} />
          <Route path="payments" element={<AdminPaymentsPage />} />
          <Route path="marketplace" element={<AdminMarketplacePage />} />
          <Route path="cms" element={<AdminCmsPage />} />
          <Route path="seo" element={<AdminSeoPage />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="support" element={<AdminSupportPage />} />
          <Route path="analytics" element={<AdminAnalyticsPage />} />
          <Route path="audit-logs" element={<AdminAuditLogsPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <CompareBar />
      <DemoPanel />
    </BrowserRouter>
  );
}

export default App;
