import { B, T, I } from "../ui";

// A5 / Administrator · Driver editor  (Figma node 2:82)
export const meta = { code: "A5", title: "Administrator · Driver editor", w: 1440, h: 1000, mobile: false };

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
        <T x={0} y={27} w={1100} h={46} lh={46} c="text-ink font-semibold text-[32px]">{"Driver details"}</T>
        <T x={0} y={81} w={1110} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Register or update a driver and their assigned vehicle."}</T>
        <B x={0} y={132} w={1144} h={540} c="bg-white border border-line rounded-[10px]">
          <T x={24} y={22} w={1096} h={30} lh={30} c="text-ink font-normal text-[21px]">{"Driver & account information"}</T>
          <T x={24} y={84} w={532} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Full name *"}</T>
          <I x={24} y={108} w={532} h={46} px={14} r={10} c="text-ink" v={"Eric Mugisha"}/>
          <T x={588} y={84} w={532} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Phone number *"}</T>
          <I x={588} y={108} w={532} h={46} px={14} r={10} c="text-ink" v={"+250 700 000 303"}/>
          <T x={24} y={188} w={532} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Work email *"}</T>
          <I x={24} y={212} w={532} h={46} px={14} r={10} c="text-muted" v={"eric@movesmart.example"}/>
          <T x={588} y={188} w={532} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Vehicle registration"}</T>
          <I x={588} y={212} w={532} h={46} px={14} r={10} c="text-ink" v={"RAC 214 B"}/>
          <T x={24} y={292} w={532} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Vehicle type"}</T>
          <I x={24} y={316} w={532} h={46} px={14} r={10} c="text-ink" v={"Delivery van"}/>
          <T x={588} y={292} w={532} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Availability *"}</T>
          <I x={588} y={316} w={532} h={46} px={14} r={10} c="text-ink" v={"Available"}/>
          <T x={24} y={396} w={532} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Account access *"}</T>
          <I x={24} y={420} w={532} h={46} px={14} r={10} c="text-ink" v={"Active"}/>
          <T x={588} y={396} w={532} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Temporary password (new account)"}</T>
          <I x={588} y={420} w={532} h={46} px={14} r={10} c="text-muted" v={"••••••••••••"}/>
        </B>
        <T x={0} y={704} w={1144} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Prefilled example · A new driver account requires administrator a…"}</T>
        <B x={0} y={758} w={138} h={44} to="A3" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={1} y={12.5} w={136} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Cancel"}</T>
        </B>
        <B x={940} y={758} w={180} h={44} to="A4" c="bg-brand hover:brightness-110 rounded-[8px] cursor-pointer">
          <T x={0} y={12.5} w={180} h={19} lh={19} c="text-white font-semibold text-[13px] text-center">{"Save driver"}</T>
        </B>
      </B>
    </>
  );
}
