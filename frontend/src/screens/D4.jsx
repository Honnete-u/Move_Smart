import { B, T, I } from "../ui";

// D4 / Dispatcher · Assign driver  (Figma node 2:38)
export const meta = { code: "D4", title: "Dispatcher · Assign driver", w: 1440, h: 1000, mobile: false };

export default function Screen() {
  return (
    <>
      <B x={0} y={0} w={232} h={1000} c="bg-navy">
        <T x={24} y={28} w={196} h={35} lh={35} c="text-white font-bold text-[24px]">{"MoveSmart"}</T>
        <T x={24} y={84} w={190} h={15} lh={15} c="text-sideLabel font-semibold text-[10px]">{"DISPATCH WORKSPACE"}</T>
        <B x={12} y={128} w={208} h={44} to="D0" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Overview"}</T>
        </B>
        <B x={12} y={182} w={208} h={44} to="D1" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-side font-medium text-[14px]">{"Shipments"}</T>
        </B>
        <B x={12} y={236} w={208} h={44} to="D4" c="bg-brand rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={182} h={20} lh={20} c="text-white font-semibold text-[14px]">{"Assignments"}</T>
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
        <T x={0} y={27} w={1100} h={46} lh={46} c="text-ink font-semibold text-[32px]">{"Assign a driver"}</T>
        <T x={0} y={81} w={1110} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Match the shipment with an available, authorized driver."}</T>
        <B x={944} y={20} w={178} h={46} to="D3" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={1} y={13} w={176} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"Back to parcel"}</T>
        </B>
        <B x={0} y={132} w={1144} h={126} c="bg-white border border-line rounded-[10px]">
          <T x={24} y={22} w={1050} h={32} lh={32} c="text-ink font-semibold text-[23px]">{"MS-7K9P-2X4M"}</T>
          <T x={24} y={72} w={1096} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"Kigali → Huye     /     Documents & books     /     2.5 kg     /     Standard"}</T>
        </B>
        <T x={0} y={292} w={1144} h={29} lh={29} c="text-ink font-semibold text-[20px]">{"Available drivers"}</T>
        <B x={0} y={340} w={1144} h={88} c="bg-white border border-line rounded-[10px]">
          <T x={20} y={25} w={30} h={29} lh={29} c="text-ink font-semibold text-[20px]">{"●"}</T>
          <T x={64} y={18} w={340} h={23} lh={23} c="text-muted font-normal text-[16px]">{"Eric Mugisha"}</T>
          <T x={64} y={49} w={340} h={19} lh={19} c="text-muted font-normal text-[13px]">{"RAC 214 B · Van"}</T>
          <T x={442} y={33} w={390} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Kigali hub · 0 active deliveries"}</T>
          <T x={906} y={33} w={218} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Selected · Available"}</T>
        </B>
        <B x={0} y={448} w={1144} h={88} c="bg-white border border-line rounded-[10px]">
          <T x={20} y={25} w={30} h={29} lh={29} c="text-ink font-semibold text-[20px]">{"○"}</T>
          <T x={64} y={18} w={340} h={23} lh={23} c="text-muted font-normal text-[16px]">{"Aline Mukamana"}</T>
          <T x={64} y={49} w={340} h={19} lh={19} c="text-muted font-normal text-[13px]">{"RAB 589 D · Van"}</T>
          <T x={442} y={33} w={390} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Kigali hub · 0 active deliveries"}</T>
          <T x={906} y={33} w={218} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Available"}</T>
        </B>
        <B x={0} y={556} w={1144} h={88} c="bg-white border border-line rounded-[10px]">
          <T x={20} y={25} w={30} h={29} lh={29} c="text-ink font-semibold text-[20px]">{"○"}</T>
          <T x={64} y={18} w={340} h={23} lh={23} c="text-muted font-normal text-[16px]">{"David Ndayisenga"}</T>
          <T x={64} y={49} w={340} h={19} lh={19} c="text-muted font-normal text-[13px]">{"RAE 702 C · Motorcycle"}</T>
          <T x={442} y={33} w={390} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Muhanga · 0 active deliveries"}</T>
          <T x={906} y={33} w={218} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Available"}</T>
        </B>
        <T x={0} y={688} w={1144} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Assignment requires an active account and available driver. A conflicting assignment must be resolved first."}</T>
        <T x={0} y={722} w={1144} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Demo selection: Eric Mugisha. Reassigning replaces the previous driver and records an audit event."}</T>
        <B x={904} y={784} w={216} h={46} to="D5" c="bg-brand hover:brightness-110 rounded-[8px] cursor-pointer">
          <T x={0} y={13} w={216} h={20} lh={20} c="text-white font-semibold text-[14px] text-center">{"Confirm assignment"}</T>
        </B>
        <T x={0} y={772} w={430} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Go:D11"}</T>
      </B>
    </>
  );
}
