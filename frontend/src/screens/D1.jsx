import { B, T, I } from "../ui";

// D1 / Dispatcher · Shipments  (Figma node 2:26)
export const meta = { code: "D1", title: "Dispatcher · Shipments", w: 1440, h: 1000, mobile: false };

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
        <T x={0} y={27} w={1100} h={46} lh={46} c="text-ink font-semibold text-[32px]">{"All shipments"}</T>
        <T x={0} y={81} w={1110} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Search, organize and follow every parcel."}</T>
        <B x={958} y={20} w={166} h={44} to="D2" c="bg-brand hover:brightness-110 rounded-[8px] cursor-pointer">
          <T x={0} y={12.5} w={166} h={19} lh={19} c="text-white font-semibold text-[13px] text-center">{"+ Register parcel"}</T>
        </B>
        <B x={0} y={136} w={190} h={28} c="bg-brandSoft rounded-[14px]">
          <T x={11} y={5} w={168} h={17} lh={17} c="text-brand font-medium text-[12px]">{"All shipments · 128"}</T>
        </B>
        <B x={210} y={128} w={220} h={44} to="D4" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={1} y={12.5} w={218} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Awaiting assignment · 18"}</T>
        </B>
        <B x={468} y={128} w={158} h={44} to="D6" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={1} y={12.5} w={156} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Exceptions · 3"}</T>
        </B>
        <B x={0} y={196} w={1144} h={66} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={24} w={335} h={19} lh={19} c="text-ink font-medium text-[13px]">{"Search reference or destination"}</T>
          <T x={402} y={24} w={170} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Status: All"}</T>
          <T x={610} y={24} w={170} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Driver: All"}</T>
          <T x={835} y={24} w={200} h={19} lh={19} c="text-muted font-normal text-[13px]">{"18 Nov 2026"}</T>
        </B>
        <B x={0} y={286} w={1144} h={536} c="bg-white border border-line rounded-[10px]">
          <B x={0} y={0} w={1144} h={48} c="bg-head rounded-[10px]">
          </B>
          <T x={20} y={16} w={240} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"Tracking reference"}</T>
          <T x={270} y={16} w={240} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"Route"}</T>
          <T x={540} y={16} w={240} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"Status"}</T>
          <T x={747} y={16} w={220} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"Assigned driver"}</T>
          <T x={990} y={16} w={142} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"Details"}</T>
          <B x={0} y={48} w={1144} h={64} c="bg-white">
            <T x={20} y={22} w={246} h={19} lh={19} c="text-ink font-medium text-[13px]">{"MS-7K9P-2X4M"}</T>
            <T x={270} y={22} w={260} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Kigali → Huye"}</T>
            <B x={540} y={18} w={184} h={28} c="bg-brandSoft rounded-[14px]">
              <T x={11} y={5} w={162} h={17} lh={17} c="text-brand font-medium text-[12px]">{"Registered"}</T>
            </B>
            <T x={747} y={22} w={236} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Unassigned"}</T>
            <B x={990} y={10} w={112} h={44} to="D3" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
              <T x={1} y={12.5} w={110} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"View"}</T>
            </B>
          </B>
          <B x={0} y={112} w={1144} h={64} c="bg-white">
            <T x={20} y={22} w={246} h={19} lh={19} c="text-ink font-medium text-[13px]">{"MS-4F8J-9Q2R"}</T>
            <T x={270} y={22} w={260} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Kigali → Musanze"}</T>
            <B x={540} y={18} w={184} h={28} c="bg-brandSoft rounded-[14px]">
              <T x={11} y={5} w={162} h={17} lh={17} c="text-brand font-medium text-[12px]">{"In transit"}</T>
            </B>
            <T x={747} y={22} w={236} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Grace Irakoze"}</T>
            <B x={990} y={10} w={112} h={44} c="bg-white border border-line rounded-[10px]">
              <T x={1} y={12.5} w={110} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Sample"}</T>
            </B>
          </B>
          <B x={0} y={176} w={1144} h={64} c="bg-white">
            <T x={20} y={22} w={246} h={19} lh={19} c="text-ink font-medium text-[13px]">{"MS-6T3N-8W5K"}</T>
            <T x={270} y={22} w={260} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Kigali → Rubavu"}</T>
            <B x={540} y={18} w={184} h={28} c="bg-brandSoft rounded-[14px]">
              <T x={11} y={5} w={162} h={17} lh={17} c="text-brand font-medium text-[12px]">{"Out for delivery"}</T>
            </B>
            <T x={747} y={22} w={236} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Patrick Niyonsaba"}</T>
            <B x={990} y={10} w={112} h={44} c="bg-white border border-line rounded-[10px]">
              <T x={1} y={12.5} w={110} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Sample"}</T>
            </B>
          </B>
          <B x={0} y={240} w={1144} h={64} c="bg-white">
            <T x={20} y={22} w={246} h={19} lh={19} c="text-ink font-medium text-[13px]">{"MS-2Y7V-3H6D"}</T>
            <T x={270} y={22} w={260} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Muhanga → Kigali"}</T>
            <B x={540} y={18} w={184} h={28} c="bg-okBg rounded-[14px]">
              <T x={11} y={5} w={162} h={17} lh={17} c="text-ok font-medium text-[12px]">{"Delivered"}</T>
            </B>
            <T x={747} y={22} w={236} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Jean Habimana"}</T>
            <B x={990} y={10} w={112} h={44} c="bg-white border border-line rounded-[10px]">
              <T x={1} y={12.5} w={110} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Sample"}</T>
            </B>
          </B>
          <B x={0} y={304} w={1144} h={64} c="bg-white">
            <T x={20} y={22} w={246} h={19} lh={19} c="text-ink font-medium text-[13px]">{"MS-9R2C-6L4B"}</T>
            <T x={270} y={22} w={260} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Kigali → Nyagatare"}</T>
            <B x={540} y={18} w={184} h={28} c="bg-badBg rounded-[14px]">
              <T x={11} y={5} w={162} h={17} lh={17} c="text-bad font-medium text-[12px]">{"Delivery failed"}</T>
            </B>
            <T x={747} y={22} w={236} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Eric Mugisha"}</T>
            <B x={990} y={10} w={112} h={44} c="bg-white border border-line rounded-[10px]">
              <T x={1} y={12.5} w={110} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Sample"}</T>
            </B>
          </B>
          <B x={0} y={368} w={1144} h={64} c="bg-white">
            <T x={20} y={22} w={246} h={19} lh={19} c="text-ink font-medium text-[13px]">{"MS-8M5A-4P7X"}</T>
            <T x={270} y={22} w={260} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Huye → Kigali"}</T>
            <B x={540} y={18} w={184} h={28} c="bg-brandSoft rounded-[14px]">
              <T x={11} y={5} w={162} h={17} lh={17} c="text-brand font-medium text-[12px]">{"Assigned"}</T>
            </B>
            <T x={747} y={22} w={236} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Alice Uwera"}</T>
            <B x={990} y={10} w={112} h={44} c="bg-white border border-line rounded-[10px]">
              <T x={1} y={12.5} w={110} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Sample"}</T>
            </B>
          </B>
          <B x={0} y={432} w={1144} h={64} c="bg-white">
            <T x={20} y={22} w={246} h={19} lh={19} c="text-ink font-medium text-[13px]">{"MS-3D6K-5V9T"}</T>
            <T x={270} y={22} w={260} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Kigali → Rusizi"}</T>
            <B x={540} y={18} w={184} h={28} c="bg-brandSoft rounded-[14px]">
              <T x={11} y={5} w={162} h={17} lh={17} c="text-brand font-medium text-[12px]">{"Picked up"}</T>
            </B>
            <T x={747} y={22} w={236} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Samuel Nkurunziza"}</T>
            <B x={990} y={10} w={112} h={44} c="bg-white border border-line rounded-[10px]">
              <T x={1} y={12.5} w={110} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Sample"}</T>
            </B>
          </B>
          <T x={20} y={508} w={900} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Showing 7 of 128 shipments · Demonstration records"}</T>
        </B>
      </B>
    </>
  );
}
