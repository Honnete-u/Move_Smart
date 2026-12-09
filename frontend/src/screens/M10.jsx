import { B, T, I } from "../ui";

// M10 / Driver · Delivery history  (Figma node 2:142)
export const meta = { code: "M10", title: "Driver · Delivery history", w: 390, h: 844, mobile: true };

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
        <T x={0} y={0} w={350} h={39} lh={39} c="text-ink font-semibold text-[27px]">{"Delivery history"}</T>
        <T x={0} y={48} w={350} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Your earlier completed deliveries"}</T>
        <B x={0} y={92} w={350} h={76} c="bg-white border border-line rounded-[12px]">
          <T x={16} y={22} w={318} h={28} lh={28} c="text-ink font-semibold text-[19px]">{"7 earlier deliveries today"}</T>
        </B>
        <B x={0} y={190} w={350} h={78} c="bg-okBg rounded-[12px]">
          <T x={16} y={12} w={318} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"MS-2A8F-3K9R"}</T>
          <T x={16} y={44} w={208} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Huye · 13:10"}</T>
          <T x={238} y={44} w={96} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Delivered"}</T>
        </B>
        <B x={0} y={284} w={350} h={78} c="bg-okBg rounded-[12px]">
          <T x={16} y={12} w={318} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"MS-5C7H-4N2B"}</T>
          <T x={16} y={44} w={208} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Huye · 12:32"}</T>
          <T x={238} y={44} w={96} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Delivered"}</T>
        </B>
        <B x={0} y={378} w={350} h={78} c="bg-okBg rounded-[12px]">
          <T x={16} y={12} w={318} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"MS-8D3J-6P5W"}</T>
          <T x={16} y={44} w={208} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Muhanga · 11:48"}</T>
          <T x={238} y={44} w={96} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Delivered"}</T>
        </B>
        <B x={0} y={472} w={350} h={78} c="bg-okBg rounded-[12px]">
          <T x={16} y={12} w={318} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"MS-9E4L-7Q6X"}</T>
          <T x={16} y={44} w={208} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Muhanga · 11:10"}</T>
          <T x={238} y={44} w={96} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Delivered"}</T>
        </B>
        <T x={0} y={590} w={350} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Showing 4 of 7 earlier deliveries"}</T>
      </B>
      <B x={0} y={770} w={390} h={74} c="bg-white">
        <B x={8} y={12} w={118} h={45} to="M0" c="hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={8} y={14} w={102} h={17} lh={17} c="text-muted font-medium text-[12px] text-center">{"My deliveries"}</T>
        </B>
        <B x={136} y={12} w={118} h={45} to="M10" c="bg-brandSoft rounded-[8px] cursor-pointer">
          <T x={8} y={14} w={102} h={17} lh={17} c="text-brand font-semibold text-[12px] text-center">{"History"}</T>
        </B>
        <B x={264} y={12} w={118} h={45} to="M11" c="hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={8} y={14} w={102} h={17} lh={17} c="text-muted font-medium text-[12px] text-center">{"Account"}</T>
        </B>
      </B>
    </>
  );
}
