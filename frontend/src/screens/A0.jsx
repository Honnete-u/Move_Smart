import { B, T, I } from "../ui";

// A0 / Administrator · Overview  (Figma node 2:62)
export const meta = { code: "A0", title: "Administrator · Overview", w: 1440, h: 1000, mobile: false };

export default function Screen() {
  return (
    <>
      <B x={0} y={0} w={232} h={1000} c="bg-navy">
        <T x={24} y={28} w={196} h={35} lh={35} c="text-white font-bold text-[24px]">{"MoveSmart"}</T>
        <T x={24} y={84} w={190} h={15} lh={15} c="text-sideLabel font-semibold text-[10px]">{"ADMINISTRATION"}</T>
        <B x={12} y={128} w={208} h={44} to="A0" c="bg-brand rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-white font-semibold text-[14px]">{"Overview"}</T>
        </B>
        <B x={12} y={182} w={208} h={44} to="A1" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Staff accounts"}</T>
        </B>
        <B x={12} y={236} w={208} h={44} to="A3" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Drivers"}</T>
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
        <T x={0} y={27} w={1100} h={46} lh={46} c="text-ink font-semibold text-[32px]">{"Company overview"}</T>
        <T x={0} y={81} w={1110} h={20} lh={20} c="text-muted font-normal text-[14px]">{"People, parcels and performance in one place."}</T>
        <B x={948} y={20} w={172} h={44} to="A6" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={0} y={12.5} w={172} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"View reports"}</T>
        </B>
        <B x={0} y={132} w={268} h={112} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={16} w={232} h={19} lh={19} c="text-ink font-medium text-[13px]">{"Today’s shipments"}</T>
          <T x={18} y={44} w={232} h={44} lh={44} c="text-ink font-semibold text-[36px]">{"128"}</T>
          <T x={18} y={90} w={232} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"All locations"}</T>
        </B>
        <B x={292} y={132} w={268} h={112} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={16} w={232} h={19} lh={19} c="text-ink font-medium text-[13px]">{"Delivered today"}</T>
          <T x={18} y={44} w={232} h={44} lh={44} c="text-ink font-semibold text-[36px]">{"46"}</T>
          <T x={18} y={90} w={232} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"35.9% completion"}</T>
        </B>
        <B x={584} y={132} w={268} h={112} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={16} w={232} h={19} lh={19} c="text-ink font-medium text-[13px]">{"Awaiting delivery"}</T>
          <T x={18} y={44} w={232} h={44} lh={44} c="text-ink font-semibold text-[36px]">{"78"}</T>
          <T x={18} y={90} w={232} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"Non-terminal shipments"}</T>
        </B>
        <B x={876} y={132} w={268} h={112} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={16} w={232} h={19} lh={19} c="text-ink font-medium text-[13px]">{"Staff accounts"}</T>
          <T x={18} y={44} w={232} h={44} lh={44} c="text-ink font-semibold text-[36px]">{"20"}</T>
          <T x={18} y={90} w={232} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"2 admin · 4 dispatch · 14 drivers"}</T>
        </B>
        <B x={0} y={268} w={744} h={354} c="bg-white border border-line rounded-[10px]">
          <T x={24} y={20} w={696} h={29} lh={29} c="text-ink font-semibold text-[20px]">{"Daily shipment activity"}</T>
          <T x={24} y={58} w={696} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Registered shipments · 12–18 Nov 2026"}</T>
          <T x={41} y={146.6} w={82} h={17} lh={17} c="text-muted font-medium text-[12px]">{"84"}</T>
          <B x={46} y={174.6} w={66} h={113.4} c="">
          </B>
          <T x={43} y={312} w={84} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"12 Nov"}</T>
          <T x={133} y={130.4} w={82} h={17} lh={17} c="text-muted font-medium text-[12px]">{"96"}</T>
          <B x={138} y={158.4} w={66} h={129.6} c="">
          </B>
          <T x={135} y={312} w={84} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"13 Nov"}</T>
          <T x={225} y={122.3} w={82} h={17} lh={17} c="text-muted font-medium text-[12px]">{"102"}</T>
          <B x={230} y={150.3} w={66} h={137.7} c="">
          </B>
          <T x={227} y={312} w={84} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"14 Nov"}</T>
          <T x={317} y={141.2} w={82} h={17} lh={17} c="text-muted font-medium text-[12px]">{"88"}</T>
          <B x={322} y={169.2} w={66} h={118.8} c="">
          </B>
          <T x={319} y={312} w={84} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"15 Nov"}</T>
          <T x={409} y={98} w={82} h={17} lh={17} c="text-muted font-medium text-[12px]">{"120"}</T>
          <B x={414} y={126} w={66} h={162} c="">
          </B>
          <T x={411} y={312} w={84} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"16 Nov"}</T>
          <T x={501} y={106.1} w={82} h={17} lh={17} c="text-muted font-medium text-[12px]">{"114"}</T>
          <B x={506} y={134.1} w={66} h={153.9} c="">
          </B>
          <T x={503} y={312} w={84} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"17 Nov"}</T>
          <T x={593} y={87.2} w={82} h={17} lh={17} c="text-muted font-medium text-[12px]">{"128"}</T>
          <B x={598} y={115.2} w={66} h={172.8} c="">
          </B>
          <T x={595} y={312} w={84} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"18 Nov"}</T>
        </B>
        <B x={768} y={268} w={376} h={354} c="bg-white border border-line rounded-[10px]">
          <T x={22} y={22} w={332} h={76} lh={38} c="text-ink font-normal text-[27px]">{"Keep the operation\nmoving forward."}</T>
          <B x={22} y={141} w={308} h={44} to="A1" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
            <T x={0} y={12.5} w={308} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Manage staff accounts"}</T>
          </B>
          <B x={22} y={203} w={310} h={44} to="A3" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
            <T x={1} y={12.5} w={308} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Manage drivers"}</T>
          </B>
          <B x={22} y={265} w={310} h={44} to="A7" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
            <T x={1} y={12.5} w={308} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Review audit activity"}</T>
          </B>
        </B>
        <B x={0} y={646} w={1144} h={146} c="bg-white border border-line rounded-[10px]">
          <T x={22} y={20} w={1100} h={28} lh={28} c="text-ink font-semibold text-[19px]">{"Operational health · Today"}</T>
          <T x={22} y={66} w={254} h={38} lh={38} c="text-ink font-normal text-[27px]">{"18"}</T>
          <T x={22} y={108} w={254} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Awaiting assignment"}</T>
          <T x={302} y={66} w={254} h={38} lh={38} c="text-ink font-normal text-[27px]">{"60"}</T>
          <T x={302} y={108} w={254} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Active assignments"}</T>
          <T x={582} y={66} w={254} h={38} lh={38} c="text-ink font-normal text-[27px]">{"3"}</T>
          <T x={582} y={108} w={254} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Failed deliveries"}</T>
          <T x={862} y={66} w={254} h={38} lh={38} c="text-ink font-normal text-[27px]">{"1"}</T>
          <T x={862} y={108} w={254} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Cancelled shipment"}</T>
        </B>
      </B>
    </>
  );
}
