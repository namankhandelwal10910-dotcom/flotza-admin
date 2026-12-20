import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
const Login = lazy(() => import("./auth/Login"));
const Register = lazy(() => import("./auth/Register"));
import ProtectedRoute from "../lib/utils/ProtectedRoute";
const CustomerDashboard = lazy(() => import("./CustomerDashboard"));
const Wallet = lazy(() => import("./CustomerDashboard/CustomerPages/Wallet"));
const AdminDashboard = lazy(() => import("./AdminDashboard"));
const DriverDashboard = lazy(() => import("./DriverDashboard"));
const VendorDashboard = lazy(() => import("./VendorDashboard"));
const WalletTransactionHistory = lazy(() => import("./CustomerDashboard/CustomerPages/Wallethistory"));

const SalesDashboard = lazy(() => import("./SalesDashboard"));
const ProfilePage = lazy(() => import("./DriverDashboard/pages/ProfilePage"));
import DeliveryHistory from "./DriverDashboard/components/DeliveryHistory";
const CustomerDashboardHome = lazy(() => import("./CustomerDashboard/CustomerPages/Dashboard"));
const DriverDashboardHome = lazy(() => import("./DriverDashboard/components/Dashboard"));
const Outstanding = lazy(() => import("./DriverDashboard/components/Outstanding"));
const ChangePassword = lazy(() => import("./DriverDashboard/pages/ChangePassword"));
const DeliveryHistoryRoute = lazy(() => import("./DriverDashboard/components/DeliveryHistoryRoute"));
const OrderDetails = lazy(() => import("./AdminDashboard/AdminPages/OrderManager/OrderDetails"));
const OrderHistory = lazy(() => import("./CustomerDashboard/CustomerPages/OrderHistory"));
const PlaceOrder = lazy(() => import("./CustomerDashboard/CustomerPages/PlaceOrder"));
const Support = lazy(() => import("./CustomerDashboard/CustomerPages/Support"));
const TrackingStatus = lazy(() => import("./CustomerDashboard/CustomerPages/TrackingStatus"));
const PlaceManagement = lazy(() => import("./CustomerDashboard/CustomerPages/PlaceManagement"));
const UserProfile = lazy(() => import("./CustomerDashboard/CustomerPages/UserProfile"));
const ResetPassword = lazy(() => import("./AdminDashboard/AdminPages/HRPortal/reset-password"));

const Recovery = lazy(() => import('../workspace/Recovery'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<p role="status">Loading...</p>}>
          <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/customer-dashboard/*"
          element={
            <ProtectedRoute>
              <CustomerDashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<CustomerDashboardHome />} />
          <Route path="wallet" element={<Wallet />} />
          <Route path="order-history" element={<OrderHistory />} />
          <Route path="place-order" element={<PlaceOrder />} />
          <Route path="support" element={<Support />} />
          <Route path="tracking-status" element={<TrackingStatus />} />
          <Route path="place-manager" element={<PlaceManagement />} />
          <Route path="user-profile" element={<UserProfile isAdmin={true} />} />
        </Route>


        <Route
          path="/admin-dashboard/*"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route 
        path="/admin-dashboard/HRPortal/reset-password"
        element={<ProtectedRoute><ResetPassword/></ProtectedRoute>} 
         />
        <Route path="/order-details/*" element={<ProtectedRoute><OrderDetails /></ProtectedRoute>} />

        <Route
          path="/driver-dashboard/*"
          element={
            <ProtectedRoute>
              <DriverDashboard />
            </ProtectedRoute>
          }>

          <Route index element={<DriverDashboardHome />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="delivery-history" element={<DeliveryHistoryRoute />} />
          <Route path="outstanding" element={<Outstanding />} />
          <Route path="change-password" element={<ChangePassword />} />
        </Route>

        <Route
          path="/vendor-dashboard"
          element={
            <ProtectedRoute>
              <VendorDashboard />
            </ProtectedRoute>
          }/>

        <Route
          path="/wallet-history"
          element={
            <ProtectedRoute>
              <WalletTransactionHistory />
            </ProtectedRoute>
          }/>

        <Route
          path="/sales-dashboard"
          element={
            <ProtectedRoute>
              <SalesDashboard />
            </ProtectedRoute>
          }/>
        <Route path="/reset-password" element={<Recovery />} />
        <Route path="*" element={<Navigate to="/login" replace/>} />
      </Routes>
        </Suspense>
    </BrowserRouter>
  );
}

export default App;