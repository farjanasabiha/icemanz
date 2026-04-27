import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import WhyChooseUs from "./Components/Home/WhyChooseUs";
import Services from "./Components/Home/Services";
import Products from "./Components/Home/Products";
import Hero from "./Components/Home/Hero";
import Counter from "./Components/Home/Counter";
import CTASection from "./Components/Home/CTA";
import TestimonialSlider from "./Components/Home/Testimonials";
export default function Home() {
  return (
    <>
      <Head>
        <title>Home - CodeManz</title>
        <meta name="description" content="Welcome to CodeManz" />
      </Head>

      <div className=" bg-white">

        <main className="">
          <Hero />

          <Counter/>
          <Products />

          <WhyChooseUs />
          <CTASection/>
          <Services />
          <TestimonialSlider />
        </main>
      </div>
    </>
  );
}
