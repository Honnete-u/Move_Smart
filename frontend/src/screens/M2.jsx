import { B, T, I } from "../ui";

// M2 / Driver · Ready for pickup  (Figma node 2:110)
export const meta = { code: "M2", title: "Driver · Ready for pickup", w: 390, h: 844, mobile: true };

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
        <T x={0} y={0} w={350} h={39} lh={39} c="text-ink font-semibold text-[27px]">{"Ready for pickup"}</T>
        <T x={0} y={48} w={350} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Assigned · Acknowledged at 08:45"}</T>
        <B x={0} y={92} w={350} h={116} c="bg-white border border-line rounded-[12px]">
          <T x={16} y={16} w={318} h={29} lh={29} c="text-ink font-semibold text-[20px]">{"MS-7K9P-2X4M"}</T>
          <T x={16} y={57} w={318} h={38} lh={19} c="text-muted font-normal text-[13px]">{"Kigali → Huye · 2.5 kg\nDocuments & books"}</T>
        </B>
        <B x={0} y={228} w={350} h={198} c="bg-white border border-line rounded-[12px]">
          <T x={18} y={18} w={314} h={15} lh={15} c="text-brand font-semibold text-[10px]">{"PICKUP POINT"}</T>
          <T x={18} y={48} w={314} h={26} lh={26} c="text-ink font-medium text-[18px]">{"Kivu Books Ltd"}</T>
          <T x={18} y={88} w={314} h={20} lh={20} c="text-muted font-normal text-[14px]">{"KG 9 Ave, Hub A · Kigali"}</T>
          <T x={18} y={128} w={314} h={20} lh={20} c="text-muted font-normal text-[14px]">{"+250 700 000 101"}</T>
          <T x={18} y={165} w={314} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"Collect the parcel from the dispatch desk."}</T>
        </B>
        <T x={0} y={446} w={350} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Assigned → Picked up"}</T>
        <B x={0} y={482} w={326} h={50} to="M3" c="bg-brand hover:brightness-110 rounded-[12px] cursor-pointer">
          <T x={0} y={15} w={326} h={20} lh={20} c="text-white font-semibold text-[14px] text-center">{"Mark as picked up"}</T>
        </B>
        <T x={0} y={554} w={350} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Each update records your name and time."}</T>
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
