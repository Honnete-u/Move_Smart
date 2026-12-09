import { B, T, I } from "../ui";

// M9 / Driver · Exception reported  (Figma node 2:138)
export const meta = { code: "M9", title: "Driver · Exception reported", w: 390, h: 844, mobile: true };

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
        <T x={0} y={0} w={350} h={39} lh={39} c="text-ink font-semibold text-[27px]">{"Attempt reported"}</T>
        <T x={0} y={48} w={350} h={19} lh={19} c="text-ink font-medium text-[13px]">{"MS-7K9P-2X4M"}</T>
        <B x={0} y={92} w={350} h={244} c="bg-white border border-line rounded-[12px]">
          <T x={20} y={22} w={310} h={17} lh={17} c="text-muted font-semibold text-[12px]">{"DELIVERY FAILED"}</T>
          <T x={20} y={63} w={310} h={82} lh={41} c="text-ink font-semibold text-[28px]">{"Recipient\nunavailable"}</T>
          <T x={20} y={160} w={310} h={40} lh={20} c="text-muted font-normal text-[14px]">{"18 Nov 2026 · 14:35\nReported by Eric Mugisha"}</T>
        </B>
        <B x={0} y={356} w={350} h={128} c="bg-white border border-line rounded-[12px]">
          <T x={16} y={18} w={318} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"The dispatcher will take it from here."}</T>
          <T x={16} y={68} w={318} h={38} lh={19} c="text-muted font-normal text-[13px]">{"You cannot resume this shipment until\na retry is authorized and a…"}</T>
        </B>
        <B x={0} y={508} w={326} h={50} to="M0" c="bg-white border border-line hover:bg-canvas rounded-[12px] cursor-pointer">
          <T x={0} y={15} w={326} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"Back to my deliveries"}</T>
        </B>
        <B x={0} y={574} w={328} h={50} to="D7" c="bg-white border border-line hover:bg-canvas rounded-[12px] cursor-pointer">
          <T x={1} y={15} w={326} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"Demo: dispatcher review"}</T>
        </B>
      </B>
      <B x={0} y={770} w={390} h={74} c="bg-white">
        <B x={8} y={12} w={118} h={45} to="M0" c="bg-brandSoft rounded-[8px] cursor-pointer">
          <T x={8} y={14} w={102} h={17} lh={17} c="text-brand font-semibold text-[12px] text-center">{"My deliveries"}</T>
        </B>
        <B x={136} y={12} w={118} h={45} to="M10" c="hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={8} y={14} w={102} h={17} lh={17} c="text-muted font-medium text-[12px] text-center">{"History"}</T>
        </B>
        <B x={264} y={12} w={118} h={45} to="M11" c="hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={8} y={14} w={102} h={17} lh={17} c="text-muted font-medium text-[12px] text-center">{"Account"}</T>
        </B>
      </B>
    </>
  );
}
