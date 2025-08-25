import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MovieGrid from "@/components/MovieGrid";
import WatchlistPage from "@/components/WatchlistPage";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import { AppProvider } from "@/context/AppContext";
import { Toaster } from "@/components/ui/sonner";
import Trending from "@/pages/Trending"; // ✅ import Trending

const Index = () => {
  return (
    <AppProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <MovieGrid />

          {/* ✅ Trending section added */}
          <section id="trending" className="mt-12">
            <Trending />
          </section>

          <div id="watchlist">
            <WatchlistPage />
          </div>
          <Features />
        </main>
        <Footer />
        <Toaster />
      </div>
    </AppProvider>
  );
};

export default Index;
