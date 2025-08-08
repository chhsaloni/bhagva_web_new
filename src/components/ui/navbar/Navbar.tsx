import { useState } from 'react';
import { Menu, X, User, ChevronDown } from 'lucide-react';
import BhagvaLogo from '../../../assets/BhagvaLogo.png';
const navItems = [
    {
        label: 'Our Store',
        path: '/store',
    },
    {
        label: 'Register as Pandit',
        path: '/register',
    },
    {
        label: 'Reach Us',
        path: '/reach-us',
        children: [
            { label: 'Contact', path: '/reach-us/contact' },
            { label: 'Support', path: '/reach-us/support' },
        ],
    },
    {
        label: 'Plan your travel',
        path: '/plan-your-travel',
    },
    {
        label: 'Partner with us',
        path: '/partners',
    },
    {
        label: 'Pooja Vidhi',
        path: '/pooja-vidhi',
    },
];

export const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <nav className="bg-white shadow-md px-4 md:px-8 py-3 sticky top-0 z-50">
            <div className="flex justify-between items-center">
                <a href="/" className="flex items-center">
                    <img src={BhagvaLogo} alt="Bhagva Logo" className="h-10 w-40 object-contain" />
                </a>
                <ul className="hidden md:flex gap-6 items-center">
                    {navItems.map((item, index) => (
                        <li key={item.path} className="relative group" onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(null)} >
                            <a href={item.path} className="text-primary hover:text-secondary flex items-center gap-1">
                                {item.label}
                                {item.children && <ChevronDown size={14} />}
                            </a>
                            {item.children && hoveredIndex === index && (
                                <ul className="absolute top-full left-0 mt-2 bg-white border rounded shadow-md min-w-[180px] z-50">
                                    {item.children.map((child) => (
                                        <li key={child.path}>
                                            <a href={child.path} className="block px-4 py-2 text-gray-700 hover:bg-primary/10">
                                                {child.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                </ul>
                <div className="hidden md:flex items-center gap-3">
                    <div className="rounded-3xl w-32 h-8 flex justify-center items-center bg-primary text-white text-sm cursor-pointer">
                        Book Pooja
                    </div>
                    <div className="h-8 w-8 rounded-full bg-primary flex justify-center items-center cursor-pointer">
                        <User color="white" size={20} />
                    </div>
                </div>
                <div className="md:hidden flex items-center">
                    <button onClick={() => setMobileOpen(!mobileOpen)}>
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>
            {mobileOpen && (
                <ul className="md:hidden mt-4 space-y-2 px-2">
                    {navItems.map((item) => (
                        <li key={item.path}>
                            <a href={item.path} className="block px-4 py-2 text-primary hover:bg-primary/10 rounded">
                                {item.label}
                            </a>
                            {item.children && (
                                <ul className="pl-4 space-y-1">
                                    {item.children.map((child) => (
                                        <li key={child.path}>
                                            <a href={child.path} className="block px-4 py-1 text-gray-700 hover:bg-primary/10 rounded">
                                                {child.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}

                    <div className="flex flex-col gap-2 mt-4">
                        <div className="rounded-3xl w-full h-10 flex justify-center items-center bg-primary text-white text-sm">
                            Book Pooja
                        </div>
                        <div className="h-10 w-10 rounded-full bg-primary flex justify-center items-center mx-auto">
                            <User color="white" size={20} />
                        </div>
                    </div>
                </ul>
            )}
        </nav>
    );
};
