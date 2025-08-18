import { Navbar } from '../ui/navbar/Navbar'
import { Footer } from '../ui/Footer/Footer';
import { Outlet } from 'react-router-dom';


export const MainLayout = () => {
    return (
        <>
            <Navbar />
            <main className="min-h-screen pt-10"><Outlet /></main>
            <Footer />
        </>
    );
};
