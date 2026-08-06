import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { PublicLayout } from "@/components/layout/public-layout";
import { OwnerLayout } from "@/components/layout/owner-layout";
import { EmployeeLayout } from "@/components/layout/employee-layout";
import { AdminLayout } from "@/components/layout/admin-layout";
import { ScrollToTop } from "@/components/layout/scroll-to-top";
import { RouteLoader } from "@/components/layout/route-loader";
import { DemoPanel } from "@/components/demo/demo-panel";
import { CompareBar } from "@/components/marketplace/compare-bar";
import { OfflineBanner } from "@/components/common/offline-banner";

const LandingPage = lazy(() => import("@/pages/landing"));
const SearchResultsPage = lazy(() => import("@/pages/search-results"));
const PropertyDetailPage = lazy(() => import("@/pages/property-detail"));
const WishlistPage = lazy(() => import("@/pages/wishlist"));
const TripsPage = lazy(() => import("@/pages/trips"));
const ProfilePage = lazy(() => import("@/pages/profile"));
const NotificationsPage = lazy(() => import("@/pages/notifications"));
const SupportPage = lazy(() => import("@/pages/support"));
const OffersPage = lazy(() => import("@/pages/offers"));
const ContactPage = lazy(() => import("@/pages/contact"));
const BlogPage = lazy(() => import("@/pages/blog"));
const AboutPage = lazy(() => import("@/pages/about"));
const TermsPage = lazy(() => import("@/pages/terms"));
const PrivacyPage = lazy(() => import("@/pages/privacy"));
const NotFoundPage = lazy(() => import("@/pages/not-found"));
const ServerErrorPage = lazy(() => import("@/pages/server-error"));
const MaintenancePage = lazy(() => import("@/pages/maintenance"));

const BecomeAPartnerPage = lazy(() => import("@/pages/become-a-partner"));
const PartnerOnboardingPage = lazy(() => import("@/pages/partner/onboarding"));
const CollectionsPage = lazy(() => import("@/pages/collections"));
const ComparePage = lazy(() => import("@/pages/compare"));
const RewardsPage = lazy(() => import("@/pages/rewards"));
const ReferralsPage = lazy(() => import("@/pages/referrals"));
const GiftCardsPage = lazy(() => import("@/pages/gift-cards"));
const GuidesPage = lazy(() => import("@/pages/guides"));

const GuestDetailsPage = lazy(() => import("@/pages/booking/guest-details"));
const PaymentPage = lazy(() => import("@/pages/booking/payment"));
const ConfirmationPage = lazy(() => import("@/pages/booking/confirmation"));

const OwnerDashboardPage = lazy(() => import("@/pages/owner/dashboard"));
const OwnerPropertiesPage = lazy(() => import("@/pages/owner/properties"));
const OwnerPropertyDetailPage = lazy(() => import("@/pages/owner/properties/detail"));
const OwnerNewPropertyPage = lazy(() => import("@/pages/owner/properties/new"));
const OwnerAvailabilityPage = lazy(() => import("@/pages/owner/availability"));
const OwnerPricingPage = lazy(() => import("@/pages/owner/pricing"));
const OwnerBookingsPage = lazy(() => import("@/pages/owner/bookings"));
const OwnerRevenuePage = lazy(() => import("@/pages/owner/revenue"));
const OwnerReportsPage = lazy(() => import("@/pages/owner/reports"));
const OwnerStaffPage = lazy(() => import("@/pages/owner/staff"));
const OwnerSupportPage = lazy(() => import("@/pages/owner/support"));
const OwnerSettingsPage = lazy(() => import("@/pages/owner/settings"));

const EmployeeDashboardPage = lazy(() => import("@/pages/employee/dashboard"));
const EmployeeCheckInPage = lazy(() => import("@/pages/employee/check-in"));
const EmployeeCheckOutPage = lazy(() => import("@/pages/employee/check-out"));
const EmployeeRoomsPage = lazy(() => import("@/pages/employee/rooms"));
const EmployeeHousekeepingPage = lazy(() => import("@/pages/employee/housekeeping"));
const EmployeeRequestsPage = lazy(() => import("@/pages/employee/requests"));
const EmployeeMaintenancePage = lazy(() => import("@/pages/employee/maintenance"));
const EmployeeLostFoundPage = lazy(() => import("@/pages/employee/lost-found"));
const EmployeeShiftPage = lazy(() => import("@/pages/employee/shift"));
const EmployeeInventoryPage = lazy(() => import("@/pages/employee/inventory"));
const EmployeeNotificationsPage = lazy(() => import("@/pages/employee/notifications"));
const EmployeeProfilePage = lazy(() => import("@/pages/employee/profile"));

const AdminDashboardPage = lazy(() => import("@/pages/admin/dashboard"));
const AdminApprovalsPage = lazy(() => import("@/pages/admin/approvals"));
const AdminPropertiesPage = lazy(() => import("@/pages/admin/properties"));
const AdminOwnersPage = lazy(() => import("@/pages/admin/owners"));
const AdminEmployeesPage = lazy(() => import("@/pages/admin/employees"));
const AdminBookingsPage = lazy(() => import("@/pages/admin/bookings"));
const AdminPaymentsPage = lazy(() => import("@/pages/admin/payments"));
const AdminMarketplacePage = lazy(() => import("@/pages/admin/marketplace"));
const AdminCmsPage = lazy(() => import("@/pages/admin/cms"));
const AdminSeoPage = lazy(() => import("@/pages/admin/seo"));
const AdminUsersPage = lazy(() => import("@/pages/admin/users"));
const AdminSupportPage = lazy(() => import("@/pages/admin/support"));
const AdminAnalyticsPage = lazy(() => import("@/pages/admin/analytics"));
const AdminAuditLogsPage = lazy(() => import("@/pages/admin/audit-logs"));
const AdminSettingsPage = lazy(() => import("@/pages/admin/settings"));

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <OfflineBanner />
      <Suspense fallback={<RouteLoader />}>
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
      </Suspense>
      <CompareBar />
      <DemoPanel />
    </BrowserRouter>
  );
}

export default App;
