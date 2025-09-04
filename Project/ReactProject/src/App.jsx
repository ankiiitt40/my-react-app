
import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import Nav from "./components/Nav";
import HeritagePage from "./components/HeritagePage"; 



const App = () => {
  const [loading, setLoading] = useState(true);
  const imgRef = useRef(null);

  useEffect(() => {
    if (loading) {
      const tl = gsap.timeline();

      tl.fromTo(
        imgRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: "power3.out" }
      );

      tl.to(imgRef.current, {
        opacity: 0,
        duration: 0.8,
        delay: 2,
        onComplete: () => setLoading(false),
      });
    }
  }, [loading]);

  return (
    <div className="h-screen w-screen bg-[url('https://plus.unsplash.com/premium_photo-1700823214919-534b727a5bc1?w=1600&auto=format&fit=crop&q=80')] bg-cover bg-center bg-no-repeat bg-fixed relative">
      {loading ? <Loader imgRef={imgRef} /> : <Content />}
    </div>
  );
};

// Loader
const Loader = ({ imgRef }) => (
  <div className="absolute inset-0 flex justify-center items-center">
    <img
      ref={imgRef}
      src="cultural.jpg"
      alt="loader"
      className="max-w-[90vw] max-h-[90vh] object-contain"
    />
  </div>
);

// Content
const Content = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );
  }, []);

  const handleAnimationComplete = () => {
  console.log('All letters have animated!');
};


  return (
    <div className="min-h-screen relative text-[#EFE6DD]">
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('https://i.pinimg.com/736x/a1/ab/52/a1ab52b216443570a2c2481dca70bfa3.jpg')] bg-cover bg-center bg-no-repeat bg-fixed"></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10">
        
        <Nav />
       





        <HeritagePage />

         
         
      </div>
    </div>
  );
};

export default App;
