import { B, T, I } from "../ui";

// A7 / Administrator · Audit activity  (Figma node 2:90)
export const meta = { code: "A7", title: "Administrator · Audit activity", w: 1440, h: 1000, mobile: false };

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
        <B x={12} y={344} w={208} h={44} to="A6" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Reports & analytics"}</T>
        </B>
        <B x={12} y={398} w={208} h={44} to="A7" c="bg-brand rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-white font-semibold text-[14px]">{"Activity & audit"}</T>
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
        <T x={0} y={27} w={1100} h={46} lh={46} c="text-ink font-semibold text-[32px]">{"Activity & audit log"}</T>
        <T x={0} y={81} w={1110} h={20} lh={20} c="text-muted font-normal text-[14px]">{"An accountable record of important operational changes."}</T>
        <B x={0} y={132} w={1144} h={66} c="bg-white border border-line rounded-[10px]">
          <T x={20} y={24} w={360} h={20} lh={20} c="text-ink font-normal text-[14px]">{"Date: 18 Nov 2026"}</T>
          <T x={402} y={24} w={360} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Actor: All authorized users"}</T>
          <T x={804} y={24} w={310} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Event: All changes"}</T>
        </B>
        <B x={0} y={222} w={1144} h={540} c="bg-white border border-line rounded-[10px]">
          <T x={20} y={20} w={120} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Time"}</T>
          <T x={145} y={20} w={215} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Actor"}</T>
          <T x={370} y={20} w={270} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Reference"}</T>
          <T x={650} y={20} w={470} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Change"}</T>
          <T x={20} y={70} w={120} h={19} lh={19} c="text-muted font-normal text-[13px]">{"14:45"}</T>
          <T x={145} y={70} w={215} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Diane Uwase"}</T>
          <T x={370} y={70} w={270} h={19} lh={19} c="text-ink font-medium text-[13px]">{"MS-7K9P-2X4M"}</T>
          <T x={650} y={70} w={470} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Delivery failed → Assigned (retry)"}</T>
          <T x={20} y={125} w={120} h={19} lh={19} c="text-muted font-normal text-[13px]">{"14:35"}</T>
          <T x={145} y={125} w={215} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Eric Mugisha"}</T>
          <T x={370} y={125} w={270} h={19} lh={19} c="text-ink font-medium text-[13px]">{"MS-7K9P-2X4M"}</T>
          <T x={650} y={125} w={470} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Out for delivery → Delivery failed"}</T>
          <T x={20} y={180} w={120} h={19} lh={19} c="text-muted font-normal text-[13px]">{"13:50"}</T>
          <T x={145} y={180} w={215} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Eric Mugisha"}</T>
          <T x={370} y={180} w={270} h={19} lh={19} c="text-ink font-medium text-[13px]">{"MS-7K9P-2X4M"}</T>
          <T x={650} y={180} w={470} h={19} lh={19} c="text-muted font-normal text-[13px]">{"In transit → Out for delivery"}</T>
          <T x={20} y={235} w={120} h={19} lh={19} c="text-muted font-normal text-[13px]">{"10:20"}</T>
          <T x={145} y={235} w={215} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Eric Mugisha"}</T>
          <T x={370} y={235} w={270} h={19} lh={19} c="text-ink font-medium text-[13px]">{"MS-7K9P-2X4M"}</T>
          <T x={650} y={235} w={470} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Picked up → In transit"}</T>
          <T x={20} y={290} w={120} h={19} lh={19} c="text-muted font-normal text-[13px]">{"09:15"}</T>
          <T x={145} y={290} w={215} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Eric Mugisha"}</T>
          <T x={370} y={290} w={270} h={19} lh={19} c="text-ink font-medium text-[13px]">{"MS-7K9P-2X4M"}</T>
          <T x={650} y={290} w={470} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Assigned → Picked up"}</T>
          <T x={20} y={345} w={120} h={19} lh={19} c="text-muted font-normal text-[13px]">{"09:05"}</T>
          <T x={145} y={345} w={215} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Aline Kayitesi"}</T>
          <T x={370} y={345} w={270} h={19} lh={19} c="text-muted font-semibold text-[13px]">{"DRV-014"}</T>
          <T x={650} y={345} w={470} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Driver account deactivated (demo)"}</T>
          <T x={20} y={400} w={120} h={19} lh={19} c="text-muted font-normal text-[13px]">{"08:40"}</T>
          <T x={145} y={400} w={215} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Diane Uwase"}</T>
          <T x={370} y={400} w={270} h={19} lh={19} c="text-ink font-medium text-[13px]">{"MS-7K9P-2X4M"}</T>
          <T x={650} y={400} w={470} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Registered → Assigned"}</T>
          <T x={20} y={455} w={120} h={19} lh={19} c="text-muted font-normal text-[13px]">{"08:30"}</T>
          <T x={145} y={455} w={215} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Diane Uwase"}</T>
          <T x={370} y={455} w={270} h={19} lh={19} c="text-ink font-medium text-[13px]">{"MS-7K9P-2X4M"}</T>
          <T x={650} y={455} w={470} h={19} lh={19} c="text-muted font-normal text-[13px]">{"— → Registered"}</T>
        </B>
        <T x={0} y={792} w={1144} h={17} lh={19} c="text-muted font-normal text-[13px]">{"Illustrative audit events across alternate demo branches · Staff …"}</T>
      </B>
    </>
  );
}
