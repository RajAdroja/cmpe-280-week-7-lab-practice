import { useEffect, useState } from "react";

function useWindowWidth() {
  const [width, setWidth] = useState(() => window.innerWidth);
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return width;
}

export default function WindowWidth() {
  const width = useWindowWidth();
  
  // Determine breakpoint properties
  let bgProps = { color: "#e3f2fd", label: "Mobile (< 768px)" };
  if (width >= 1200) {
    bgProps = { color: "#e8f5e9", label: "Desktop (>= 1200px)" };
  } else if (width >= 768) {
    bgProps = { color: "#fff3e0", label: "Tablet (768px - 1199px)" };
  }
  
  return (
    <div style={{ 
      padding: "2rem", 
      backgroundColor: bgProps.color, 
      borderRadius: "8px",
      textAlign: "center",
      transition: "background-color 0.3s ease",
      boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      maxWidth: "400px"
    }}>
      <h3 style={{ margin: "0 0 1rem 0" }}>Responsive Detection</h3>
      <p aria-live="polite" style={{ fontSize: "1.5rem", fontWeight: "bold", margin: "0 0 0.5rem 0" }}>
        Width: {width}px
      </p>
      <div style={{ 
        display: "inline-block", 
        padding: "0.25rem 0.75rem", 
        backgroundColor: "rgba(0,0,0,0.1)", 
        borderRadius: "16px",
        fontSize: "0.875rem"
      }}>
        {bgProps.label}
      </div>
    </div>
  );
}
