import { Navigate, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Otp from "./pages/Otp";
import MainLayout from "./Layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import Venues from "./pages/Venues";  
import AddVenue from "./pages/AddVenue";
import Bookings from "./pages/Bookings";
import AddNewBooking from "./pages/AddNewBooking";
import EditBooking from "./pages/EditBooking";
import Categories from "./pages/Categories";
import Attendees from "./pages/Attendees";
import AddNewAttendee from "./pages/AddNewAttendees";
import EditAttendee from "./pages/EditAttendees";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import BanquetManagement from "./pages/BanquetManagement";
import UserManagement from "./pages/UserManagement";
import BookingOverSight from "./pages/BookingOverSight";
import ContentManagement from "./pages/ContentManagement";
import BannerManagement from "./pages/content/BannerManagement";
import CategoryManagement from "./pages/content/CategoryManagement";
import OffersPromotions from "./pages/content/OffersPromotions";
import LogoIconManager from "./pages/content/LogoIconManager";
import AppColorTheme from "./pages/content/AppColorTheme";
import BanquetProfile from "./pages/BanquetProfile";
import VenderProfile from "./pages/VenderDetails";

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<Login />} />
      <Route path="/otp" element={<Otp />} />

      {/* Protected Layout */}
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/venues" element={<Venues />} />   
         <Route path="/venues/add" element={<AddVenue />} /> 
         <Route path="/venues/edit/:id" element={<AddVenue />} />
         <Route path="/bookings" element={<Bookings />} />
         <Route path="/bookings/add" element={<AddNewBooking />} />
       <Route path="/bookings/edit/:id" element={<EditBooking />} />
         <Route path="/categories" element={<Categories />} />
          <Route path="/attendees" element={<Attendees />} />
          <Route path="/attendees/add" element={<AddNewAttendee />} />
          <Route path="/attendees/edit/:id" element={<EditAttendee />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />

              {/* Super Admin Sidebar Options */}
          <Route path="/banquet-management" element={<BanquetManagement />} />
          <Route path="/users" element={<UserManagement />} />
          <Route path="/booking-oversight" element={<BookingOverSight />} />
          <Route path="/content-management" element={<ContentManagement />}>
              <Route index element={<Navigate to="banner" replace />} />
              <Route path="banner" element={<BannerManagement />} />
              {/* Explicit child route to match /content-management/banner/add so react-router has a matching route */}
              <Route path="banner/add" element={<BannerManagement />} />
              <Route path="categories" element={<CategoryManagement />} />
              <Route path="offers" element={<OffersPromotions />} />
              <Route path="logo-icon" element={<LogoIconManager />} />
              <Route path="app-theme" element={<AppColorTheme />} />
             
<Route path="banquet/:id" element={<BanquetProfile />} />
<Route path="vender/:id" element={<VenderProfile />} />
            </Route>

      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
     
    </Routes>
  );
}
