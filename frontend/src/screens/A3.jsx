import { B, T, I } from "../ui";

// A3 / Administrator · Drivers  (Figma node 2:74)
export const meta = { code: "A3", title: "Administrator · Drivers", w: 1440, h: 1000, mobile: false };

export default function Screen() {
  return (
    <>
      <B x={0} y={0} w={232} h={1000} c="bg-navy">
        <T x={24} y={28} w={196} h={35} lh={35} c="text-white font-bold text-[24px]">{"MoveSmart"}</T>
        <T x={24} y={84} w={190} h={15} lh={15} c="text-sideLabel font-semibold text-[10px]">{"ADMINISTRATION"}</T>
        <B x={12} y={128} w={208} h={44} to="A0" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Overview"}</T>
        </B>
        <B x={12} y={182} w={208} h={44} to="A1" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Staff accounts"}</T>
        </B>
        <B x={12} y={236} w={208} h={44} to="A3" c="bg-brand rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-white font-semibold text-[14px]">{"Drivers"}</T>
        </B>
        <B x={12} y={290} w={208} h={44} to="A13" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Shipments"}</T>
        </B>
        <B x={12} y={344} w={208} h={44} to="A6" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Reports & analytics"}</T>
        </B>
        <B x={12} y={398} w={208} h={44} to="A7" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Activity & audit"}</T>
        </B>
        <B x={12} y={452} w={208} h={44} to="A8" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Settings"}</T>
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
        <T x={32} y={29} w={620} h={19} lh={19} c="text-ink font-medium text-[13px]">{"MoveSmart / Administration"}</T>
        <T x={808} y={29} w={180} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Wed, 18 Nov 2026"}</T>
        <B x={1000} y={18} w={184} h={44} to="A9" c="bg-brandSoft rounded-[8px] cursor-pointer">
          <T x={12} y={13} w={162} h={17} lh={17} c="text-brand font-semibold text-[12px]">{"Aline · Administrator"}</T>
        </B>
      </B>
      <B x={264} y={112} w={1144} h={856} c="">
        <T x={0} y={0} w={800} h={15} lh={15} c="text-brand font-semibold text-[10px]">{"ADMINISTRATION"}</T>
        <T x={0} y={27} w={1100} h={46} lh={46} c="text-ink font-semibold text-[32px]">{"Driver management"}</T>
        <T x={0} y={81} w={1110} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Availability and account access are managed separately."}</T>
        <B x={948} y={20} w={172} h={44} to="A5" c="bg-brand hover:brightness-110 rounded-[8px] cursor-pointer">
          <T x={0} y={12.5} w={172} h={19} lh={19} c="text-white font-semibold text-[13px] text-center">{"+ Register driver"}</T>
        </B>
        <B x={0} y={132} w={268} h={98} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={17} w={232} h={19} lh={19} c="text-ink font-medium text-[13px]">{"Available"}</T>
          <T x={18} y={44} w={232} h={39} lh={39} c="text-ink font-semibold text-[27px]">{"5"}</T>
        </B>
        <B x={292} y={132} w={268} h={98} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={17} w={232} h={19} lh={19} c="text-ink font-medium text-[13px]">{"Assigned"}</T>
          <T x={18} y={44} w={232} h={39} lh={39} c="text-ink font-semibold text-[27px]">{"2"}</T>
        </B>
        <B x={584} y={132} w={268} h={98} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={17} w={232} h={19} lh={19} c="text-ink font-medium text-[13px]">{"On delivery"}</T>
          <T x={18} y={44} w={232} h={39} lh={39} c="text-ink font-semibold text-[27px]">{"6"}</T>
        </B>
        <B x={876} y={132} w={268} h={98} c="bg-badBg rounded-[10px]">
          <T x={18} y={17} w={232} h={19} lh={19} c="text-ink font-medium text-[13px]">{"Unavailable"}</T>
          <T x={18} y={44} w={232} h={39} lh={39} c="text-ink font-semibold text-[27px]">{"1"}</T>
        </B>
        <B x={0} y={254} w={1144} h={530} c="bg-white border border-line rounded-[10px]">
          <T x={20} y={20} w={260} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Driver"}</T>
          <T x={330} y={20} w={260} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Vehicle"}</T>
          <T x={590} y={20} w={260} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Availability"}</T>
          <T x={806} y={20} w={260} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Account"}</T>
          <T x={998} y={20} w={134} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Action"}</T>
          <T x={20} y={85} w={300} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Eric Mugisha"}</T>
          <T x={330} y={85} w={242} h={19} lh={19} c="text-muted font-normal text-[13px]">{"RAC 214 B · Van"}</T>
          <B x={590} y={79} w={184} h={28} c="bg-brandSoft rounded-[14px]">
            <T x={12} y={5} w={160} h={17} lh={17} c="text-brand font-medium text-[12px]">{"Available"}</T>
          </B>
          <T x={806} y={85} w={170} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Active"}</T>
          <B x={998} y={72} w={104} h={44} to="A4" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
            <T x={1} y={12.5} w={102} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"View driver"}</T>
          </B>
          <T x={20} y={154} w={300} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Aline Mukamana"}</T>
          <T x={330} y={154} w={242} h={19} lh={19} c="text-muted font-normal text-[13px]">{"RAB 589 D · Van"}</T>
          <B x={590} y={148} w={184} h={28} c="bg-brandSoft rounded-[14px]">
            <T x={12} y={5} w={160} h={17} lh={17} c="text-brand font-medium text-[12px]">{"Available"}</T>
          </B>
          <T x={806} y={154} w={170} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Active"}</T>
          <T x={998} y={155} w={126} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Sample"}</T>
          <T x={20} y={223} w={300} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Grace Irakoze"}</T>
          <T x={330} y={223} w={242} h={19} lh={19} c="text-muted font-normal text-[13px]">{"RAD 302 A · Van"}</T>
          <B x={590} y={217} w={184} h={28} c="bg-brandSoft rounded-[14px]">
            <T x={12} y={5} w={160} h={17} lh={17} c="text-brand font-medium text-[12px]">{"On delivery"}</T>
          </B>
          <T x={806} y={223} w={170} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Active"}</T>
          <T x={998} y={224} w={126} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Sample"}</T>
          <T x={20} y={292} w={300} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Patrick Niyonsaba"}</T>
          <T x={330} y={292} w={242} h={19} lh={19} c="text-muted font-normal text-[13px]">{"RAC 841 D · Van"}</T>
          <B x={590} y={286} w={184} h={28} c="bg-brandSoft rounded-[14px]">
            <T x={12} y={5} w={160} h={17} lh={17} c="text-brand font-medium text-[12px]">{"On delivery"}</T>
          </B>
          <T x={806} y={292} w={170} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Active"}</T>
          <T x={998} y={293} w={126} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Sample"}</T>
          <T x={20} y={361} w={300} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Alice Uwera"}</T>
          <T x={330} y={361} w={242} h={19} lh={19} c="text-muted font-normal text-[13px]">{"RAF 452 B · Motorcycle"}</T>
          <B x={590} y={355} w={184} h={28} c="bg-brandSoft rounded-[14px]">
            <T x={12} y={5} w={160} h={17} lh={17} c="text-brand font-medium text-[12px]">{"Assigned"}</T>
          </B>
          <T x={806} y={361} w={170} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Active"}</T>
          <T x={998} y={362} w={126} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Sample"}</T>
          <T x={20} y={430} w={300} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Samuel Nkurunziza"}</T>
          <T x={330} y={430} w={242} h={19} lh={19} c="text-muted font-normal text-[13px]">{"RAE 118 C · Van"}</T>
          <B x={590} y={424} w={184} h={28} c="bg-badBg rounded-[14px]">
            <T x={12} y={5} w={160} h={17} lh={17} c="text-bad font-medium text-[12px]">{"Unavailable"}</T>
          </B>
          <T x={806} y={430} w={170} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Inactive"}</T>
          <T x={998} y={431} w={126} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Sample"}</T>
        </B>
        <T x={0} y={812} w={1144} h={17} lh={19} c="text-muted font-normal text-[13px]">{"Showing 6 of 14 drivers · Availability does not change the status…"}</T>
      </B>
    </>
  );
}
