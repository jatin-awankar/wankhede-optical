import Hero from './components/Hero/Hero';
import Categories from './components/Categories/Categories';
import FeaturedProducts from './components/FeaturedProducts/FeaturedProducts';
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs';
import EyeTestBanner from './components/EyeTestBanner/EyeTestBanner';
import ShopByShape from './components/ShopByShape/ShopByShape';
import Testimonials from './components/Testimonials/Testimonials';
import BlogPreview from './components/BlogPreview/BlogPreview';

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <WhyChooseUs />
      <EyeTestBanner />
      <ShopByShape />
      <Testimonials />
      <BlogPreview />
    </>
  );
}
