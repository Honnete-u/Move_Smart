import { B, T, I } from "../ui";

// M15 / Driver · Change password  (Figma node 2:2460)
export const meta = { code: "M15", title: "Driver · Change password", w: 390, h: 844, mobile: true };

export default function Screen() {
  return (
    <>
      <B x={0} y={0} w={390} h={108} c="bg-navy">
        <T x={20} y={12} w={100} h={17} lh={17} c="text-white font-semibold text-[12px]">{"9:41"}</T>
        <T x={275} y={12} w={95} h={16} lh={16} c="text-accent font-semibold text-[11px]">{"5G  ·  100%"}</T>
        <T x={20} y={49} w={232} h={33} lh={33} c="text-white font-bold text-[23px]">{"MoveSmart"}</T>
        <T x={298} y={60} w={72} h={15} lh={15} c="text-accent font-semibold text-[10px]">{"DRIVER"}</T>
      </B>
      <B x={20} y={128} w={350} h={642} c="">
        <T x={0} y={0} w={350} h={39} lh={39} c="text-ink font-semibold text-[27px]">{"Change password"}</T>
        <T x={0} y={48} w={350} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Your account · Eric Mugisha"}</T>
        <T x={0} y={96} w={350} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Current password"}</T>
        <I x={0} y={120} w={350} h={48} px={14} r={12} c="text-muted" v={"••••••••••••"}/>
        <T x={0} y={200} w={350} h={17} lh={17} c="text-muted font-medium text-[12px]">{"New password"}</T>
        <I x={0} y={224} w={350} h={48} px={14} r={12} c="text-muted" v={"••••••••••••••"}/>
        <T x={0} y={304} w={350} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Confirm new password"}</T>
        <I x={0} y={328} w={350} h={48} px={14} r={12} c="text-muted" v={"••••••••••••••"}/>
        <T x={0} y={432} w={350} h={38} lh={19} c="text-muted font-normal text-[13px]">{"Use at least 12 characters.\nYou will be signed out after updating…"}</T>
        <B x={0} y={498} w={326} h={50} to="P0" c="bg-brand hover:brightness-110 rounded-[12px] cursor-pointer">
          <T x={0} y={15} w={326} h={20} lh={20} c="text-white font-semibold text-[14px] text-center">{"Update password & sign out"}</T>
        </B>
        <B x={0} y={564} w={328} h={50} to="M12" c="bg-white border border-line hover:bg-canvas rounded-[12px] cursor-pointer">
          <T x={1} y={15} w={326} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"Preview restricted access"}</T>
        </B>
      </B>
      <B x={0} y={770} w={390} h={74} c="bg-white">
        <B x={8} y={12} w={118} h={45} to="M0" c="hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={8} y={14} w={102} h={17} lh={17} c="text-muted font-medium text-[12px] text-center">{"My deliveries"}</T>
        </B>
        <B x={136} y={12} w={118} h={45} to="M10" c="hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={8} y={14} w={102} h={17} lh={17} c="text-muted font-medium text-[12px] text-center">{"History"}</T>
        </B>
        <B x={264} y={12} w={118} h={45} to="M11" c="bg-brandSoft rounded-[8px] cursor-pointer">
          <T x={8} y={14} w={102} h={17} lh={17} c="text-brand font-semibold text-[12px] text-center">{"Account"}</T>
        </B>
      </B>
    </>
  );
}
