import { Routes, Route } from "react-router-dom";
import { MainLayout } from "../components/layout/MainLayout";
import { ComingSoon } from "src/components/common/CommingSoon";
import HomePage from "../pages/HomePage";
import { ScrollToTop } from "src/components/utils/scrollToTop";
import BlogsList from "src/pages/BlogListPage";
import TermsAndConditions from "src/pages/TermsAndConditionsPage";
import About from "src/pages/AboutPage";
import BlogDetail from "src/pages/BlogDetailPage";
import { DownloadAppSection } from "src/components/ui/DownloadAppSection/DownloadAppSection";

export const AppRoutes = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Routes using the main layout */}
        <Route element={<MainLayout />}>

          {/* Main pages */}
          <Route path="/" element={<HomePage />} />
          <Route path="/our-store" element={<ComingSoon title="Our Store Page" />} />
          <Route path="/register-pandit" element={<ComingSoon title="Register as Pandit" />} />
          <Route path="/reach-us" element={<ComingSoon title="Reach Us Page" />} />
          <Route path="/plan-travel" element={<ComingSoon title="Plan Your Travel" />} />
          <Route path="/partner" element={<ComingSoon title="Partner With Us" />} />
          <Route path="/pooja-vidhi" element={<ComingSoon title="Pooja Vidhi" />} />
          <Route path="/book-puja" element={<ComingSoon title="Book Puja" />} />

          {/* Footer quick links */}
          <Route path="/live-darshan" element={<ComingSoon title="Live Darshan" />} />
          <Route path="/horoscope" element={<ComingSoon title="Horoscope" />} />
          <Route path="/panchang" element={<ComingSoon title="Panchang" />} />
          <Route path="/vr-darshan" element={<ComingSoon title="VR Darshan" />} />

          {/* About section */}
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<ComingSoon title="Features" />} />
          <Route path="/team" element={<ComingSoon title="Team" />} />
          <Route path="/blogs" element={<BlogsList />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/contact" element={<ComingSoon title="Contact" />} />

          {/* ✅ New Footer Routes */}
          <Route path="/complaints" element={<ComingSoon title="Complaints" />} />
          <Route path="/refund-policy" element={<ComingSoon title="Refund Policy" />} />
          <Route path="/help" element={<ComingSoon title="Help Center" />} />
          <Route path="/franchise" element={<ComingSoon title="Franchise Registration" />} />
          <Route path="/faq" element={<ComingSoon title="FAQ" />} />

          <Route path="/license" element={<ComingSoon title="License" />} />
          <Route path="/dmca" element={<ComingSoon title="DMCA Compliance" />} />
          <Route path="/fssai" element={<ComingSoon title="FSSAI License" />} />
          <Route path="/trade-license" element={<ComingSoon title="Trade License" />} />
          <Route path="/downloads" element={<DownloadAppSection />} />

          <Route path="/privacy-policy" element={<ComingSoon title="Privacy Policy" />} />
          <Route path="/terms-conditions" element={<TermsAndConditions />} />

        </Route>
      </Routes>
    </>

  );
};
