import { B, T, I } from "../ui";

// D0 / Dispatcher · Overview  (Figma node 2:22)
export const meta = { code: "D0", title: "Dispatcher · Overview", w: 1440, h: 1000, mobile: false };

export default function Screen() {
  return (
    <>
      <B x={0} y={0} w={232} h={1000} c="bg-navy">
        <T x={24} y={28} w={196} h={35} lh={35} c="text-white font-bold text-[24px]">{"MoveSmart"}</T>
        <T x={24} y={84} w={190} h={15} lh={15} c="text-sideLabel font-semibold text-[10px]">{"DISPATCH WORKSPACE"}</T>
        <B x={12} y={128} w={208} h={44} to="D0" c="bg-brand rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-white font-semibold text-[14px]">{"Overview"}</T>
        </B>
        <B x={12} y={182} w={208} h={44} to="D1" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Shipments"}</T>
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
        <T x={0} y={27} w={1100} h={46} lh={46} c="text-ink font-semibold text-[32px]">{"Operations overview"}</T>
        <T x={0} y={81} w={1110} h={20} lh={20} c="text-muted font-normal text-[14px]">{"A clear picture of today’s deliveries."}</T>
        <B x={958} y={20} w={166} h={44} to="D2" c="bg-brand hover:brightness-110 rounded-[8px] cursor-pointer">
          <T x={0} y={12.5} w={166} h={19} lh={19} c="text-white font-semibold text-[13px] text-center">{"+ Register parcel"}</T>
        </B>
        <B x={0} y={132} w={268} h={112} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={15} w={232} h={19} lh={19} c="text-ink font-medium text-[13px]">{"Total shipments"}</T>
          <T x={18} y={42} w={150} h={44} lh={44} c="text-ink font-semibold text-[36px]">{"128"}</T>
          <T x={18} y={87} w={232} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"Registered today"}</T>
        </B>
        <B x={292} y={132} w={268} h={112} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={15} w={232} h={19} lh={19} c="text-ink font-medium text-[13px]">{"Awaiting assignment"}</T>
          <T x={18} y={42} w={150} h={44} lh={44} c="text-ink font-semibold text-[36px]">{"18"}</T>
          <T x={18} y={87} w={232} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"Ready for a driver"}</T>
        </B>
        <B x={584} y={132} w={268} h={112} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={15} w={232} h={19} lh={19} c="text-ink font-medium text-[13px]">{"In transit"}</T>
          <T x={18} y={42} w={150} h={44} lh={44} c="text-ink font-semibold text-[36px]">{"22"}</T>
          <T x={18} y={87} w={232} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"Moving between hubs"}</T>
        </B>
        <B x={876} y={132} w={268} h={112} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={15} w={232} h={19} lh={19} c="text-ink font-medium text-[13px]">{"Out for delivery"}</T>
          <T x={18} y={42} w={150} h={44} lh={44} c="text-ink font-semibold text-[36px]">{"16"}</T>
          <T x={18} y={87} w={232} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"On the final stretch"}</T>
        </B>
        <B x={0} y={264} w={1144} h={68} c="bg-white border border-line rounded-[10px]">
          <T x={20} y={23} w={190} h={19} lh={19} c="text-ink font-medium text-[13px]">{"Delivered"}</T>
          <T x={219} y={18} w={56} h={30} lh={30} c="text-ink font-normal text-[21px]">{"46"}</T>
          <T x={302} y={23} w={190} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Delivery failed"}</T>
          <T x={501} y={18} w={56} h={30} lh={30} c="text-ink font-normal text-[21px]">{"3"}</T>
          <T x={584} y={23} w={190} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Available drivers"}</T>
          <T x={783} y={18} w={56} h={30} lh={30} c="text-ink font-normal text-[21px]">{"5"}</T>
          <T x={866} y={23} w={190} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Active assignments"}</T>
          <T x={1065} y={18} w={56} h={30} lh={30} c="text-ink font-normal text-[21px]">{"60"}</T>
        </B>
        <B x={0} y={356} w={754} h={430} c="bg-white border border-line rounded-[10px]">
          <T x={20} y={20} w={470} h={28} lh={28} c="text-ink font-semibold text-[19px]">{"Recent shipments"}</T>
          <B x={620} y={12} w={96} h={44} to="D1" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
            <T x={1} y={12.5} w={94} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"View all"}</T>
          </B>
          <B x={0} y={74} w={754} h={42} c="bg-white border border-line rounded-[10px]">
          </B>
          <T x={20} y={86} w={230} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"Tracking reference"}</T>
          <T x={266} y={86} w={220} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"Route"}</T>
          <T x={506} y={86} w={220} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"Status"}</T>
          <B x={0} y={116} w={754} h={60} to="D3" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
            <T x={20} y={19} w={240} h={19} lh={19} c="text-ink font-semibold text-[13px]">{"MS-7K9P-2X4M"}</T>
            <T x={266} y={19} w={232} h={19} lh={19} c="text-ink font-semibold text-[13px]">{"Kigali → Huye"}</T>
            <B x={506} y={16} w={216} h={28} c="bg-brandSoft rounded-[14px]">
              <T x={11} y={5} w={194} h={17} lh={17} c="text-brand font-medium text-[12px]">{"Registered"}</T>
            </B>
          </B>
          <B x={0} y={176} w={754} h={60} c="bg-white border border-line rounded-[10px]">
            <T x={20} y={19} w={240} h={19} lh={19} c="text-ink font-semibold text-[13px]">{"Sample"}</T>
            <T x={266} y={19} w={232} h={19} lh={19} c="text-ink font-semibold text-[13px]">{"Sample"}</T>
            <B x={506} y={16} w={216} h={28} c="bg-brandSoft rounded-[14px]">
              <T x={11} y={5} w={194} h={17} lh={17} c="text-brand font-medium text-[12px]">{"In transit"}</T>
            </B>
          </B>
          <B x={0} y={236} w={754} h={60} c="bg-white border border-line rounded-[10px]">
            <T x={20} y={19} w={240} h={19} lh={19} c="text-ink font-semibold text-[13px]">{"Sample"}</T>
            <T x={266} y={19} w={232} h={19} lh={19} c="text-ink font-semibold text-[13px]">{"Sample"}</T>
            <B x={506} y={16} w={216} h={28} c="bg-brandSoft rounded-[14px]">
              <T x={11} y={5} w={194} h={17} lh={17} c="text-brand font-medium text-[12px]">{"Out for delivery"}</T>
            </B>
          </B>
          <B x={0} y={296} w={754} h={60} c="bg-white border border-line rounded-[10px]">
            <T x={20} y={19} w={240} h={19} lh={19} c="text-ink font-semibold text-[13px]">{"Sample"}</T>
            <T x={266} y={19} w={232} h={19} lh={19} c="text-ink font-semibold text-[13px]">{"Sample"}</T>
            <B x={506} y={16} w={216} h={28} c="bg-okBg rounded-[14px]">
              <T x={11} y={5} w={194} h={17} lh={17} c="text-ok font-medium text-[12px]">{"Delivered"}</T>
            </B>
          </B>
          <B x={0} y={356} w={754} h={60} c="bg-white border border-line rounded-[10px]">
            <T x={20} y={19} w={240} h={19} lh={19} c="text-ink font-semibold text-[13px]">{"Sample"}</T>
            <T x={266} y={19} w={232} h={19} lh={19} c="text-ink font-semibold text-[13px]">{"Sample"}</T>
            <B x={506} y={16} w={216} h={28} c="bg-badBg rounded-[14px]">
              <T x={11} y={5} w={194} h={17} lh={17} c="text-bad font-medium text-[12px]">{"Delivery failed"}</T>
            </B>
          </B>
        </B>
        <B x={778} y={356} w={366} h={430} c="bg-white border border-line rounded-[10px]">
          <T x={20} y={20} w={330} h={28} lh={28} c="text-ink font-semibold text-[19px]">{"Driver availability"}</T>
          <B x={20} y={66} w={152} h={28} c="bg-brandSoft rounded-[14px]">
            <T x={11} y={5} w={130} h={17} lh={17} c="text-brand font-medium text-[12px]">{"5 available"}</T>
          </B>
          <T x={20} y={122} w={320} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Eric Mugisha"}</T>
          <T x={20} y={149} w={320} h={17} lh={17} c="text-muted font-medium text-[12px]">{"RAC 214 B · Kigali hub"}</T>
          <T x={20} y={199} w={320} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Aline Mukamana"}</T>
          <T x={20} y={226} w={320} h={17} lh={17} c="text-muted font-medium text-[12px]">{"RAB 589 D · Kigali hub"}</T>
          <T x={20} y={276} w={320} h={20} lh={20} c="text-muted font-normal text-[14px]">{"David Ndayisenga"}</T>
          <T x={20} y={303} w={320} h={17} lh={17} c="text-muted font-medium text-[12px]">{"RAE 702 C · Muhanga"}</T>
          <B x={20} y={356} w={306} h={44} to="D4" c="bg-brand hover:brightness-110 rounded-[8px] cursor-pointer">
            <T x={0} y={12.5} w={306} h={19} lh={19} c="text-white font-semibold text-[13px] text-center">{"Assign a shipment"}</T>
          </B>
        </B>
        <T x={0} y={812} w={1144} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Today’s activity · 18 Nov 2026 · All locations"}</T>
      </B>
    </>
  );
}
