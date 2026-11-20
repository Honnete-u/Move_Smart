import { B, T, I } from "../ui";

// A1 / Administrator · Staff accounts  (Figma node 2:66)
export const meta = { code: "A1", title: "Administrator · Staff accounts", w: 1440, h: 1000, mobile: false };

export default function Screen() {
  return (
    <>
      <B x={0} y={0} w={232} h={1000} c="bg-navy">
        <T x={24} y={28} w={196} h={35} lh={35} c="text-white font-bold text-[24px]">{"MoveSmart"}</T>
        <T x={24} y={84} w={190} h={15} lh={15} c="text-sideLabel font-semibold text-[10px]">{"ADMINISTRATION"}</T>
        <B x={12} y={128} w={208} h={44} to="A0" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Overview"}</T>
        </B>
        <B x={12} y={182} w={208} h={44} to="A1" c="bg-brand rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-white font-semibold text-[14px]">{"Staff accounts"}</T>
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
        <T x={0} y={27} w={1100} h={46} lh={46} c="text-ink font-semibold text-[32px]">{"Staff accounts"}</T>
        <T x={0} y={81} w={1110} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Manage authorized access across your operation."}</T>
        <B x={930} y={20} w={190} h={44} to="A2" c="bg-brand hover:brightness-110 rounded-[8px] cursor-pointer">
          <T x={0} y={12.5} w={190} h={19} lh={19} c="text-white font-semibold text-[13px] text-center">{"+ Add staff account"}</T>
        </B>
        <B x={0} y={132} w={268} h={96} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={15} w={232} h={41} lh={41} c="text-ink font-semibold text-[28px]">{"20"}</T>
          <T x={18} y={62} w={232} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Staff accounts"}</T>
        </B>
        <B x={292} y={132} w={268} h={96} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={15} w={232} h={41} lh={41} c="text-ink font-semibold text-[28px]">{"2"}</T>
          <T x={18} y={62} w={232} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Administrators"}</T>
        </B>
        <B x={584} y={132} w={268} h={96} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={15} w={232} h={41} lh={41} c="text-ink font-semibold text-[28px]">{"4"}</T>
          <T x={18} y={62} w={232} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Dispatchers"}</T>
        </B>
        <B x={876} y={132} w={268} h={96} c="bg-white border border-line rounded-[10px]">
          <T x={18} y={15} w={232} h={41} lh={41} c="text-ink font-semibold text-[28px]">{"14"}</T>
          <T x={18} y={62} w={232} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Drivers"}</T>
        </B>
        <B x={0} y={254} w={1144} h={472} c="bg-white border border-line rounded-[10px]">
          <T x={20} y={20} w={420} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Name / email"}</T>
          <T x={514} y={20} w={170} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Role"}</T>
          <T x={740} y={20} w={180} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Account"}</T>
          <T x={998} y={20} w={125} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Action"}</T>
          <T x={20} y={64} w={475} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"Aline Kayitesi"}</T>
          <T x={20} y={93} w={475} h={17} lh={17} c="text-muted font-medium text-[12px]">{"aline@movesmart.example"}</T>
          <T x={514} y={77} w={200} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Administrator"}</T>
          <B x={740} y={73} w={150} h={28} c="bg-okBg rounded-[14px]">
            <T x={12} y={5} w={126} h={17} lh={17} c="text-ok font-medium text-[12px]">{"Active"}</T>
          </B>
          <T x={998} y={79} w={126} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Sample"}</T>
          <T x={20} y={140} w={475} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"Diane Uwase"}</T>
          <T x={20} y={169} w={475} h={17} lh={17} c="text-muted font-medium text-[12px]">{"dispatcher@movesmart.example"}</T>
          <T x={514} y={153} w={200} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Dispatcher"}</T>
          <B x={740} y={149} w={150} h={28} c="bg-okBg rounded-[14px]">
            <T x={12} y={5} w={126} h={17} lh={17} c="text-ok font-medium text-[12px]">{"Active"}</T>
          </B>
          <T x={998} y={155} w={126} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Sample"}</T>
          <T x={20} y={216} w={475} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"Eric Mugisha"}</T>
          <T x={20} y={245} w={475} h={17} lh={17} c="text-muted font-medium text-[12px]">{"eric@movesmart.example"}</T>
          <T x={514} y={229} w={200} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Driver"}</T>
          <B x={740} y={225} w={150} h={28} c="bg-okBg rounded-[14px]">
            <T x={12} y={5} w={126} h={17} lh={17} c="text-ok font-medium text-[12px]">{"Active"}</T>
          </B>
          <T x={998} y={231} w={126} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Sample"}</T>
          <T x={20} y={292} w={475} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"Claire Mutesi"}</T>
          <T x={20} y={321} w={475} h={17} lh={17} c="text-muted font-medium text-[12px]">{"claire@movesmart.example"}</T>
          <T x={514} y={305} w={200} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Dispatcher"}</T>
          <B x={740} y={301} w={150} h={28} c="bg-okBg rounded-[14px]">
            <T x={12} y={5} w={126} h={17} lh={17} c="text-ok font-medium text-[12px]">{"Active"}</T>
          </B>
          <B x={998} y={293} w={104} h={44} to="A2" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
            <T x={1} y={12.5} w={102} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Edit"}</T>
          </B>
          <T x={20} y={368} w={475} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"Samuel Nkurunziza"}</T>
          <T x={20} y={397} w={475} h={17} lh={17} c="text-muted font-medium text-[12px]">{"samuel@movesmart.example"}</T>
          <T x={514} y={381} w={200} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Driver"}</T>
          <B x={740} y={377} w={150} h={28} c="bg-badBg rounded-[14px]">
            <T x={12} y={5} w={126} h={17} lh={17} c="text-bad font-medium text-[12px]">{"Inactive"}</T>
          </B>
          <T x={998} y={383} w={126} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Sample"}</T>
        </B>
        <T x={0} y={754} w={1144} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Showing 5 of 20 accounts · Only administrators can create, approv…"}</T>
      </B>
    </>
  );
}
