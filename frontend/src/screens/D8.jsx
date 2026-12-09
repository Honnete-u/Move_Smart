import { B, T, I } from "../ui";

// D8 / Dispatcher · Cancel shipment  (Figma node 2:54)
export const meta = { code: "D8", title: "Dispatcher · Cancel shipment", w: 1440, h: 1000, mobile: false };

export default function Screen() {
  return (
    <>
      <B x={0} y={0} w={232} h={1000} c="bg-navy">
        <T x={24} y={28} w={196} h={35} lh={35} c="text-white font-bold text-[24px]">{"MoveSmart"}</T>
        <T x={24} y={84} w={190} h={15} lh={15} c="text-sideLabel font-semibold text-[10px]">{"DISPATCH WORKSPACE"}</T>
        <B x={12} y={128} w={208} h={44} to="D0" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Overview"}</T>
        </B>
        <B x={12} y={182} w={208} h={44} to="D1" c="bg-brand rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-white font-semibold text-[14px]">{"Shipments"}</T>
        </B>
        <B x={12} y={236} w={208} h={44} to="D4" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Assignments"}</T>
        </B>
        <B x={12} y={290} w={208} h={44} to="D6" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Delivery exceptions"}</T>
        </B>
        <B x={16} y={754} w={200} h={106} c="bg-navy2 rounded-[10px]">
          <T x={14} y={14} w={172} h={15} lh={15} c="text-accent font-semibold text-[10px]">{"TEAM DELTA"}</T>
          <T x={14} y={42} w={172} h={38} lh={19} c="text-sideNote font-normal text-[13px]">{"Fictional data\nPrototype workspace"}</T>
        </B>
        <B x={16} y={882} w={200} h={42} to="A9" c="hover:opacity-80 cursor-pointer">
          <T x={10} y={10} w={180} h={20} lh={20} c="text-white font-medium text-[14px]">{"My account"}</T>
        </B>
        <B x={16} y={934} w={200} h={42} to="P0" c="hover:opacity-80 cursor-pointer">
          <T x={10} y={10} w={180} h={20} lh={20} c="text-side font-normal text-[14px]">{"Sign out"}</T>
        </B>
      </B>
      <B x={232} y={0} w={1208} h={80} c="bg-white">
        <T x={32} y={29} w={620} h={19} lh={19} c="text-ink font-medium text-[13px]">{"MoveSmart / Operations"}</T>
        <T x={808} y={29} w={180} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Wed, 18 Nov 2026"}</T>
        <B x={1000} y={18} w={184} h={44} to="A9" c="bg-brandSoft rounded-[8px] cursor-pointer">
          <T x={12} y={13} w={162} h={17} lh={17} c="text-brand font-semibold text-[12px]">{"Diane · Dispatcher"}</T>
        </B>
      </B>
      <B x={264} y={112} w={1144} h={856} c="">
        <T x={0} y={0} w={800} h={15} lh={15} c="text-brand font-semibold text-[10px]">{"OPERATIONS"}</T>
        <T x={0} y={27} w={1100} h={46} lh={46} c="text-ink font-semibold text-[32px]">{"Cancel shipment"}</T>
        <T x={0} y={81} w={1110} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Review this action before cancelling the registered parcel."}</T>
        <B x={0} y={132} w={1144} h={450} c="bg-white border border-line rounded-[10px]">
          <T x={28} y={28} w={1088} h={38} lh={38} c="text-ink font-normal text-[27px]">{"Cancel MS-7K9P-2X4M?"}</T>
          <T x={28} y={88} w={1088} h={23} lh={19} c="text-muted font-normal text-[13px]">{"This parcel has not been picked up. Cancellation stops all d…"}</T>
          <T x={28} y={155} w={1088} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Current status"}</T>
          <T x={28} y={179} w={1088} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"Registered · No driver assigned"}</T>
          <T x={28} y={245} w={1088} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Reason for cancellation *"}</T>
          <I x={28} y={269} w={1088} h={44} px={13} r={10} c="text-ink" v={"Sender requested cancellation"}/>
          <B x={28} y={340} w={1088} h={72} c="bg-white border border-line rounded-[10px]">
            <T x={18} y={23} w={1052} h={20} lh={19} c="text-ink font-medium text-[13px]">{"This action is recorded with your name and time. A cancelled…"}</T>
          </B>
        </B>
        <B x={0} y={614} w={202} h={44} to="D3" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={1} y={12.5} w={200} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Keep shipment"}</T>
        </B>
        <B x={884} y={614} w={240} h={44} to="D9" c="bg-brand hover:brightness-110 rounded-[8px] cursor-pointer">
          <T x={0} y={12.5} w={240} h={19} lh={19} c="text-white font-semibold text-[13px] text-center">{"Confirm cancellation"}</T>
        </B>
      </B>
    </>
  );
}
