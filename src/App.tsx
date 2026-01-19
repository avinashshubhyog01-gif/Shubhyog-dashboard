import { Navigate, Routes, Route } from "react-router-dom";

/* -------- PUBLIC PAGES -------- */
import Login from "./pages/Login";
import Otp from "./pages/Otp";

/* -------- LAYOUT -------- */
import MainLayout from "./Layouts/MainLayout";

/* -------- DASHBOARD -------- */
import Dashboard from "./pages/Dashboard";

/* -------- VENUES -------- */
import Venues from "./pages/Venues";
import AddVenue from "./pages/AddVenue";

/* -------- BOOKINGS -------- */
import Bookings from "./pages/Bookings";
import AddNewBooking from "./pages/AddNewBooking";

/* -------- CATEGORIES -------- */
import Categories from "./pages/Categories";

/* -------- ATTENDEES -------- */
import Attendees from "./pages/Attendees";
import AddNewAttendee from "./pages/AddNewAttendees";
import EditAttendee from "./pages/EditAttendees";

/* -------- PROFILE & SETTINGS -------- */
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

/* -------- SUPER ADMIN -------- */
import BanquetManagement from "./pages/BanquetManagement";
import BanquetProfile from "./pages/BanquetProfile";
import UserManagement from "./pages/UserManagement";
import VendorDetails from "./pages/VenderDetails";
import BookingOverSight from "./pages/BookingOverSight";
import Notification from "./pages/Notification";

/* -------- CONTENT MANAGEMENT -------- */
import ContentManagement from "./pages/ContentManagement";
import BannerManagement from "./pages/content/BannerManagement";
import CategoryManagement from "./pages/content/CategoryManagement";
import OffersPromotions from "./pages/content/OffersPromotions";
import LogoIconManager from "./pages/content/LogoIconManager";
import AppColorTheme from "./pages/content/AppColorTheme";

/* -------- AUTH -------- */
// import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <Routes>
      {/* ================= PUBLIC ROUTES ================= */}
      <Route path="/login" element={<Login />} />
      <Route path="/otp" element={<Otp />} />

      {/* ================= PROTECTED ROUTES ================= */}
      <Route element={<MainLayout />}>
        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            // <ProtectedRoute>
              <Dashboard />
            // </ProtectedRoute>
          }
        />

        {/* Venues */}
        <Route path="/venues" element={<Venues />} />
        <Route path="/venues/add" element={<AddVenue />} />
        <Route path="/venues/edit/:id" element={<AddVenue />} />

        {/* Bookings */}
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/bookings/add" element={<AddNewBooking />} />
        <Route path="/bookings/edit/:id" element={<AddNewBooking />} />

        {/* Categories */}
        <Route path="/categories" element={<Categories />} />

        {/* Attendees */}
        <Route path="/attendees" element={<Attendees />} />
        <Route path="/attendees/add" element={<AddNewAttendee />} />
        <Route path="/attendees/edit/:id" element={<EditAttendee />} />

        {/* Profile & Settings */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />

        {/* Super Admin */}
        <Route path="/banquet-management" element={<BanquetManagement />} />
        <Route path="/users" element={<UserManagement />} />
        <Route path="/booking-oversight" element={<BookingOverSight />} />
        <Route path="/notification" element={<Notification />} />

        {/* ✅ VENDOR DETAILS (FLAT ROUTE — FIXED) */}
        <Route path="/vendor/:id" element={<VendorDetails />} />

        {/* ================= CONTENT MANAGEMENT ================= */}
        <Route path="/content-management" element={<ContentManagement />}>
          <Route index element={<Navigate to="banner" replace />} />

          <Route path="banner" element={<BannerManagement />} />
          <Route path="banner/add" element={<BannerManagement />} />

          <Route path="categories" element={<CategoryManagement />} />
          <Route path="offers" element={<OffersPromotions />} />
          <Route path="logo-icon" element={<LogoIconManager />} />
          <Route path="app-theme" element={<AppColorTheme />} />

          {/* Banquet Profile */}
          <Route path="banquet/:id" element={<BanquetProfile />} />
        </Route>
      </Route>

      {/* ================= DEFAULT ================= */}
      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
