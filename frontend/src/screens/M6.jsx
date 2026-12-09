import { B, T, I } from "../ui";

// M6 / Driver · Confirm delivery  (Figma node 2:126)
export const meta = { code: "M6", title: "Driver · Confirm delivery", w: 390, h: 844, mobile: true };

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
        <T x={0} y={0} w={350} h={39} lh={39} c="text-ink font-semibold text-[27px]">{"Confirm delivery"}</T>
        <T x={0} y={48} w={350} h={19} lh={19} c="text-ink font-medium text-[13px]">{"MS-7K9P-2X4M · Out for delivery"}</T>
        <B x={0} y={92} w={350} h={118} c="bg-white border border-line rounded-[12px]">
          <T x={18} y={18} w={314} h={26} lh={26} c="text-ink font-medium text-[18px]">{"Nadia Uwera"}</T>
          <T x={18} y={56} w={314} h={40} lh={20} c="text-muted font-normal text-[14px]">{"University Rd, Hub B · Huye\nDocuments & books · 2.5 kg"}</T>
        </B>
        <T x={0} y={234} w={350} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Delivery date & time"}</T>
        <I x={0} y={258} w={350} h={48} px={14} r={12} c="text-ink" v={"18 Nov 2026 · 14:35"}/>
        <T x={0} y={334} w={350} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Delivery note (optional)"}</T>
        <I x={0} y={358} w={350} h={92} px={14} r={12} c="text-ink" v={"Handed to the recipient\nat the destination."}/>
        <T x={0} y={474} w={350} h={38} lh={19} c="text-muted font-normal text-[13px]">{"Submitting records Delivered, your name\nand the delivery time in …"}</T>
        <B x={0} y={538} w={326} h={50} to="M7" c="bg-brand hover:brightness-110 rounded-[12px] cursor-pointer">
          <T x={0} y={15} w={326} h={20} lh={20} c="text-white font-semibold text-[14px] text-center">{"Submit delivery confirmation"}</T>
        </B>
        <B x={0} y={602} w={328} h={32} to="M13" c="bg-white border border-line hover:bg-canvas rounded-[12px] cursor-pointer">
          <T x={1} y={6} w={326} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"Preview connection error"}</T>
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
