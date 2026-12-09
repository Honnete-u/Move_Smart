import { B, T, I } from "../ui";

// M17 / Driver · Completed delivery queue  (Figma node 2:2888)
export const meta = { code: "M17", title: "Driver · Completed delivery queue", w: 390, h: 844, mobile: true };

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
        <T x={0} y={0} w={350} h={39} lh={39} c="text-ink font-semibold text-[27px]">{"Good morning, Eric"}</T>
        <T x={0} y={48} w={350} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Wednesday, 18 November · Kigali hub"}</T>
        <B x={0} y={92} w={167} h={94} c="bg-white border border-line rounded-[12px]">
          <T x={16} y={12} w={135} h={41} lh={41} c="text-ink font-semibold text-[28px]">{"1"}</T>
          <T x={16} y={59} w={135} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Active delivery"}</T>
        </B>
        <B x={183} y={92} w={167} h={94} c="bg-white border border-line rounded-[12px]">
          <T x={16} y={12} w={135} h={41} lh={41} c="text-ink font-semibold text-[28px]">{"7"}</T>
          <T x={16} y={59} w={135} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Completed today"}</T>
        </B>
        <B x={0} y={210} w={350} h={252} c="bg-white border border-line rounded-[12px]">
          <T x={18} y={18} w={314} h={15} lh={15} c="text-muted font-semibold text-[10px]">{"Driver status binding"}</T>
          <T x={18} y={48} w={314} h={29} lh={29} c="text-ink font-semibold text-[20px]">{"MS-7K9P-2X4M"}</T>
          <T x={18} y={87} w={314} h={26} lh={26} c="text-ink font-medium text-[18px]">{"Kigali → Huye"}</T>
          <T x={18} y={126} w={314} h={40} lh={20} c="text-muted font-normal text-[14px]">{"Documents & books · 2.5 kg\nStandard priority"}</T>
          <B x={18} y={184} w={290} h={50} to="M7" c="bg-white border border-line hover:bg-canvas rounded-[12px] cursor-pointer">
            <T x={0} y={15} w={290} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"View assignment"}</T>
          </B>
        </B>
        <B x={0} y={486} w={350} h={104} c="bg-brandSoft rounded-[12px]">
          <T x={16} y={16} w={318} h={22} lh={22} c="text-brand font-semibold text-[15px]">{"Your deliveries only"}</T>
          <T x={16} y={46} w={318} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Only assigned parcels are visible in your queue."}</T>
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
