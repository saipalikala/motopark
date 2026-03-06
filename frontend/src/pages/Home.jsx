import PremiumCarousel from "@/components/PremiumCarousel";
import NewArrivals from "@/components/NewArrivals";
import HighestSelling from "@/components/HighestSelling";
import VideoShowcase from "@/components/VideoShowcase/VideoShowcase";
import ShopByCategory from "@/components/ShopByCategory";
import BrandCollab from "@/components/BrandCollab";
import "./Home.css";

const Home = () => {
  return (
    <main className="home-page">
      <PremiumCarousel />
      <NewArrivals />
      <HighestSelling />
      <VideoShowcase />
      <ShopByCategory />
      <BrandCollab />
    </main>
  );
};

export default Home;