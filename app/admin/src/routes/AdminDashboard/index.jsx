import { lazy, Suspense } from "react";
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./AdminDashboardUtils/Sidebar";
import Header from "./AdminDashboardUtils/Header";
const Dashboard = lazy(() => import("./AdminPages/Dashboard"));
const DCManager = lazy(() => import("./AdminPages/DCManager"));

// Order Directory Pages
const IntracityPartloadSDD = lazy(() => import("./AdminPages/OrderDirectory/IntracityPartloadSDD"));
const IntracityPartloadNDD = lazy(() => import("./AdminPages/OrderDirectory/IntracityPartloadNDD"));
const IntracityFullload = lazy(() => import("./AdminPages/OrderDirectory/IntracityFullload"));
const IntracityRental = lazy(() => import("./AdminPages/OrderDirectory/IntracityRental"));
const IntercityPartload = lazy(() => import("./AdminPages/OrderDirectory/IntercityPartload"));
const IntercityFullload = lazy(() => import("./AdminPages/OrderDirectory/IntercityFullload"));
const IntercityBiddings = lazy(() => import("./AdminPages/OrderDirectory/IntercityBiddings"));

// Order Manager Pages
const OMIntracityPartloadSDD = lazy(() => import("./AdminPages/OrderManager/IntracityPartloadSDD"));
const OMIntracityPartloadNDD = lazy(() => import("./AdminPages/OrderManager/IntracityPartloadNDD"));
const OMIntracityFullload = lazy(() => import("./AdminPages/OrderManager/IntracityFullload"));
const OMIntercityPartload = lazy(() => import("./AdminPages/OrderManager/IntercityPartload"));
const OMIntercityFullload = lazy(() => import("./AdminPages/OrderManager/IntercityFullload"));
const OMIntercityBiddings = lazy(() => import("./AdminPages/OrderManager/IntercityBiddings"));

// Trip Manager Pages
const TMIntracityPartloadSDD = lazy(() => import("./AdminPages/TripManager/IntracityPartloadSDD"));
const TMIntracityPartloadNDD = lazy(() => import("./AdminPages/TripManager/IntracityPartloadNDD"));
const TMIntracityFullload = lazy(() => import("./AdminPages/TripManager/IntracityFullload"));
const TMIntracityRental = lazy(() => import("./AdminPages/TripManager/IntracityRental"));
const TMIntercityPartload = lazy(() => import("./AdminPages/TripManager/IntercityPartload"));
const TMIntercityFullload = lazy(() => import("./AdminPages/TripManager/IntercityFullload"));
const TMIntercityBiddings = lazy(() => import("./AdminPages/TripManager/IntercityBiddings"));

// Order Setting Pages
const PMIntracityPartloadSDD = lazy(() => import("./AdminPages/OrderSetting/IntracityPartloadSDD"));
const PMIntracityPartloadNDD = lazy(() => import("./AdminPages/OrderSetting/IntracityPartloadNDD"));
const PMIntracityFullload = lazy(() => import("./AdminPages/OrderSetting/IntracityFullload"));
const PMIntracityRental = lazy(() => import("./AdminPages/OrderSetting/IntracityRental"));
const PMIntercityPartload = lazy(() => import("./AdminPages/OrderSetting/IntercityPartload"));
const PMIntercityFullload = lazy(() => import("./AdminPages/OrderSetting/IntercityFullload"));
const PMIntercityBiddings = lazy(() => import("./AdminPages/OrderSetting/IntercityBiddings"));

// OMS Pages
const OMSIntracityPartloadSDD = lazy(() => import("./AdminPages/OMS/IntracityPartloadSDD"));

// User Directories Pages
const RetailCustomer = lazy(() => import("./AdminPages/UserDirectories/RetailCustomer"));
const Driver = lazy(() => import("./AdminPages/UserDirectories/Driver"));
const Vendor = lazy(() => import("./AdminPages/UserDirectories/Vendor"));
const Staff = lazy(() => import("./AdminPages/UserDirectories/Staff"));
const Careersource = lazy(() => import("./AdminPages/UserDirectories/Careersource"));

// HR Portal Pages
const StaffManagement = lazy(() => import("./AdminPages/HRPortal/StaffManagement"));
const AccessManager = lazy(() => import("./AdminPages/HRPortal/AccessManager"));
const ActivityTracking = lazy(() => import("./AdminPages/HRPortal/ActivityTracking"));
const TimeManagement = lazy(() => import("./AdminPages/HRPortal/TimeManagement"));
const AttendanceManagement = lazy(() => import("./AdminPages/HRPortal/AttendanceManagement"));
const LeaveManagement = lazy(() => import("./AdminPages/HRPortal/LeaveManagement"));
const RecruitmentsOnboarding = lazy(() => import("./AdminPages/HRPortal/RecruitmentsOnboarding"));
const PerformanceManagement = lazy(() => import("./AdminPages/HRPortal/PerformanceManagement"));
const Policies = lazy(() => import("./AdminPages/HRPortal/Policies"));
const Announcements = lazy(() => import("./AdminPages/HRPortal/Announcements"));
const Grievance = lazy(() => import("./AdminPages/HRPortal/Grievance"));
const HRAnalytics = lazy(() => import("./AdminPages/HRPortal/Analytics"));
const ChatManager = lazy(() => import("./AdminPages/HRPortal/ChatManager"));

// Finance Pages
const TaxCompliances = lazy(() => import("./AdminPages/Finance/TaxCompliances"));
const InvoiceBilling = lazy(() => import("./AdminPages/Finance/InvoiceBilling"));
const PaymentReceipts = lazy(() => import("./AdminPages/Finance/PaymentReceipts"));
const Ledgers = lazy(() => import("./AdminPages/Finance/Ledgers"));
const ProfitLoss = lazy(() => import("./AdminPages/Finance/ProfitLoss"));
const FinanceAnalytics = lazy(() => import("./AdminPages/Finance/Analytics"));
const SalaryPayroll = lazy(() => import("./AdminPages/Finance/SalaryPayroll"));
const ExpenseManager = lazy(() => import("./AdminPages/Finance/ExpenseManager"));
const CouponManagement = lazy(() => import("./AdminPages/Finance/CouponManagement"));
const WalletManagement = lazy(() => import("./AdminPages/Finance/WalletManagement"));
const SetODLimit = lazy(() => import("./AdminPages/Finance/SetODLimit"));
const ManualBalanceRequest = lazy(() => import("./AdminPages/Finance/ManualBlanceRequest"));

// Sales Pages
const LeadManagement = lazy(() => import("./AdminPages/Sales/LeadManagement"));
const CRM = lazy(() => import("./AdminPages/Sales/CRM"));
const QuotationManagement = lazy(() => import("./AdminPages/Sales/QuotationManagement"));
const TargetsPerformance = lazy(() => import("./AdminPages/Sales/TargetsPerformance"));
const CustomerOnboarding = lazy(() => import("./AdminPages/Sales/CustomerOnboarding"));
const SalesAnalytics = lazy(() => import("./AdminPages/Sales/Analytics"));

// CSD Pages
const TicketManagement = lazy(() => import("./AdminPages/CSD/TicketManagement"));
const FirstContact = lazy(() => import("./AdminPages/CSD/FirstContact"));
const EscalationManagement = lazy(() => import("./AdminPages/CSD/EscalationManagement"));
const ChatWithStaff = lazy(() => import("./AdminPages/CSD/ChatWithStaff"));
const IncompleteOrder = lazy(() => import("./AdminPages/CSD/IncompleteOrder"));
const ManageAddress = lazy(() => import("./AdminPages/CSD/ManageAddress"));
// Marketing Pages
const CampaignManager = lazy(() => import("./AdminPages/Marketing/CampaignManager"));
const ContentManagement = lazy(() => import("./AdminPages/Marketing/ContentManagement"));
const SocialMediaManager = lazy(() => import("./AdminPages/Marketing/SocialMediaManager"));
const EmailMarketing = lazy(() => import("./AdminPages/Marketing/EmailMarketing"));
const SEO = lazy(() => import("./AdminPages/Marketing/SEO"));
const MarketingAnalytics = lazy(() => import("./AdminPages/Marketing/Analytics"));
const PromotionsOffers = lazy(() => import("./AdminPages/Marketing/PromotionsOffers"));
const ReferralProgram = lazy(() => import("./AdminPages/Marketing/ReferralProgram"));
const LoyaltyReward = lazy(() => import("./AdminPages/Marketing/LoyaltyReward"));
const CustomerSegmentation = lazy(() => import("./AdminPages/Marketing/CustomerSegmentation"));
const LeadGeneration = lazy(() => import("./AdminPages/Marketing/LeadGeneration"));
const SurveysFeedback = lazy(() => import("./AdminPages/Marketing/SurveysFeedback"));
const LandingPageManager = lazy(() => import("./AdminPages/Marketing/LandingPageManager"));

// Manual Orders Pages
const MOIntracityPartloadSDD = lazy(() => import("./AdminPages/ManualOrders/IntracityPartloadSDD"));
const MOIntracityPartloadNDD = lazy(() => import("./AdminPages/ManualOrders/IntracityPartloadNDD"));
const MOIntracityFullload = lazy(() => import("./AdminPages/ManualOrders/IntracityFullload"));
const MOIntracityRental = lazy(() => import("./AdminPages/ManualOrders/IntracityRental"));
const MOIntercityPartload = lazy(() => import("./AdminPages/ManualOrders/IntercityPartload"));
const MOIntercityFullload = lazy(() => import("./AdminPages/ManualOrders/IntercityFullload"));
const MOIntercityBiddings = lazy(() => import("./AdminPages/ManualOrders/IntercityBiddings"));

// Zone Manager Pages
const PartloadHubZones = lazy(() => import("./AdminPages/ZoneManager/PartloadHubZones"));
const PartloadGroundZones = lazy(() => import("./AdminPages/ZoneManager/PartloadGroundZones"));
const TicketHandler = lazy(() => import("./AdminPages/CSD/TicketHandler"));
const CreateNewStaff = lazy(() => import("./AdminPages/HRPortal/StaffManagementComponent/CreateNewStaff"));
const EditStaff = lazy(() => import("./AdminPages/HRPortal/StaffManagementComponent/EditStaffPage"));
const ViewStaff = lazy(() => import("./AdminPages/HRPortal/StaffManagementComponent/ViewStaff"));

// Order Setting Page
const OSIntracityPartloadNDD = lazy(() => import("./AdminPages/OrderSetting/IntracityPartloadNDD"));
const OSIntracityPartloadSDD = lazy(() => import("./AdminPages/OrderSetting/IntracityPartloadSDD"));

const Records = lazy(() => import('../../workspace/Records'));
const Directory = lazy(() => import('../../workspace/Directory'));
const Dispatch = lazy(() => import('../../workspace/Dispatch'));
const Recovery = lazy(() => import('../../workspace/Recovery'));
const Settings = lazy(() => import('../../workspace/Settings'));

const AdminDashboard = () => {
  // Sidebar state retained if needed for UI
  const [sidebarOpen, setSidebarOpen] = React.useState(() => window.innerWidth > 800);

  return (
    <div className="relative">
      <Header />
      <div className="flex min-h-screen">
        <Sidebar setSidebarOpen={setSidebarOpen} sidebarOpen={sidebarOpen} />
        <div className={`flex-1 min-w-0 bg-slate-50 text-black mt-17 p-2 ${sidebarOpen ? "ms-60" : "ms-20"}`}>
          <Suspense fallback={<p role="status">Loading...</p>}>
          <Routes>
            <Route path="recovery" element={<Recovery admin/>}/>
            <Route path="settings" element={<Settings />} />
            <Route path="orders" element={<Dispatch />} />
            <Route path="fleet" element={<Directory list="drivers"/>} />
            <Route path="rates" element={<Records kind="rates"/>} />
            <Route path="sales/materials" element={<Records kind="materials"/>} />
            <Route path="sales/company" element={<Records kind="company"/>} />
            <Route path="sales/visits" element={<Records kind="visits"/>} />
            <Route path="finance/codes" element={<Records kind="coupons"/>} />
            <Route path="finance/gifts" element={<Records kind="gift"/>} />
            <Route path="finance/vehicles" element={<Records kind="vehicles"/>} />
            <Route path="operations/optimizer" element={<OMIntracityPartloadNDD/>} />
            <Route path="operations/map" element={<OMIntracityPartloadSDD/>} />
            <Route path="operations/details" element={<OMSIntracityPartloadSDD/>} />
            <Route path="operations/directory" element={<IntracityPartloadSDD/>} />
            <Route path="rates/intracity-partload-sdd" element={<Records kind="rates" preset={{Service:"intracity-partload-sdd"}}/>} />
            <Route path="rates/intracity-partload-ndd" element={<Records kind="rates" preset={{Service:"intracity-partload-ndd"}}/>} />
            <Route path="oms/intracity-partload-ndd" element={<Dispatch service="intracity-partload-ndd" mode="Operations"/>} />
            <Route path="order-setting/intracity-fullload" element={<Records kind="rates" preset={{Service:"intracity-fullload"}}/>} />
            <Route path="rates/intracity-fullload" element={<Records kind="rates" preset={{Service:"intracity-fullload"}}/>} />
            <Route path="oms/intracity-fullload" element={<Dispatch service="intracity-fullload" mode="Operations"/>} />
            <Route path="order-setting/intracity-rental" element={<Records kind="rates" preset={{Service:"intracity-rental"}}/>} />
            <Route path="rates/intracity-rental" element={<Records kind="rates" preset={{Service:"intracity-rental"}}/>} />
            <Route path="oms/intracity-rental" element={<Dispatch service="intracity-rental" mode="Operations"/>} />
            <Route path="order-setting/intercity-partload" element={<Records kind="rates" preset={{Service:"intercity-partload"}}/>} />
            <Route path="rates/intercity-partload" element={<Records kind="rates" preset={{Service:"intercity-partload"}}/>} />
            <Route path="oms/intercity-partload" element={<Dispatch service="intercity-partload" mode="Operations"/>} />
            <Route path="order-setting/intercity-fullload" element={<Records kind="rates" preset={{Service:"intercity-fullload"}}/>} />
            <Route path="rates/intercity-fullload" element={<Records kind="rates" preset={{Service:"intercity-fullload"}}/>} />
            <Route path="oms/intercity-fullload" element={<Dispatch service="intercity-fullload" mode="Operations"/>} />
            <Route path="order-setting/intercity-biddings" element={<Records kind="rates" preset={{Service:"intercity-biddings"}}/>} />
            <Route path="rates/intercity-biddings" element={<Records kind="rates" preset={{Service:"intercity-biddings"}}/>} />
            <Route path="oms/intercity-biddings" element={<Dispatch service="intercity-biddings" mode="Operations"/>} />
            {/* Dashboard */}
            <Route path="" element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="dc-manager" element={<DCManager />} />

            {/* Order Directory */}
            <Route path="order-directory/intracity-partload-sdd" element={<Dispatch service="intracity-partload-sdd" mode="Order directory"/>} />
            <Route path="order-directory/intracity-partload-ndd" element={<IntracityPartloadNDD />} />
            <Route path="order-directory/intracity-fullload" element={<IntracityFullload />} />
            <Route path="order-directory/intracity-rental" element={<IntracityRental />} />
            <Route path="order-directory/intercity-partload" element={<IntercityPartload />} />
            <Route path="order-directory/intercity-fullload" element={<IntercityFullload />} />
            <Route path="order-directory/intercity-biddings" element={<IntercityBiddings />} />

            {/* Order Setting */}
            <Route path="order-setting/intracity-partload-sdd" element={<OSIntracityPartloadSDD />} />
            <Route path="order-setting/intracity-partload-ndd" element={<OSIntracityPartloadNDD />} />

            {/* Order Manager */}
            <Route path="order-manager/intracity-partload-sdd" element={<Dispatch service="intracity-partload-sdd" mode="Order manager"/>} />
            <Route path="order-manager/intracity-partload-ndd" element={<Dispatch service="intracity-partload-ndd" mode="Order manager"/>} />
            <Route path="order-manager/intracity-fullload" element={<OMIntracityFullload />} />
            <Route path="order-manager/intracity-rental" element={<Dispatch service="intracity-rental" mode="Order manager"/>} />
            <Route path="order-manager/intercity-partload" element={<OMIntercityPartload />} />
            <Route path="order-manager/intercity-fullload" element={<OMIntercityFullload />} />
            <Route path="order-manager/intercity-biddings" element={<OMIntercityBiddings />} />

            {/* OMS */}
            <Route path="oms/intracity-partload-sdd" element={<Dispatch service="intracity-partload-sdd" mode="Operations"/>} />

            {/* Trip Manager */}
            <Route path="trip-manager/intracity-partload-sdd" element={<TMIntracityPartloadSDD />} />
            <Route path="trip-manager/intracity-partload-ndd" element={<TMIntracityPartloadNDD />} />
            <Route path="trip-manager/intracity-fullload" element={<TMIntracityFullload />} />
            <Route path="trip-manager/intracity-rental" element={<TMIntracityRental />} />
            <Route path="trip-manager/intercity-partload" element={<TMIntercityPartload />} />
            <Route path="trip-manager/intercity-fullload" element={<TMIntercityFullload />} />
            <Route path="trip-manager/intercity-biddings" element={<TMIntercityBiddings />} />

            {/* Price Manager */}
            <Route path="price-manager/intracity-partload-sdd" element={<PMIntracityPartloadSDD />} />
            <Route path="price-manager/intracity-partload-ndd" element={<PMIntracityPartloadNDD />} />
            <Route path="price-manager/intracity-fullload" element={<PMIntracityFullload />} />
            <Route path="price-manager/intracity-rental" element={<PMIntracityRental />} />
            <Route path="price-manager/intercity-partload" element={<PMIntercityPartload />} />
            <Route path="price-manager/intercity-fullload" element={<PMIntercityFullload />} />
            <Route path="price-manager/intercity-biddings" element={<PMIntercityBiddings />} />

            {/* User Directories */}
            <Route path="user-directories/retail-customer" element={<RetailCustomer />} />
            <Route path="user-directories/retail-customer/:userId" element={<RetailCustomer />} />
            <Route path="user-directories/driver" element={<Driver />} />
            <Route path="user-directories/vendor" element={<Vendor />} />
            <Route path="user-directories/staff" element={<Staff />} />
            <Route path="user-directories/careersource" element={<Careersource />} />

            {/* HR Portal */}
            <Route path="hr-portal/staff-management" element={<StaffManagement />} />
            <Route path="hr-portal/staff-management/create-new-staff" element={<CreateNewStaff />} />
            <Route path="hr-portal/staff-management/view-staff/:id" element={<ViewStaff />} />
            <Route path="hr-portal/staff-management/edit-staff/:id" element={<EditStaff />} />
            <Route path="hr-portal/access-manager" element={<AccessManager />} />
            <Route path="hr-portal/activity-tracking" element={<ActivityTracking />} />
            <Route path="hr-portal/time-Management" element={<TimeManagement />} />
            <Route path="hr-portal/attendance-management" element={<AttendanceManagement />} />
            <Route path="hr-portal/leave-management" element={<LeaveManagement />} />
            <Route path="hr-portal/recruitments-onboarding" element={<RecruitmentsOnboarding />} />
            <Route path="hr-portal/performance-management" element={<PerformanceManagement />} />
            <Route path="hr-portal/policies" element={<Policies />} />
            <Route path="hr-portal/announcements" element={<Announcements />} />
            <Route path="hr-portal/grievance" element={<Grievance />} />
            <Route path="hr-portal/analytics" element={<HRAnalytics />} />
            <Route path="hr-portal/chat-manager" element={<ChatManager />} />

            {/* Finance */}
            <Route path="finance/tax-compliances" element={<TaxCompliances />} />
            <Route path="finance/invoice-billing" element={<InvoiceBilling />} />
            <Route path="finance/payment-receipts" element={<PaymentReceipts />} />
            <Route path="finance/ledgers" element={<Ledgers />} />
            <Route path="finance/profit-loss" element={<ProfitLoss />} />
            <Route path="finance/analytics" element={<FinanceAnalytics />} />
            <Route path="finance/salary-payroll" element={<SalaryPayroll />} />
            <Route path="finance/expense-manager" element={<ExpenseManager />} />
            <Route path="finance/coupon-management" element={<CouponManagement />} />
            <Route path="finance/wallet-management" element={<WalletManagement />} />
            <Route path="finance/set-od-limit" element={<SetODLimit />} />
            <Route path="finance/manual-balance-request" element={<ManualBalanceRequest />} />

            {/* Sales */}
            <Route path="sales/lead-management" element={<LeadManagement />} />
            <Route path="sales/crm" element={<CRM />} />
            <Route path="sales/quotation-management" element={<QuotationManagement />} />
            <Route path="sales/targets-performance" element={<TargetsPerformance />} />
            <Route path="sales/customer-onboarding" element={<CustomerOnboarding />} />
            <Route path="sales/analytics" element={<SalesAnalytics />} />

            {/* CSD */}
            <Route path="csd/ticket-management" element={<TicketManagement />} />
            <Route path="csd/first-contact" element={<FirstContact />} />
            <Route path="csd/escalation-management" element={<EscalationManagement />} />
            <Route path="csd/chat-with-staff" element={<ChatWithStaff />} />
            <Route path="csd/incomplete-order" element={<IncompleteOrder />} />
            <Route path="csd/manage-address" element={<ManageAddress />} />
            <Route path="csd/ticket-handler" element={<TicketHandler />} />

            {/* Marketing */}
            <Route path="marketing/campaign-manager" element={<CampaignManager />} />
            <Route path="marketing/content-management" element={<ContentManagement />} />
            <Route path="marketing/social-media" element={<SocialMediaManager />} />
            <Route path="marketing/email-marketing" element={<EmailMarketing />} />
            <Route path="marketing/seo" element={<SEO />} />
            <Route path="marketing/analytics" element={<MarketingAnalytics />} />
            <Route path="marketing/promotions-offers" element={<PromotionsOffers />} />
            <Route path="marketing/referral-program" element={<ReferralProgram />} />
            <Route path="marketing/loyalty-reward" element={<LoyaltyReward />} />
            <Route path="marketing/customer-segmentation" element={<CustomerSegmentation />} />
            <Route path="marketing/lead-generation" element={<LeadGeneration />} />
            <Route path="marketing/surveys-feedback" element={<SurveysFeedback />} />
            <Route path="marketing/landing-page" element={<LandingPageManager />} />

            {/* Manual Orders */}
            <Route path="manual-orders/intracity-partload-sdd" element={<MOIntracityPartloadSDD />} />
            <Route path="manual-orders/intracity-partload-ndd" element={<MOIntracityPartloadNDD />} />
            <Route path="manual-orders/intracity-fullload" element={<MOIntracityFullload />} />
            <Route path="manual-orders/intracity-rental" element={<MOIntracityRental />} />
            <Route path="manual-orders/intercity-partload" element={<MOIntercityPartload />} />
            <Route path="manual-orders/intercity-fullload" element={<MOIntercityFullload />} />
            <Route path="manual-orders/intercity-biddings" element={<MOIntercityBiddings />} />

            {/* Zone Manager */}
            <Route path="zone-manager/partload-hub-zones" element={<PartloadHubZones />} />
            <Route path="zone-manager/partload-ground-zones" element={<PartloadGroundZones />} />

            <Route path="*" element={<Navigate to="/admin-dashboard" replace/>} />
          </Routes>
        </Suspense>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;