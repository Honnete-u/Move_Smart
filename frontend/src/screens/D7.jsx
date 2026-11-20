import { B, T, I } from "../ui";

// D7 / Dispatcher · Resolve exception  (Figma node 2:50)
export const meta = { code: "D7", title: "Dispatcher · Resolve exception", w: 1440, h: 1000, mobile: false };

export default function Screen() {
  return (
    <>
      <B x={0} y={0} w={232} h={1000} c="bg-navy">
        <T x={24} y={28} w={196} h={35} lh={35} c="text-white font-bold text-[24px]">{"MoveSmart"}</T>
        <T x={24} y={84} w={190} h={15} lh={15} c="text-sideLabel font-semibold text-[10px]">{"DISPATCH WORKSPACE"}</T>
        <B x={12} y={128} w={208} h={44} to="D0" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Overview"}</T>
        </B>
        <B x={12} y={182} w={208} h={44} to="D1" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Shipments"}</T>
        </B>
        <B x={12} y={236} w={208} h={44} to="D4" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Assignments"}</T>
        </B>
        <B x={12} y={290} w={208} h={44} to="D6" c="bg-brand rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-white font-semibold text-[14px]">{"Delivery exceptions"}</T>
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
        <T x={0} y={27} w={1100} h={46} lh={46} c="text-ink font-semibold text-[32px]">{"Review delivery exception"}</T>
        <T x={0} y={81} w={1110} h={20} lh={20} c="text-ink font-normal text-[14px]">{"MS-7K9P-2X4M · Recipient unavailable"}</T>
        <B x={0} y={132} w={1144} h={120} c="bg-brandSoft rounded-[10px]">
          <T x={24} y={20} w={1096} h={33} lh={33} c="text-ink font-bold text-[23px]">{"Delivery failed · Attempt 1"}</T>
          <T x={24} y={70} w={1096} h={20} lh={20} c="text-muted font-normal text-[14px]">{"18 Nov 2026, 14:35 · Eric Mugisha · Huye"}</T>
        </B>
        <B x={0} y={276} w={552} h={278} c="bg-white border border-line rounded-[10px]">
          <T x={22} y={20} w={508} h={28} lh={28} c="text-ink font-semibold text-[19px]">{"Driver report"}</T>
          <T x={22} y={76} w={508} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Approved reason"}</T>
          <T x={22} y={100} w={508} h={26} lh={26} c="text-ink font-medium text-[18px]">{"Recipient unavailable"}</T>
          <T x={22} y={151} w={508} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Internal delivery note"}</T>
          <T x={22} y={180} w={508} h={44} lh={19} c="text-muted font-normal text-[13px]">{"Recipient was not at the destination.\nA second attempt is request…"}</T>
        </B>
        <B x={576} y={276} w={568} h={278} c="bg-white border border-line rounded-[10px]">
          <T x={22} y={20} w={524} h={28} lh={28} c="text-ink font-semibold text-[19px]">{"Next action"}</T>
          <T x={22} y={79} w={524} h={23} lh={23} c="text-muted font-normal text-[16px]">{"● Schedule another attempt"}</T>
          <T x={22} y={126} w={524} h={66} lh={19} c="text-muted font-normal text-[13px]">{"19 Nov 2026 · 09:00–12:00\nDriver: Eric Mugisha\nConfirm destinatio…"}</T>
        </B>
        <B x={0} y={578} w={1144} h={108} c="bg-white border border-line rounded-[10px]">
          <T x={22} y={20} w={1100} h={23} lh={23} c="text-ink font-normal text-[16px]">{"Only dispatchers and administrators can authorize a retry."}</T>
          <T x={22} y={60} w={1100} h={20} lh={19} c="text-muted font-normal text-[13px]">{"Delivery failed → Assigned. Preserve the failed attempt and recor…"}</T>
        </B>
        <B x={0} y={784} w={202} h={46} to="D6" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={1} y={13} w={200} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"Back to exceptions"}</T>
        </B>
        <B x={920} y={784} w={200} h={46} to="D10" c="bg-brand hover:brightness-110 rounded-[8px] cursor-pointer">
          <T x={0} y={13} w={200} h={20} lh={20} c="text-white font-semibold text-[14px] text-center">{"Authorize retry"}</T>
        </B>
      </B>
    </>
  );
}
