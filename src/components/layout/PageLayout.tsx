import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/FloatingActions";

interface PageLayoutProps {
  children: React.ReactNode;
}

export const PageLayout = ({ children }: PageLayoutProps) => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-[120px] md:pt-[140px]">
        {children}
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
};

export default PageLayout;
