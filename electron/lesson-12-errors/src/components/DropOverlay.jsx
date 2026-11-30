import { useState, useEffect } from "react";

// Drag a CSV file onto the window. Without preventDefault, Electron would open the file instead of our app.
function DropOverlay({ onText }) {
  const [over, setOver] = useState(false);

  useEffect(() => {
    const onOver = (e) => {
      e.preventDefault(); // this is what allows a drop
      setOver(true);
    };
    const onLeave = (e) => {
      if (!e.relatedTarget) setOver(false); // the file left the window
    };
    const onDrop = async (e) => {
      e.preventDefault(); // do not let the window navigate to the file
      setOver(false);
      const file = e.dataTransfer.files[0];
      if (file) onText(await file.text()); // we send the TEXT to main, never a file path
    };
    window.addEventListener("dragover", onOver);
    window.addEventListener("dragleave", onLeave);
    window.addEventListener("drop", onDrop);
    return () => {
      window.removeEventListener("dragover", onOver);
      window.removeEventListener("dragleave", onLeave);
      window.removeEventListener("drop", onDrop);
    };
  }, [onText]);

  if (!over) return null;
  return <div className="drop-overlay">Drop a CSV file to import</div>;
}

export default DropOverlay;
