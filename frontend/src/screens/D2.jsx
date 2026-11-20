import { B, T, I } from "../ui";

// D2 / Dispatcher · Register parcel  (Figma node 2:30)
export const meta = { code: "D2", title: "Dispatcher · Register parcel", w: 1440, h: 1000, mobile: false };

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
        <T x={0} y={27} w={1100} h={46} lh={46} c="text-ink font-semibold text-[32px]">{"Register a parcel"}</T>
        <T x={0} y={81} w={1110} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Create a shipment. A unique reference is generated on registration."}</T>
        <B x={948} y={20} w={178} h={44} to="D1" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={1} y={12.5} w={176} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Back to shipments"}</T>
        </B>
        <B x={0} y={132} w={560} h={256} c="bg-white border border-line rounded-[10px]">
          <T x={20} y={18} w={520} h={26} lh={26} c="text-ink font-medium text-[18px]">{"01 / Sender & pickup"}</T>
          <T x={20} y={65} w={520} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Sender / organization *"}</T>
          <I x={20} y={89} w={520} h={44} px={13} r={10} c="text-ink" v={"Kivu Books Ltd"}/>
          <T x={20} y={155} w={248} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Contact *"}</T>
          <I x={20} y={179} w={248} h={44} px={13} r={10} c="text-ink" v={"+250 700 000 101"}/>
          <T x={284} y={155} w={256} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Pickup location *"}</T>
          <I x={284} y={179} w={256} h={44} px={13} r={10} c="text-ink" v={"Kigali · KG 9 Ave, Hub A"}/>
        </B>
        <B x={584} y={132} w={560} h={256} c="bg-white border border-line rounded-[10px]">
          <T x={20} y={18} w={520} h={26} lh={26} c="text-ink font-medium text-[18px]">{"02 / Recipient & destination"}</T>
          <T x={20} y={65} w={520} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Recipient name *"}</T>
          <I x={20} y={89} w={520} h={44} px={13} r={10} c="text-ink" v={"Nadia Uwera"}/>
          <T x={20} y={155} w={248} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Contact *"}</T>
          <I x={20} y={179} w={248} h={44} px={13} r={10} c="text-ink" v={"+250 700 000 202"}/>
          <T x={284} y={155} w={256} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Destination *"}</T>
          <I x={284} y={179} w={256} h={44} px={13} r={10} c="text-ink" v={"Huye · University Rd, Hub B"}/>
        </B>
        <B x={0} y={412} w={1144} h={300} c="bg-brandSoft rounded-[10px]">
          <T x={20} y={20} w={1000} h={26} lh={26} c="text-ink font-medium text-[18px]">{"03 / Parcel details"}</T>
          <T x={20} y={72} w={1104} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Description *"}</T>
          <I x={20} y={96} w={1104} h={44} px={13} r={10} c="text-ink" v={"Box of educational books"}/>
          <T x={20} y={166} w={348} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Category *"}</T>
          <I x={20} y={190} w={348} h={44} px={13} r={10} c="text-ink" v={"Documents & books"}/>
          <T x={392} y={166} w={348} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Weight (kg)"}</T>
          <I x={392} y={190} w={348} h={44} px={13} r={10} c="text-ink" v={"2.5"}/>
          <T x={764} y={166} w={360} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Delivery priority *"}</T>
          <I x={764} y={190} w={360} h={44} px={13} r={10} c="text-ink" v={"Standard"}/>
          <T x={20} y={261} w={1100} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Tracking reference, registration time and initial status are generated automatically."}</T>
        </B>
        <T x={0} y={744} w={800} h={17} lh={17} c="text-muted font-medium text-[12px]">{"* Required fields · Fictional details for demonstration"}</T>
        <B x={924} y={782} w={200} h={44} to="D3" c="bg-brand hover:brightness-110 rounded-[8px] cursor-pointer">
          <T x={0} y={12.5} w={200} h={19} lh={19} c="text-white font-semibold text-[13px] text-center">{"Register parcel"}</T>
        </B>
        <B x={772} y={782} w={114} h={44} to="D1" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={1} y={12.5} w={112} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Cancel"}</T>
        </B>
      </B>
    </>
  );
}
