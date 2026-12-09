import { B, T, I } from "../ui";

// D6 / Dispatcher · Delivery exceptions  (Figma node 2:46)
export const meta = { code: "D6", title: "Dispatcher · Delivery exceptions", w: 1440, h: 1000, mobile: false };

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
        <T x={0} y={27} w={1100} h={46} lh={46} c="text-ink font-semibold text-[32px]">{"Delivery exceptions"}</T>
        <T x={0} y={81} w={1110} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Resolve failed attempts and keep shipments moving."}</T>
        <B x={0} y={134} w={180} h={28} c="bg-brandSoft rounded-[14px]">
          <T x={11} y={5} w={158} h={17} lh={17} c="text-brand font-medium text-[12px]">{"3 need attention"}</T>
        </B>
        <T x={0} y={186} w={1144} h={23} lh={23} c="text-muted font-normal text-[16px]">{"Review failed delivery attempts and choose the next authorized action."}</T>
        <B x={0} y={240} w={1144} h={144} c="bg-white border border-line rounded-[10px]">
          <B x={22} y={20} w={162} h={28} c="bg-badBg rounded-[14px]">
            <T x={11} y={5} w={140} h={17} lh={17} c="text-bad font-medium text-[12px]">{"Delivery failed"}</T>
          </B>
          <T x={210} y={20} w={610} h={26} lh={26} c="text-ink font-semibold text-[18px]">{"MS-7K9P-2X4M"}</T>
          <T x={22} y={72} w={370} h={23} lh={23} c="text-muted font-normal text-[16px]">{"Recipient unavailable"}</T>
          <T x={412} y={72} w={480} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Huye · Eric Mugisha"}</T>
          <T x={22} y={109} w={800} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Reported 18 Nov, 14:35 · Attempt 1"}</T>
          <B x={926} y={50} w={176} h={44} to="D7" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
            <T x={1} y={12.5} w={174} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Review exception"}</T>
          </B>
        </B>
        <B x={0} y={404} w={1144} h={144} c="bg-white border border-line rounded-[10px]">
          <B x={22} y={20} w={162} h={28} c="bg-badBg rounded-[14px]">
            <T x={11} y={5} w={140} h={17} lh={17} c="text-bad font-medium text-[12px]">{"Delivery failed"}</T>
          </B>
          <T x={210} y={20} w={610} h={26} lh={26} c="text-ink font-semibold text-[18px]">{"MS-9R2C-6L4B"}</T>
          <T x={22} y={72} w={370} h={23} lh={23} c="text-muted font-normal text-[16px]">{"Incomplete destination"}</T>
          <T x={412} y={72} w={480} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Nyagatare · Patrick Niyonsaba"}</T>
          <T x={22} y={109} w={800} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Reported 18 Nov, 13:12 · Attempt 1"}</T>
          <B x={926} y={50} w={176} h={44} c="bg-white border border-line rounded-[10px]">
            <T x={1} y={12.5} w={174} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Sample record"}</T>
          </B>
        </B>
        <B x={0} y={568} w={1144} h={144} c="bg-white border border-line rounded-[10px]">
          <B x={22} y={20} w={162} h={28} c="bg-badBg rounded-[14px]">
            <T x={11} y={5} w={140} h={17} lh={17} c="text-bad font-medium text-[12px]">{"Delivery failed"}</T>
          </B>
          <T x={210} y={20} w={610} h={26} lh={26} c="text-ink font-semibold text-[18px]">{"MS-5B8H-2J6N"}</T>
          <T x={22} y={72} w={370} h={23} lh={23} c="text-muted font-normal text-[16px]">{"Delivery postponed"}</T>
          <T x={412} y={72} w={480} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Musanze · Grace Irakoze"}</T>
          <T x={22} y={109} w={800} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Reported 18 Nov, 11:20 · Attempt 2"}</T>
          <B x={926} y={50} w={176} h={44} c="bg-white border border-line rounded-[10px]">
            <T x={1} y={12.5} w={174} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Sample record"}</T>
          </B>
        </B>
        <T x={0} y={766} w={1144} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Customer contact information is visible only to authorized staff."}</T>
      </B>
    </>
  );
}
