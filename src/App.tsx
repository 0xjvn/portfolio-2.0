import { useEffect } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import BlockchainPage from "./pages/BlockchainPage";
import SoftwarePage from "./pages/SoftwarePage";
import FdePage from "./pages/FdePage";

const siteUrl = "https://portfolio.jeevansid.tech";

const pageMetadata: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Jeevan Siddharth | Software engineer, forward deployed AI",
    description:
      "I build AI products for enterprise operations teams, and work on Ethereum clients and post-quantum security. Sole engineer on SupplyIQ at Vlinder.",
  },
  "/fde": {
    title: "Forward deployed engineering | Jeevan Siddharth",
    description:
      "Sole engineer on SupplyIQ at Vlinder: an LLM document product taken from proof of concept to a pilot with a global enterprise customer, adapted per customer through domain packs.",
  },
  "/blockchain": {
    title: "Protocol and post-quantum | Jeevan Siddharth",
    description:
      "Merged contributions to go-ethereum, Lodestar, lodestar-z, and e2store specifications, a post-quantum blockchain on mainnet, and post-quantum Ethereum research.",
  },
  "/software": {
    title: "Software engineering | Jeevan Siddharth",
    description:
      "Backend and distributed-systems work with TypeScript, NestJS, Temporal, authentication, and durable workflows.",
  },
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const metadata = pageMetadata[pathname] ?? pageMetadata["/"];
    const pageUrl = `${siteUrl}${pathname === "/" ? "/" : pathname}`;
    document.title = metadata.title;

    const setMeta = (selector: string, content: string) => {
      const element = document.head.querySelector<HTMLMetaElement>(selector);
      element?.setAttribute("content", content);
    };

    setMeta('meta[name="description"]', metadata.description);
    setMeta('meta[property="og:title"]', metadata.title);
    setMeta('meta[property="og:description"]', metadata.description);
    setMeta('meta[property="og:url"]', pageUrl);
    setMeta('meta[name="twitter:title"]', metadata.title);
    setMeta('meta[name="twitter:description"]', metadata.description);

    document.head
      .querySelector<HTMLLinkElement>('link[rel="canonical"]')
      ?.setAttribute("href", pageUrl);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageMetadata />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/blockchain" element={<BlockchainPage />} />
        <Route path="/software" element={<SoftwarePage />} />
        <Route path="/fde" element={<FdePage />} />
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}
