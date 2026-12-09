import { B, T, I } from "../ui";

// A11 / Administrator · Settings saved  (Figma node 2:1823)
export const meta = { code: "A11", title: "Administrator · Settings saved", w: 1440, h: 1000, mobile: false };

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
        <B x={12} y={398} w={208} h={44} to="A7" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Activity & audit"}</T>
        </B>
        <B x={12} y={452} w={208} h={44} to="A8" c="bg-brand rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-white font-semibold text-[14px]">{"Settings"}</T>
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
        <T x={0} y={27} w={1100} h={46} lh={46} c="text-ink font-semibold text-[32px]">{"Application settings"}</T>
        <T x={0} y={81} w={1110} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Manage company details, parcel categories and service defaults."}</T>
        <B x={0} y={132} w={552} h={382} c="bg-white border border-line rounded-[10px]">
          <T x={22} y={20} w={508} h={28} lh={28} c="text-ink font-semibold text-[19px]">{"Company & delivery defaults"}</T>
          <T x={22} y={78} w={508} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Company name"}</T>
          <I x={22} y={102} w={508} h={46} px={14} r={10} c="text-ink" v={"MoveSmart Logistics"}/>
          <T x={22} y={178} w={242} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Service area"}</T>
          <I x={22} y={202} w={242} h={46} px={14} r={10} c="text-ink" v={"Rwanda"}/>
          <T x={286} y={178} w={244} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Default priority"}</T>
          <I x={286} y={202} w={244} h={46} px={14} r={10} c="text-ink" v={"Standard"}/>
          <T x={22} y={278} w={508} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Time zone"}</T>
          <I x={22} y={302} w={508} h={46} px={14} r={10} c="text-ink" v={"Africa / Kigali (UTC+02:00)"}/>
        </B>
        <B x={576} y={132} w={568} h={382} c="bg-white border border-line rounded-[10px]">
          <T x={22} y={20} w={524} h={28} lh={28} c="text-ink font-semibold text-[19px]">{"Parcel categories"}</T>
          <T x={22} y={82} w={380} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Documents & books"}</T>
          <T x={426} y={82} w={120} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Active"}</T>
          <T x={22} y={140} w={380} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Electronics"}</T>
          <T x={426} y={140} w={120} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Active"}</T>
          <T x={22} y={198} w={380} h={20} lh={20} c="text-muted font-normal text-[14px]">{"General goods"}</T>
          <T x={426} y={198} w={120} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Active"}</T>
          <T x={22} y={256} w={380} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Fragile items"}</T>
          <T x={426} y={256} w={120} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Active"}</T>
          <B x={22} y={310} w={502} h={44} to="A8" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
            <T x={1} y={12.5} w={500} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Back to settings"}</T>
          </B>
        </B>
        <B x={0} y={538} w={1144} h={158} c="bg-brandSoft rounded-[10px]">
          <T x={22} y={20} w={1100} h={28} lh={28} c="text-brand font-semibold text-[19px]">{"Public tracking privacy"}</T>
          <T x={22} y={65} w={1100} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Always hidden: phone numbers, full residential addresses, delivery instructions and internal notes."}</T>
          <T x={22} y={104} w={1100} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Customers can see only general origin, destination, delivery status and milestone times."}</T>
        </B>
        <B x={0} y={744} w={1144} h={64} c="bg-okBg rounded-[10px]">
          <T x={20} y={22} w={1104} h={20} lh={20} c="text-ink font-normal text-[14px]">{"Settings saved. “Fragile items” is now an active parcel category."}</T>
        </B>
      </B>
    </>
  );
}
