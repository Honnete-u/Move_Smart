import { B, T, I } from "../ui";

// A6D / Administrator · Daily report  (Figma node 2:1653)
export const meta = { code: "A6D", title: "Administrator · Daily report", w: 1440, h: 1000, mobile: false };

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
        <B x={12} y={236} w={208} h={44} to="A3" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Drivers"}</T>
        </B>
        <B x={12} y={290} w={208} h={44} to="A13" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Shipments"}</T>
        </B>
        <B x={12} y={344} w={208} h={44} to="A6" c="bg-brand rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-white font-semibold text-[14px]">{"Reports & analytics"}</T>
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
        <T x={0} y={27} w={1100} h={46} lh={46} c="text-ink font-semibold text-[32px]">{"Reports & analytics"}</T>
        <T x={0} y={81} w={1110} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Understand shipment activity and delivery performance."}</T>
        <B x={0} y={132} w={1144} h={66} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={12} w={165} h={15} lh={15} c="text-brand font-semibold text-[10px]">{"DATE RANGE"}</T>
          <T x={18} y={32} w={660} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"12 Nov 2026 — 18 Nov 2026"}</T>
          <B x={944} y={11} w={160} h={44} to="A6" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
            <T x={1} y={12.5} w={158} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"This week"}</T>
          </B>
        </B>
        <B x={0} y={222} w={268} h={112} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={16} w={232} h={19} lh={19} c="text-ink font-medium text-[13px]">{"Registered"}</T>
          <T x={18} y={44} w={232} h={44} lh={44} c="text-ink font-semibold text-[36px]">{"732"}</T>
          <T x={18} y={90} w={232} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"Selected week"}</T>
        </B>
        <B x={292} y={222} w={268} h={112} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={16} w={232} h={19} lh={19} c="text-ink font-medium text-[13px]">{"Delivered"}</T>
          <T x={18} y={44} w={232} h={44} lh={44} c="text-ink font-semibold text-[36px]">{"642"}</T>
          <T x={18} y={90} w={232} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"Selected week"}</T>
        </B>
        <B x={584} y={222} w={268} h={112} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={16} w={232} h={19} lh={19} c="text-ink font-medium text-[13px]">{"Completion rate"}</T>
          <T x={18} y={44} w={232} h={44} lh={44} c="text-ink font-semibold text-[36px]">{"87.7%"}</T>
          <T x={18} y={90} w={232} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"Delivered ÷ registered"}</T>
        </B>
        <B x={876} y={222} w={268} h={112} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={16} w={232} h={19} lh={19} c="text-ink font-medium text-[13px]">{"Pending / failed"}</T>
          <T x={18} y={44} w={232} h={44} lh={44} c="text-ink font-semibold text-[36px]">{"78 / 9"}</T>
          <T x={18} y={90} w={232} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"3 cancelled"}</T>
        </B>
        <B x={0} y={358} w={692} h={414} c="bg-white border border-line rounded-[10px]">
          <T x={24} y={20} w={644} h={29} lh={29} c="text-ink font-semibold text-[20px]">{"Daily shipment activity"}</T>
          <T x={24} y={58} w={644} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Registered shipments · 12–18 Nov 2026"}</T>
          <T x={41} y={206.6} w={74.5714} h={17} lh={17} c="text-muted font-medium text-[12px]">{"84"}</T>
          <B x={46} y={234.6} w={58.5714} h={113.4} c="">
          </B>
          <T x={43} y={372} w={76.5714} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"12 Nov"}</T>
          <T x={125.571} y={190.4} w={74.5714} h={17} lh={17} c="text-muted font-medium text-[12px]">{"96"}</T>
          <B x={130.571} y={218.4} w={58.5714} h={129.6} c="">
          </B>
          <T x={127.571} y={372} w={76.5714} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"13 Nov"}</T>
          <T x={210.143} y={182.3} w={74.5714} h={17} lh={17} c="text-muted font-medium text-[12px]">{"102"}</T>
          <B x={215.143} y={210.3} w={58.5714} h={137.7} c="">
          </B>
          <T x={212.143} y={372} w={76.5714} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"14 Nov"}</T>
          <T x={294.714} y={201.2} w={74.5714} h={17} lh={17} c="text-muted font-medium text-[12px]">{"88"}</T>
          <B x={299.714} y={229.2} w={58.5714} h={118.8} c="">
          </B>
          <T x={296.714} y={372} w={76.5714} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"15 Nov"}</T>
          <T x={379.286} y={158} w={74.5714} h={17} lh={17} c="text-muted font-medium text-[12px]">{"120"}</T>
          <B x={384.286} y={186} w={58.5714} h={162} c="">
          </B>
          <T x={381.286} y={372} w={76.5714} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"16 Nov"}</T>
          <T x={463.857} y={166.1} w={74.5714} h={17} lh={17} c="text-muted font-medium text-[12px]">{"114"}</T>
          <B x={468.857} y={194.1} w={58.5714} h={153.9} c="">
          </B>
          <T x={465.857} y={372} w={76.5714} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"17 Nov"}</T>
          <T x={548.429} y={147.2} w={74.5714} h={17} lh={17} c="text-muted font-medium text-[12px]">{"128"}</T>
          <B x={553.429} y={175.2} w={58.5714} h={172.8} c="">
          </B>
          <T x={550.429} y={372} w={76.5714} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"18 Nov"}</T>
        </B>
        <B x={716} y={358} w={428} h={414} c="bg-white border border-line rounded-[10px]">
          <T x={22} y={20} w={384} h={28} lh={28} c="text-ink font-semibold text-[19px]">{"Shipments by destination"}</T>
          <T x={22} y={83} w={300} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Kigali"}</T>
          <T x={340} y={83} w={66} h={19} lh={19} c="text-muted font-normal text-[13px]">{"242"}</T>
          <B x={22} y={112} w={384} h={8} c="">
          </B>
          <T x={22} y={144} w={300} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Huye"}</T>
          <T x={340} y={144} w={66} h={19} lh={19} c="text-muted font-normal text-[13px]">{"176"}</T>
          <B x={22} y={173} w={279.273} h={8} c="">
          </B>
          <T x={22} y={205} w={300} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Musanze"}</T>
          <T x={340} y={205} w={66} h={19} lh={19} c="text-muted font-normal text-[13px]">{"134"}</T>
          <B x={22} y={234} w={212.628} h={8} c="">
          </B>
          <T x={22} y={266} w={300} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Rubavu"}</T>
          <T x={340} y={266} w={66} h={19} lh={19} c="text-muted font-normal text-[13px]">{"106"}</T>
          <B x={22} y={295} w={168.198} h={8} c="">
          </B>
          <T x={22} y={327} w={300} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Other destinations"}</T>
          <T x={340} y={327} w={66} h={19} lh={19} c="text-muted font-normal text-[13px]">{"74"}</T>
          <B x={22} y={356} w={117.421} h={8} c="">
          </B>
        </B>
        <T x={0} y={804} w={1144} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Deliveries by driver: Eric 118 · Grace 141 · Patrick 126 · Other …"}</T>
      </B>
    </>
  );
}
