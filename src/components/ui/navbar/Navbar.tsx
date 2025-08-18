import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import BhagvaLogo from '../../../assets/BhagvaLogo.png';
import { SaffronButton } from 'src/components/common/Button';
import { useAppDispatch, useAppSelector } from "src/reduxStore/hooks/hooks";
import { openLogin, closeLogin } from "src/reduxStore/slices/authSlice";
import { Signup } from "src/components/auth/Signup"; // adjust path

const navItems = [
    { label: 'Our Store', path: '/our-store' },
    { label: 'Register as Pandit', path: '/register-pandit' },
    { label: 'Reach Us', path: '/reach-us' },
    { label: 'Plan your travel', path: '/plan-travel' },
    { label: 'Partner with us', path: '/partner' },
    { label: 'Pooja Vidhi', path: '/pooja-vidhi' },
];

export const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const navRef = useRef<HTMLDivElement>(null);

    const dispatch = useAppDispatch();
    const { isLoginOpen } = useAppSelector((state) => state.auth);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (navRef.current && !navRef.current.contains(event.target as Node)) {
                setMobileOpen(false);
            }
        };

        if (mobileOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        } else {
            document.removeEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [mobileOpen]);

    return (
        <>
            <nav
                ref={navRef}
                className={`fixed top-0 left-0 w-full bg-white shadow-md px-4 md:px-8 py-3 ${mobileOpen ? "z-50" : "z-40"
                    }`}
            >
                <div className="flex justify-between items-center">
                    <div className="flex-shrink-0">
                        <Link to="/" className="flex items-center" onClick={() => setMobileOpen(false)}>
                            <img src={BhagvaLogo} alt="Bhagva Logo" className="h-10 w-40 object-contain" />
                        </Link>
                    </div>

                    {/* Desktop menu */}
                    <div className="hidden md:block h-10 ">
                        <ul className="inline-flex items-center gap-[28px]  text-[12px] leading-[18px] text-black-text h-full">
                            {navItems.map((item) => (
                                <li key={item.label} className="flex items-center h-full hover:underline underline-offset-[15px] hover:text-primary" >
                                    <Link to={item.path} className="hover:text-[hsl(var(--primary))] decoration-[3px] decoration-[hsl(var(--primary))] transition-colors duration-200">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Desktop buttons */}
                    <div className="hidden sm:flex items-center h-full space-x-4">
                        <SaffronButton className="bg-primary text-white px-6 py-1 h-8 rounded-full font-medium transition-all duration-200">
                            Book Pooja
                        </SaffronButton>
                        <div
                            onClick={() => dispatch(openLogin())}
                            className="h-8 w-8 rounded-full bg-primary flex justify-center items-center cursor-pointer"
                        >
                            <User color="white" size={20} />
                        </div>
                    </div>

                    {/* Mobile menu toggle */}
                    <div className="md:hidden flex items-center top-0 z-50">
                        <button onClick={() => setMobileOpen(!mobileOpen)}>
                            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile menu */}
                {mobileOpen && (
                    <ul className="md:hidden mt-4 space-y-2 px-2  font-medium text-[12px] leading-[18px] text-black-text z-50">
                        <li>
                            <SaffronButton className="w-full flex items-center justify-center gap-2 rounded-xl py-3 bg-primary text-white text-sm  font-medium hover:opacity-90 transition">
                                Book Pooja
                            </SaffronButton>
                        </li>
                        {navItems.map((item) => (
                            <li key={item.label}>
                                <Link to={item.path} onClick={() => setMobileOpen(false)} className="block px-4 py-2 hover:text-[hsl(var(--primary))] hover:underline underline-offset-4 decoration-[hsl(var(--primary))] rounded transition-colors">
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </nav>

            {/* Signup Modal controlled by Redux */}
            {isLoginOpen && (
                <Signup open={isLoginOpen} onClose={() => dispatch(closeLogin())} />
            )}
        </>
    );
};
