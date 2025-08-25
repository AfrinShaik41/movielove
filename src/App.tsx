import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Movies from "./pages/Movies";
import TVShows from "./pages/tvshows";
import Navbar from "./components/Navbar";
import SearchResults from "./pages/SearchResults";
import MyList from "./pages/MyList";
import Trending from "./pages/Trending";  // ✅ import
import { MyListProvider } from "./context/MyListContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <MyListProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/tvshows" element={<TVShows />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/mylist" element={<MyList />} />
            <Route path="/trending" element={<Trending />} /> {/* ✅ new route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </MyListProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
