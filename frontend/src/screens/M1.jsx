import { B, T, I } from "../ui";

// M1 / Driver · New assignment  (Figma node 2:106)
export const meta = { code: "M1", title: "Driver · New assignment", w: 390, h: 844, mobile: true };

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
        <T x={0} y={0} w={350} h={39} lh={39} c="text-ink font-semibold text-[27px]">{"New assignment"}</T>
        <T x={0} y={48} w={350} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Review the route before you acknowledge."}</T>
        <B x={0} y={92} w={350} h={138} c="bg-brandSoft rounded-[12px]">
          <T x={18} y={18} w={314} h={29} lh={29} c="text-ink font-semibold text-[20px]">{"MS-7K9P-2X4M"}</T>
          <T x={18} y={58} w={314} h={26} lh={26} c="text-ink font-medium text-[18px]">{"Kigali → Huye"}</T>
          <T x={18} y={100} w={314} h={19} lh={19} c="text-muted font-normal text-[13px]">{"2.5 kg  ·  Standard priority"}</T>
        </B>
        <B x={0} y={250} w={350} h={234} c="bg-white border border-line rounded-[12px]">
          <T x={18} y={18} w={314} h={15} lh={15} c="text-brand font-semibold text-[10px]">{"PICKUP"}</T>
          <T x={18} y={43} w={314} h={23} lh={23} c="text-muted font-normal text-[16px]">{"Kivu Books Ltd"}</T>
          <T x={18} y={74} w={314} h={20} lh={20} c="text-muted font-normal text-[14px]">{"KG 9 Ave, Hub A · Kigali"}</T>
          <T x={18} y={122} w={314} h={15} lh={15} c="text-brand font-semibold text-[10px]">{"DELIVER TO"}</T>
          <T x={18} y={147} w={314} h={23} lh={23} c="text-muted font-normal text-[16px]">{"Nadia Uwera"}</T>
          <T x={18} y={178} w={314} h={20} lh={20} c="text-muted font-normal text-[14px]">{"University Rd, Hub B · Huye"}</T>
        </B>
        <B x={0} y={510} w={326} h={50} to="M2" c="bg-white border border-line hover:bg-canvas rounded-[12px] cursor-pointer">
          <T x={0} y={15} w={326} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"Acknowledge assignment"}</T>
        </B>
        <T x={0} y={584} w={350} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Assigned by Diane Uwase · 18 Nov, 08:40"}</T>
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
