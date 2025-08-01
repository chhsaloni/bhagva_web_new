import Header from "./components/Header";
// import Footer from "../components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header />
      
      {/* Main content area */}
      <div className="min-h-[calc(100vh-120px-574px)] flex items-center justify-center py-12">
        <div className="text-center max-w-4xl mx-auto px-6">
        </div>
      </div>
      
      {/* Footer */}
      {/* <Footer /> */}
    </div>
  );
};

export default Index;