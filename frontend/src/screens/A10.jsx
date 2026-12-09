import { B, T, I } from "../ui";

// A10 / Administrator · Driver deactivated  (Figma node 2:1474)
export const meta = { code: "A10", title: "Administrator · Driver deactivated", w: 1440, h: 1000, mobile: false };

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
        <T x={0} y={27} w={1100} h={46} lh={46} c="text-ink font-semibold text-[32px]">{"Eric Mugisha"}</T>
        <T x={0} y={81} w={1110} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Driver profile · DRV-014 · Joined 04 Nov 2026"}</T>
        <B x={962} y={20} w={158} h={44} to="A5" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={0} y={12.5} w={158} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Edit driver"}</T>
        </B>
        <B x={0} y={132} w={1144} h={168} c="bg-brandSoft rounded-[10px]">
          <T x={24} y={24} w={720} h={38} lh={38} c="text-ink font-normal text-[27px]">{"Eric Mugisha"}</T>
          <T x={24} y={78} w={800} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"eric@movesmart.example · +250 700 000 303"}</T>
          <B x={24} y={118} w={180} h={28} c="bg-okBg rounded-[14px]">
            <T x={12} y={5} w={156} h={17} lh={17} c="text-ok font-medium text-[12px]">{"Account active"}</T>
          </B>
          <B x={222} y={118} w={150} h={28} c="bg-brandSoft rounded-[14px]">
            <T x={12} y={5} w={126} h={17} lh={17} c="text-brand font-medium text-[12px]">{"Available"}</T>
          </B>
        </B>
        <B x={0} y={324} w={552} h={288} c="bg-white border border-line rounded-[10px]">
          <T x={24} y={22} w={504} h={29} lh={29} c="text-ink font-semibold text-[20px]">{"Vehicle & availability"}</T>
          <T x={24} y={81} w={504} h={115} lh={19} c="text-muted font-normal text-[13px]">{"Vehicle\nRAC 214 B · Delivery van\n\nCurrent hub\nKigali distribution…"}</T>
        </B>
        <B x={576} y={324} w={568} h={288} c="bg-white border border-line rounded-[10px]">
          <T x={24} y={22} w={520} h={29} lh={29} c="text-ink font-semibold text-[20px]">{"Delivery assignments"}</T>
          <T x={24} y={84} w={520} h={38} lh={38} c="text-ink font-normal text-[27px]">{"0 active assignments"}</T>
          <T x={24} y={144} w={520} h={44} lh={19} c="text-muted font-normal text-[13px]">{"This driver is available for a new delivery.\nDriver availability …"}</T>
        </B>
        <B x={0} y={636} w={1144} h={74} c="bg-brandSoft rounded-[10px]">
          <T x={22} y={25} w={1100} h={20} lh={19} c="text-ink font-medium text-[13px]">{"Deactivating an account blocks sign in. Resolve active assignment…"}</T>
        </B>
        <B x={0} y={748} w={182} h={44} to="A3" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={1} y={12.5} w={180} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Back to drivers"}</T>
        </B>
        <B x={902} y={748} w={220} h={44} to="A4" c="bg-brand hover:brightness-110 rounded-[8px] cursor-pointer">
          <T x={1} y={12.5} w={218} h={19} lh={19} c="text-white font-semibold text-[13px] text-center">{"Deactivate account"}</T>
        </B>
      </B>
    </>
  );
}
