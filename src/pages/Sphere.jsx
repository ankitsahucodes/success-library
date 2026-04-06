import { useEffect } from "react";
import "./Sphere.css";

export default function Sphere() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://www.goat1000.com/tagcanvas.min.js";
    script.onload = () => {
      try {
        window.TagCanvas.Start("tagcanvas", "tags", {
          textColour: "#ffffff",
          outlineColour: "#b066ff",
          reverse: true,
          depth: 0.9,
          maxSpeed: 0.02, // slower rotation
          minSpeed: 0.02, // keeps it moving even after drag
          wheelZoom: false,
          shuffleTags: true,
          initial: [0.2, -0.2],
          dragControl: true,
          decel: 0.98, // less friction for smoother motion
          textHeight: 18,
          weight: true,
          freezeActive: false, // ensures it doesn’t pause after dragging
          freezeDecel: false,  // keep motion continuous
        });
      } catch (e) {
        console.error("TagCanvas error:", e);
        document.getElementById("tagcanvas").style.display = "none";
      }
    };
    document.body.appendChild(script);
  }, []);

  return (
    <div className="sphere-container">
      <h2 className="sphere-title pe-5">Prepare for your Exam</h2>

      <canvas id="tagcanvas" width="600" height="600">
        <p>Canvas not supported</p>
      </canvas>

      <div id="tags">
        <a href="#" onClick={(e) => e.preventDefault()}>Railway</a>
        <a href="#" onClick={(e) => e.preventDefault()}>CG Police</a>
        <a href="#" onClick={(e) => e.preventDefault()}>AFCAT</a>
        <a href="#" onClick={(e) => e.preventDefault()}>SSC</a>
        <a href="#" onClick={(e) => e.preventDefault()}>LIC</a>
        <a href="#" onClick={(e) => e.preventDefault()}>UGC Net</a>
        <a href="#" onClick={(e) => e.preventDefault()}>SBI</a>
        <a href="#" onClick={(e) => e.preventDefault()}>CTET</a>
        <a href="#" onClick={(e) => e.preventDefault()}>RRB NTPC</a>
        <a href="#" onClick={(e) => e.preventDefault()}>CDS</a>
        <a href="#" onClick={(e) => e.preventDefault()}>NEET</a>
        <a href="#" onClick={(e) => e.preventDefault()}>CAT</a>
        <a href="#" onClick={(e) => e.preventDefault()}>Banking</a>
        <a href="#" onClick={(e) => e.preventDefault()}>IBPS</a>
        <a href="#" onClick={(e) => e.preventDefault()}>JEE</a>
        <a href="#" onClick={(e) => e.preventDefault()}>CG Vyapam</a>
        <a href="#" onClick={(e) => e.preventDefault()}>GATE</a>
        <a href="#" onClick={(e) => e.preventDefault()}>UPSC</a>
        <a href="#" onClick={(e) => e.preventDefault()}>CGPSC</a>
      </div>
    </div>
  );
}
