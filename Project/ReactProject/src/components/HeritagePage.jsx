// import React, { useEffect, useRef, useState } from "react";
// import { gsap } from "gsap";
// import { MessageCircle } from "lucide-react"; // Chat icon
// import SplitText from "./SplitText";


// const HeritagePage = () => {
//   const containerRef = useRef(null);
//   const [chatOpen, setChatOpen] = useState(false);
//   const [mode, setMode] = useState("image"); // ✅ default: image

//   useEffect(() => {
//     gsap.fromTo(
//       containerRef.current.children,
//       { opacity: 0, y: 40 },
//       {
//         opacity: 1,
//         y: 0,
//         stagger: 0.2,
//         duration: 1.2,
//         ease: "power3.out",
        
//       }
      
//     );
//   }, []);

//   const handleAnimationComplete = () => {
//   console.log("SplitText animation completed!");
// };


//   return (
//     <div ref={containerRef} className="p-6 max-w-5xl mx-auto relative mt-16">
    
//   <div className="flex justify-center m-4 text-[#8B5E34]">
//   <SplitText
//     text="Sun Konark Temple"
//     className="text-2xl font-semibold text-center"
//     delay={100}
//     duration={0.6}
//     ease="power3.out"
//     splitType="chars"
//     from={{ opacity: 0, y: 40 }}
//     to={{ opacity: 1, y: 0 }}
//     threshold={0.1}
//     rootMargin="-100px"
//     textAlign="center"
//     onLetterAnimationComplete={handleAnimationComplete}
//   />
// </div>

//       <div className="w-full h-[500px] mb-6 flex items-center justify-center">
//         {mode === "image" && (
//           <img 
//             src="https://i.pinimg.com/1200x/31/26/74/312674bb5e1822d6c855649823223a54.jpg" // 👈 apna temple image (public folder me rakho)
//             alt="Konark Temple"
//             className="w-full h-[500px] object-contain rounded-lg shadow-md"
//           />
//         )}

//         {mode === "3d" && (
//           <iframe
//             title="Konark Sun Temple 3D"
//             src="https://sketchfab.com/models/6cc905be2ae34e8091eb1eaa84a17738/embed"
//             frameBorder="0"
//             allowFullScreen
//             className="w-full h-[500px] rounded-lg shadow-md"
//           />
//         )}

//         {mode === "vr" && (
//           <iframe
//             title="Konark Sun Temple VR Tour"
//             src="https://www.youtube.com/embed/dnbKG-BLWvo?autoplay=1&mute=1&modestbranding=1&rel=0&showinfo=0"
//             frameBorder="0"
//             allow="autoplay; fullscreen; encrypted-media; gyroscope; picture-in-picture; web-share"
//             allowFullScreen
//             className="w-full h-[400px] rounded-lg shadow-md"
//           />
//         )}
//       </div>

//       {/* Buttons */}
//       <div className="flex justify-center gap-4 mb-6">
//         <button
//           onClick={() => setMode("vr")}
//           className={`px-4 py-2 rounded-lg shadow transition ${
//             mode === "vr"
//               ? "bg-blue-700 text-white"
//               : "bg-blue-600 text-white hover:bg-blue-700"
//           }`}
//         >
//           View in VR
//         </button>
//         <button
//           onClick={() => setMode("3d")}
//           className={`px-4 py-2 rounded-lg shadow transition ${
//             mode === "3d"
//               ? "bg-green-700 text-white"
//               : "bg-green-600 text-white hover:bg-green-700"
//           }`}
//         >
//           View in 3D
//         </button>
//         <button
//           onClick={() => setMode("image")}
//           className={`px-4 py-2 rounded-lg shadow transition ${
//             mode === "image"
//               ? "bg-gray-700 text-white"
//               : "bg-gray-600 text-white hover:bg-gray-700"
//           }`}
//         >
//           Back to Image
//         </button>
//       </div>

//       {/* Audio */}
//  <div className="mb-6 flex justify-center">
//   <div className="w-full max-w-xl bg-gradient-to-r from-[#3E2C20] to-[#8B5E34] p-1 rounded-xl shadow-lg">
//     <div className="bg-[#EFE6DD] rounded-lg p-4 flex items-center gap-4">
//       <img
//         src="/logo.png" 
//         alt="heritage"
//         className="w-16 h-12 rounded-full border-2 border-[#8B5E34] shadow-md"
//       />
//       <audio controls className="w-full ">
//         <source src="/heritage-audio.mp3" type="audio/mpeg" />
//         Your browser does not support audio.
//       </audio>
//     </div>
//   </div>
// </div>


//       {/* Bullet Points */}
//      <div className="bg-[#F5E6CC] p-6 rounded-2xl mb-6 shadow-lg border border-[#C2A878]">
//   <h2 className="text-2xl font-serif font-bold mb-4 text-[#3E2C20]">
//     About the Heritage Site
//   </h2>
//   <ul className="list-disc ml-6 space-y-2 text-[#4B3832] font-serif leading-relaxed">
//     <li>Built in the 13th century during the reign of King Narasimhadeva I</li>
//     <li>Located in Puri, Odisha, on the eastern coast of India</li>
//     <li>Famous for its architectural marvel and intricate stone carvings</li>
//     <li>Designed in the form of a colossal chariot dedicated to the Sun God</li>
//     <li>Recognized as a UNESCO World Heritage Site</li>
//     <li>One of the important Char Dham pilgrimage destinations</li>
//     <li>Known as the "Black Pagoda" due to its darkened stone structure</li>
//     <li>Symbol of ancient Indian knowledge of astronomy and engineering</li>
//   </ul>
// </div>


//       {/* Models Section */}
//       <div className="grid grid-cols-3 gap-4 text-center mb-6 flex ">
        
//         <div>
//           <div className="w-full h-50 bg-gray-200 rounded-lg mb-2">Present</div>
//           <p>Present Model</p>
//         </div>
//         <div>
//           <div className="w-full h-50 bg-gray-200 rounded-lg mb-2">Future</div>
//           <p>Future (Reconstruction)</p>
//         </div>
//       </div>

//       {/* Explore Nearby Button */}
//       <div className="flex justify-center mb-6">
//         <button className="bg-purple-600 text-white px-5 py-3 rounded-lg shadow hover:bg-purple-700 transition">
//           Explore Nearby Hidden Items
//         </button>
//       </div>

//       {/* Footer */}
//       <footer className="text-center py-4 border-t mt-6 text-gray-600">
//         © 2025 Heritage Project
//       </footer>

//       {/* Chatbot Floating Button */}
//       <button
//         onClick={() => setChatOpen(!chatOpen)}
//         className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition"
//       >
//         <MessageCircle size={24} />
//       </button>

//       {/* Chatbot Panel */}
//       {chatOpen && (
//         <div className="fixed bottom-20 right-6 w-72 h-96 bg-white shadow-2xl rounded-xl border flex flex-col">
//           <div className="p-3 bg-blue-600 text-white rounded-t-xl">
//             Heritage Chatbot
//           </div>
//           <div className="flex-1 p-3 overflow-y-auto text-sm text-gray-700">
//             <p>
//               <b>Bot:</b> Hello! Ask me anything about Jagannath Temple.
//             </p>
//           </div>
//           <div className="p-2 border-t flex">
//             <input
//               type="text"
//               placeholder="Type a message..."
//               className="flex-1 border rounded-lg px-2 py-1 text-sm"
//             />
//             <button className="ml-2 bg-blue-600 text-white px-3 py-1 rounded-lg">
//               Send
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default HeritagePage;
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageCircle } from "lucide-react"; 
import SplitText from "./SplitText";
import { Link } from "react-router-dom"; // ✅ अभी भी nearby वाले button के लिए चाहिए

gsap.registerPlugin(ScrollTrigger);

const HeritagePage = () => {
  const containerRef = useRef(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [mode, setMode] = useState("image");

  useEffect(() => {
    gsap.fromTo(
      containerRef.current.children,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 1.2,
        ease: "power3.out",
      }
    );

    gsap.from(".animate-model", {
      scrollTrigger: {
        trigger: ".models-container",
        start: "top 80%",
      },
      opacity: 0,
      y: 100,
      duration: 1,
      stagger: 0.3,
      ease: "power3.out",
    });
  }, []);

  const handleAnimationComplete = () => {
    console.log("SplitText animation completed!");
  };

  return (
    <div ref={containerRef} className="p-6 max-w-3xl mx-auto relative mt-16">
      {/* Heading */}
      <div className="flex justify-center m-4 text-[#8B5E34]">
        <SplitText
          text="Sun Konark Temple"
          className="text-2xl font-semibold text-center"
          delay={100}
          duration={0.6}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-100px"
          textAlign="center"
          onLetterAnimationComplete={handleAnimationComplete}
        />
      </div>

      {/* Image / 3D / VR Section */}
      <div className="w-full h-[450px] mb-6 flex items-center justify-center">
        {mode === "image" && (
          <img
            src="https://i.pinimg.com/1200x/31/26/74/312674bb5e1822d6c855649823223a54.jpg"
            alt="Konark Temple"
            className="w-full h-full object-contain rounded-lg shadow-md"
          />
        )}

        {mode === "3d" && (
          <iframe
            title="Konark Sun Temple 3D"
            src="https://sketchfab.com/models/6cc905be2ae34e8091eb1eaa84a17738/embed"
            frameBorder="0"
            allowFullScreen
            className="w-full h-full rounded-lg shadow-md"
          />
        )}

        {mode === "vr" && (
          <iframe
            title="Konark Sun Temple VR Tour"
            src="https://www.youtube.com/embed/dnbKG-BLWvo?autoplay=1&mute=1&modestbranding=1&rel=0&showinfo=0"
            frameBorder="0"
            allow="autoplay; fullscreen; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full rounded-lg shadow-md"
          />
        )}
      </div>

      {/* Buttons */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setMode("vr")}
          className={`px-4 py-2 rounded-lg shadow transition ${
            mode === "vr"
              ? "bg-blue-700 text-white"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          View in VR
        </button>
        <button
          onClick={() => setMode("3d")}
          className={`px-4 py-2 rounded-lg shadow transition ${
            mode === "3d"
              ? "bg-green-700 text-white"
              : "bg-green-600 text-white hover:bg-green-700"
          }`}
        >
          View in 3D
        </button>
        <button
          onClick={() => setMode("image")}
          className={`px-4 py-2 rounded-lg shadow transition ${
            mode === "image"
              ? "bg-gray-700 text-white"
              : "bg-gray-600 text-white hover:bg-gray-700"
          }`}
        >
          Back to Image
        </button>
      </div>

      {/* Audio */}
      <div className="mb-6 flex justify-center">
        <div className="w-full max-w-xl bg-gradient-to-r from-[#3E2C20] to-[#8B5E34] p-1 rounded-xl shadow-lg">
          <div className="bg-[#EFE6DD] rounded-lg p-4 flex items-center gap-4">
            <img
              src="/logo.png"
              alt="heritage"
              className="w-16 h-12 rounded-full border-2 border-[#8B5E34] shadow-md"
            />
            <audio controls className="w-full ">
              <source src="/heritage-audio.mp3" type="audio/mpeg" />
              Your browser does not support audio.
            </audio>
          </div>
        </div>
      </div>

      {/* Bullet Points */}
      <div className="bg-[#F5E6CC] p-6 rounded-2xl mb-6 shadow-lg border border-[#C2A878]">
        <h2 className="text-2xl font-serif font-bold mb-4 text-[#3E2C20]">
          About the Heritage Site
        </h2>
        <ul className="list-disc ml-6 space-y-2 text-[#4B3832] font-serif leading-relaxed">
          <li>Built in the 13th century during the reign of King Narasimhadeva I</li>
          <li>Located in Puri, Odisha, on the eastern coast of India</li>
          <li>Famous for its architectural marvel and intricate stone carvings</li>
          <li>Designed in the form of a colossal chariot dedicated to the Sun God</li>
          <li>Recognized as a UNESCO World Heritage Site</li>
          <li>One of the important Char Dham pilgrimage destinations</li>
          <li>Known as the "Black Pagoda" due to its darkened stone structure</li>
          <li>Symbol of ancient Indian knowledge of astronomy and engineering</li>
        </ul>
      </div>

      {/* Models Section */}
      <div className="models-container grid grid-cols-2 gap-6 text-center mb-6">
        <div className="animate-model">
          <div className="w-full h-48 bg-gray-200 rounded-lg mb-2 flex items-center justify-center">
            <img src="/konark.jpg" alt="Present" className="w-full h-full object-cover" />
          </div>
          <p>Present Model</p>
        </div>

        <div className="animate-model">
          <div className="w-full h-48 bg-gray-200 rounded-lg mb-2 flex items-center justify-center">
            <img src="/Reconstruction.png" alt="Future" className="w-full h-full object-cover" />
          </div>
          <p>Future (Reconstruction)</p>
        </div>
      </div>

      {/* ✅ Only Nearby Button Now */}
      <div className="flex justify-center mb-6">
        <Link to="/nearby">
          <button className="bg-purple-600 text-white px-5 py-3 rounded-lg shadow hover:bg-purple-700 transition">
            Explore Nearby Hidden Items
          </button>
        </Link>
      </div>

      {/* Footer */}
      <footer className="text-center py-4 border-t mt-6 text-gray-600">
        © 2025 Heritage Project
      </footer>

      {/* Chatbot Floating Button */}
      <button
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition"
      >
        <MessageCircle size={24} />
      </button>

      {/* Chatbot Panel */}
      {chatOpen && (
        <div className="fixed bottom-20 right-6 w-72 h-96 bg-white shadow-2xl rounded-xl border flex flex-col">
          <div className="p-3 bg-blue-600 text-white rounded-t-xl">
            Heritage Chatbot
          </div>
          <div className="flex-1 p-3 overflow-y-auto text-sm text-gray-700">
            <p>
              <b>Bot:</b> Hello! Ask me anything about Jagannath Temple.
            </p>
          </div>
          <div className="p-2 border-t flex">
            <input
              type="text"
              placeholder="Type a message..."
              className="flex-1 border rounded-lg px-2 py-1 text-sm"
            />
            <button className="ml-2 bg-blue-600 text-white px-3 py-1 rounded-lg">
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeritagePage;
