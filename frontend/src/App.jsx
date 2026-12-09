import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SCREENS, START } from "./screens";
import { NavContext } from "./ui";
import { AppContext, DispatcherOverview, RegisterParcel, ShipmentList, StaffSignIn, TrackParcel, TrackingResult } from "./interactive";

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
  const [token, setToken] = useState(() => localStorage.getItem("movesmart.accessToken"));
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem("movesmart.user")); } catch { return null; } });
  const [tracked, setTracked] = useState(null);
  const setSession = (session) => {
    localStorage.setItem("movesmart.accessToken", session.accessToken);
    localStorage.setItem("movesmart.refreshToken", session.refreshToken);
    localStorage.setItem("movesmart.user", JSON.stringify(session.user));
    setToken(session.accessToken); setUser(session.user);
  };
  const logout = () => {
    localStorage.removeItem("movesmart.accessToken"); localStorage.removeItem("movesmart.refreshToken"); localStorage.removeItem("movesmart.user");
    setToken(null); setUser(null);
  };
  useEffect(() => {
    const on = () => { setCode(readHash()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  const go = (c) => { window.location.hash = `/${c}`; };
  const dynamic = { P0: StaffSignIn, P1: TrackParcel, P2: TrackingResult, D0: DispatcherOverview, D1: ShipmentList, D2: RegisterParcel };
  const { Component: Original, w, h, mobile, title } = SCREENS[code];
  const Component = dynamic[code] || Original;
  useEffect(() => { document.title = `${title} · MoveSmart`; }, [title]);
  return (
    <AppContext.Provider value={{ token, user, setSession, logout, tracked, setTracked }}>
      <NavContext.Provider value={go}>
        <Stage w={w} h={h} mobile={mobile}><Component /></Stage>
      </NavContext.Provider>
    </AppContext.Provider>
  );
}
