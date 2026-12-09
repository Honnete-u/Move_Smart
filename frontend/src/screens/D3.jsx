import { B, T, I } from "../ui";

// D3 / Dispatcher · Parcel registered  (Figma node 2:34)
export const meta = { code: "D3", title: "Dispatcher · Parcel registered", w: 1440, h: 1000, mobile: false };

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
        <T x={0} y={27} w={1100} h={46} lh={46} c="text-ink font-semibold text-[32px]">{"MS-7K9P-2X4M"}</T>
        <T x={0} y={81} w={1110} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Registered 18 Nov 2026 at 08:30 · Created by Diane Uwase"}</T>
        <B x={0} y={132} w={1144} h={76} c="bg-white border border-line rounded-[10px]">
          <T x={20} y={25} w={1104} h={23} lh={23} c="text-ink font-normal text-[16px]">{"Parcel registered. Your unique tracking reference is ready."}</T>
        </B>
        <B x={0} y={232} w={728} h={390} c="bg-white border border-line rounded-[10px]">
          <T x={22} y={20} w={680} h={29} lh={29} c="text-ink font-semibold text-[20px]">{"Shipment information"}</T>
          <T x={22} y={78} w={680} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Sender"}</T>
          <T x={22} y={102} w={680} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"Kivu Books Ltd · +250 700 000 101"}</T>
          <T x={22} y={158} w={680} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Recipient"}</T>
          <T x={22} y={182} w={680} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"Nadia Uwera · +250 700 000 202"}</T>
          <T x={22} y={238} w={324} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Pickup"}</T>
          <T x={22} y={262} w={324} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"Kigali · KG 9 Ave, Hub A"}</T>
          <T x={382} y={238} w={324} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Destination"}</T>
          <T x={382} y={262} w={324} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"Huye · University Rd, Hub B"}</T>
          <T x={22} y={342} w={680} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Documents & books   /   2.5 kg   /   Standard priority"}</T>
        </B>
        <B x={752} y={232} w={392} h={390} c="bg-white border border-line rounded-[10px]">
          <T x={20} y={20} w={350} h={29} lh={29} c="text-ink font-semibold text-[20px]">{"Delivery management"}</T>
          <T x={20} y={78} w={350} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Current status"}</T>
          <T x={20} y={102} w={350} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"Registered"}</T>
          <T x={20} y={156} w={350} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Assigned driver"}</T>
          <T x={20} y={180} w={350} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"Not assigned"}</T>
          <B x={20} y={245} w={332} h={44} to="D4" c="bg-brand hover:brightness-110 rounded-[8px] cursor-pointer">
            <T x={0} y={12.5} w={332} h={19} lh={19} c="text-white font-semibold text-[13px] text-center">{"Assign driver"}</T>
          </B>
          <B x={20} y={306} w={334} h={44} to="D2" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
            <T x={1} y={12.5} w={332} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Edit parcel"}</T>
          </B>
        </B>
        <B x={0} y={646} w={1144} h={112} c="bg-white border border-line rounded-[10px]">
          <T x={20} y={16} w={1080} h={23} lh={23} c="text-ink font-normal text-[16px]">{"Status history"}</T>
          <T x={20} y={53} w={1090} h={19} lh={19} c="text-muted font-normal text-[13px]">{"18 Nov · 08:30   — → Registered   ·   Diane Uwase"}</T>
        </B>
        <B x={0} y={790} w={200} h={44} to="D1" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={1} y={12.5} w={198} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Back to shipments"}</T>
        </B>
        <B x={940} y={790} w={186} h={44} to="D8" c="bg-brand hover:brightness-110 rounded-[8px] cursor-pointer">
          <T x={1} y={12.5} w={184} h={19} lh={19} c="text-white font-semibold text-[13px] text-center">{"Cancel shipment"}</T>
        </B>
      </B>
    </>
  );
}
