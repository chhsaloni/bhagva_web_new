
// import { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Menu, X, User } from 'lucide-react';
// import BhagvaLogo from '../../../assets/BhagvaLogo.png';
// import { SaffronButton } from 'src/components/common/Button';

// const navItems = [
//     { label: 'Our Store', path: '/#' },
//     { label: 'Register as Pandit', path: '/#' },
//     { label: 'Reach Us', path: '/reach-us' },
//     { label: 'Plan your travel', path: '/#' },
//     { label: 'Partner with us', path: '/#' },
//     { label: 'Pooja Vidhi', path: '/#' },
// ];

// export const Navbar = () => {
//     const [mobileOpen, setMobileOpen] = useState(false);

//     return (
//         <nav className="bg-white shadow-md px-4 md:px-8 py-3 sticky top-0 z-50">
//             <div className="flex justify-between items-center">
//                 <div className="flex-shrink-0">
//                     <Link to="/" className="flex items-center">
//                         <img src={BhagvaLogo} alt="Bhagva Logo" className="h-10 w-40 object-contain" />
//                     </Link>
//                 </div>
//                 <div className="hidden md:block h-10">
//                     <ul className="inline-flex items-center gap-[28px] font-poppins font-medium text-[13px] leading-[18px] text-black-text h-full">
//                         {navItems.map((item) => (
//                             <li key={item.label} className="flex items-center h-full hover:underline underline-offset-[15px]">
//                                 <Link
//                                     to={item.path}
//                                     className="hover:text-[hsl(var(--primary))] decoration-[3px] decoration-[hsl(var(--primary))] transition-colors duration-200"
//                                 >
//                                     {item.label}
//                                 </Link>
//                             </li>
//                         ))}
//                     </ul>
//                 </div>
//                 <div className="hidden sm:flex items-center h-full space-x-4">
//                     <SaffronButton className="bg-primary text-white px-6 py-1 h-8 rounded-full font-medium transition-all duration-200">
//                         Book Pooja
//                     </SaffronButton>
//                     <div className="h-8 w-8 rounded-full bg-primary flex justify-center items-center cursor-pointer">
//                         <User color="white" size={20} />
//                     </div>
//                 </div>
//                 <div className="md:hidden flex items-center">
//                     <button onClick={() => setMobileOpen(!mobileOpen)}>
//                         {mobileOpen ? <X size={24} /> : <Menu size={24} />}
//                     </button>
//                 </div>
//             </div>

//             {mobileOpen && (
//                 <ul className="md:hidden mt-4 space-y-2 px-2 font-poppins font-medium text-[12px] leading-[18px] text-black-text">
//                     {navItems.map((item) => (
//                         <li key={item.label}>
//                             <Link
//                                 to={item.path}
//                                 className="block px-4 py-2 hover:text-[hsl(var(--primary))] hover:underline underline-offset-4 decoration-[hsl(var(--primary))] rounded transition-colors"
//                             >
//                                 {item.label}
//                             </Link>
//                         </li>
//                     ))}

//                     <li>
//                         <SaffronButton className="w-full flex items-center justify-center gap-2 rounded-3xl py-3 bg-primary text-white text-sm font-poppins font-medium hover:opacity-90 transition">
//                             Book Pooja
//                         </SaffronButton>
//                     </li>
//                     <li>
//                         <div className="h-10 w-10 rounded-full bg-primary flex justify-center items-center mx-auto cursor-pointer">
//                             <User color="white" size={20} />
//                         </div>
//                     </li>
//                 </ul>
//               )}
            

//           <div className="flex flex-col gap-2 mt-4">
//             <div className="rounded-3xl w-full h-10 flex justify-center items-center bg-primary text-white text-sm">
//               Book Pooja
//             </div>
//             <div className="h-10 w-10 rounded-full bg-primary flex justify-center items-center mx-auto">
//               <User color="white" size={20} />
//             </div>
//           </div>
//     </nav>
//   );
// };



import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import BhagvaLogo from '../../../assets/BhagvaLogo.png';
import { SaffronButton } from 'src/components/common/Button';

const navItems = [
    { label: 'Our Store', path: '/#' },
    { label: 'Register as Pandit', path: '/#' },
    { label: 'Reach Us', path: '/reach-us' },
    { label: 'Plan your travel', path: '/#' },
    { label: 'Partner with us', path: '/#' },
    { label: 'Pooja Vidhi', path: '/#' },
];

export const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <nav className="bg-white shadow-md px-4 md:px-8 py-3 sticky top-0 z-50">
            <div className="flex justify-between items-center">
                <div className="flex-shrink-0">
                    <Link to="/" className="flex items-center">
                        <img src={BhagvaLogo} alt="Bhagva Logo" className="h-10 w-40 object-contain" />
                    </Link>
                </div>
                <div className="hidden md:block h-10">
                    <ul className="inline-flex items-center gap-[28px] font-poppins font-medium text-[13px] leading-[18px] text-black-text h-full">
                        {navItems.map((item) => (
                            <li key={item.label} className="flex items-center h-full hover:underline underline-offset-[15px]">
                                <Link
                                    to={item.path}
                                    className="hover:text-[hsl(var(--primary))] decoration-[3px] decoration-[hsl(var(--primary))] transition-colors duration-200"
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="hidden sm:flex items-center h-full space-x-4">
                    <SaffronButton className="bg-primary text-white px-6 py-1 h-8 rounded-full font-medium transition-all duration-200">
                        Book Pooja
                    </SaffronButton>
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
                <ul className="md:hidden mt-4 space-y-2 px-2 font-poppins font-medium text-[12px] leading-[18px] text-black-text">
                    {navItems.map((item) => (
                        <li key={item.label}>
                            <Link
                                to={item.path}
                                className="block px-4 py-2 hover:text-[hsl(var(--primary))] hover:underline underline-offset-4 decoration-[hsl(var(--primary))] rounded transition-colors"
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}

                    <li>
                        <SaffronButton className="w-full flex items-center justify-center gap-2 rounded-3xl py-3 bg-primary text-white text-sm font-poppins font-medium hover:opacity-90 transition">
                            Book Pooja
                        </SaffronButton>
                    </li>
                    <li>
                        <div className="h-10 w-10 rounded-full bg-primary flex justify-center items-center mx-auto cursor-pointer">
                            <User color="white" size={20} />
                        </div>
                    </li>
                </ul>
            )}
        </nav>
    );
};