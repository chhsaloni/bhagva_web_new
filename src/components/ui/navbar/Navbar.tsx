import navItems from '../../../data/Navbar.json';
import BhagvaLogo from '../../../assets/BhagvaLogo.png';
import { useState } from 'react';
import { User } from 'lucide-react';

export const Navbar = () => {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-md max-w-full max-h-16 relative">
            {/* Logo */}
            <div className="flex items-center shadow-md rounded-md gap-2">
                <img src={BhagvaLogo} alt="Bhagva Logo" className="h-10 w-40 object-contain" />
            </div>

            {/* Navigation Items */}
            <ul className="flex gap-6">
                {navItems.map((item, index) => (
                    <li key={item.path} className="relative group" onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(null)} >
                        <a href={item.path} className="text-primary hover:text-secondary">
                            {item.label}
                        </a>
                        {item.children && hoveredIndex === index && (
                            <ul className="absolute top-full left-0 mt-2 bg-white border rounded shadow-md min-w-[180px] z-50">
                                {item.children.map((child) => (
                                    <li key={child.path}>
                                        <a href={child.path} className="block px-4 py-2 text-gray-700 hover:bg-primary/10" >
                                            {child.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </li>
                ))}
            </ul>
            <div className="flex items-center justify-center gap-3">
                <div className="flex rounded-3xl w-32 h-8 justify-center items-center text-center shrink-0 bg-primary text-white">
                    Book Pooja
                </div>
                <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary">
                    <User color="white" size={24} />
                </div>
            </div>

        </nav>
    );
};
