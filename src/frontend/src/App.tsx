import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Cursor from "./components/Cursor";
import FeaturedProjects from "./components/FeaturedProjects";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Process from "./components/Process";
import Services from "./components/Services";

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1 } },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Cursor />
      <Nav />
      <main id="main-content">
        <Hero />
        <FeaturedProjects />
        <Process />
        <Services />
      </main>
      <Footer />
    </QueryClientProvider>
  );
}
