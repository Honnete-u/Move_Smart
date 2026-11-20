import { createContext, useContext } from "react";

/* Navigation context: screens call go("D1") etc. (wired to the prototype's "Go:XX" links). */
export const NavContext = createContext(() => {});
export const useNav = () => useContext(NavContext);

/** Absolutely-positioned box (a Figma frame). Becomes a button when `to` is set. */
export function B({ x, y, w, h, c = "", to, children }) {
  const go = useNav();
  const style = { left: x, top: y, width: w, height: h };
  const cls = `absolute overflow-hidden ${c}`;
  if (to)
    return (
      <button type="button" onClick={() => go(to)} className={`${cls} block p-0 border-0 text-left transition`}
        style={{ ...style, borderWidth: c.includes("border ") ? 1 : 0 }}>
        {children}
      </button>
    );
  return <div className={cls} style={style}>{children}</div>;
}

/** Text node. `lh` is the per-line height from the design. */
export function T({ x, y, w, h, lh, c = "", children }) {
  return (
    <p className={`absolute m-0 whitespace-pre-wrap break-words ${c}`}
       style={{ left: x, top: y, width: w, minHeight: h, lineHeight: `${lh}px` }}>
      {children}
    </p>
  );
}

/** Text field (a Figma frame named "... field"). */
export function I({ x, y, w, h, px, r, c = "", v }) {
  return (
    <input defaultValue={v} aria-label={v}
      className={`absolute bg-white border border-line text-[14px] outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 ${c}`}
      style={{ left: x, top: y, width: w, height: h, paddingLeft: px, paddingRight: 12, borderRadius: r }} />
  );
}
