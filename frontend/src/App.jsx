import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SCREENS, START } from "./screens";
import { NavContext } from "./ui";

const readHash = () => {
  const c = window.location.hash.replace(/^#\/?/, "");
  return SCREENS[c] ? c : START;
};

/** Scales the fixed-size Figma artboard down to fit the viewport. */
function Stage({ w, h, mobile, children }) {
  const [scale, setScale] = useState(1);
  const fit = () => {
    const pad = mobile ? 32 : 0;
    const sw = (window.innerWidth - pad) / w;
    const sh = mobile ? (window.innerHeight - pad) / h : Infinity;
    setScale(Math.min(1, sw, sh));
  };
  useLayoutEffect(fit, [w, h, mobile]);
  useEffect(() => { window.addEventListener("resize", fit); return () => window.removeEventListener("resize", fit); });
  return (
    <div className={mobile ? "flex min-h-screen items-center justify-center bg-[#e4e9f1]" : "min-h-screen"}>
      <div style={{ width: w * scale, height: h * scale }} className={mobile ? "overflow-hidden rounded-[28px] shadow-2xl" : ""}>
        <div className="relative overflow-hidden bg-canvas" style={{ width: w, height: h, transform: `scale(${scale})`, transformOrigin: "top left" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [code, setCode] = useState(readHash);
  useEffect(() => {
    const on = () => { setCode(readHash()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  const go = (c) => { window.location.hash = `/${c}`; };
  const { Component, w, h, mobile, title } = SCREENS[code];
  useEffect(() => { document.title = `${title} · MoveSmart`; }, [title]);
  return (
    <NavContext.Provider value={go}>
      <Stage w={w} h={h} mobile={mobile}><Component /></Stage>
    </NavContext.Provider>
  );
}
