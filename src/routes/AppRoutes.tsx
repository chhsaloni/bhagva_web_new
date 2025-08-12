import { Routes, Route } from "react-router-dom";
import { MainLayout } from "../components/layout/MainLayout";
import { ComingSoon } from "src/components/common/CommingSoon";
import HomePage from "../pages/HomePage";
import { Signup } from "src/components/auth/Signup";

export const AppRoutes = () => {
    return (
        <Routes>
            {/* Routes using the main layout */}
            <Route element={<MainLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/our-store" element={<ComingSoon title="Our Store Page" />} />
                <Route path="/register-pandit" element={<ComingSoon title="Register as Pandit" />} />
                <Route path="/reach-us" element={<ComingSoon title="Reach Us Page" />} />
                <Route path="/plan-travel" element={<ComingSoon title="Plan Your Travel" />} />
                <Route path="/partner" element={<ComingSoon title="Partner With Us" />} />
                <Route path="/pooja-vidhi" element={<ComingSoon title="Pooja Vidhi" />} />
            </Route>

            {/* Signup route without layout (popup style) */}
            <Route path="/sign-up" element={<Signup />} />
        </Routes>
    );
};
