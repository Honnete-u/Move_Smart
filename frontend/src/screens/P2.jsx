import { B, T, I } from "../ui";

// P2 / Tracking · Out for delivery  (Figma node 2:10)
export const meta = { code: "P2", title: "Tracking · Out for delivery", w: 1440, h: 1000, mobile: false };

export default function Screen() {
  return (
    <>
      <B x={0} y={0} w={1440} h={88} c="bg-white">
        <T x={64} y={23} w={220} h={36} lh={36} c="text-ink font-bold text-[25px]">{"MoveSmart"}</T>
        <T x={274} y={34} w={240} h={15} lh={15} c="text-brand font-semibold text-[10px]">{"TRANSPORT & PARCELS"}</T>
        <B x={1180} y={21} w={178} h={46} to="P0" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={1} y={13} w={176} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"Staff sign in"}</T>
        </B>
      </B>
      <B x={0} y={88} w={1440} h={832} c="">
        <T x={80} y={42} w={900} h={17} lh={17} c="text-muted font-semibold text-[12px]">{"YOUR SHIPMENT"}</T>
        <T x={80} y={75} w={1040} h={55} lh={55} c="text-ink font-semibold text-[39px]">{"MS-7K9P-2X4M"}</T>
        <B x={1154} y={80} w={206} h={30} c="bg-brandSoft rounded-[15px]">
          <T x={12} y={6} w={182} h={17} lh={17} c="text-brand font-medium text-[12px]">{"Out for delivery"}</T>
        </B>
        <T x={80} y={138} w={1000} h={29} lh={29} c="text-ink font-semibold text-[20px]">{"Kigali  →  Huye"}</T>
        <B x={80} y={198} w={1280} h={140} c="bg-white border border-line rounded-[10px]">
          <T x={28} y={25} w={1090} h={36} lh={36} c="text-ink font-bold text-[25px]">{"Your parcel is on the final stretch."}</T>
          <T x={28} y={78} w={1120} h={23} lh={23} c="text-muted font-normal text-[16px]">{"18 Nov 2026, 13:50 • Out for delivery in Huye"}</T>
        </B>
        <B x={80} y={366} w={820} h={410} c="bg-white border border-line rounded-[10px]">
          <T x={28} y={22} w={740} h={29} lh={29} c="text-ink font-semibold text-[20px]">{"Delivery journey"}</T>
          <T x={28} y={76} w={30} h={26} lh={26} c="text-ink font-medium text-[18px]">{"●"}</T>
          <T x={67} y={76} w={275} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"Registered"}</T>
          <T x={355} y={77} w={425} h={20} lh={20} c="text-muted font-normal text-[14px]">{"18 Nov · 08:30 · Kigali"}</T>
          <T x={28} y={138} w={30} h={26} lh={26} c="text-ink font-medium text-[18px]">{"●"}</T>
          <T x={67} y={138} w={275} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"Assigned & picked up"}</T>
          <T x={355} y={139} w={425} h={20} lh={20} c="text-muted font-normal text-[14px]">{"18 Nov · 09:15 · Kigali"}</T>
          <T x={28} y={200} w={30} h={26} lh={26} c="text-ink font-medium text-[18px]">{"●"}</T>
          <T x={67} y={200} w={275} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"In transit"}</T>
          <T x={355} y={201} w={425} h={20} lh={20} c="text-muted font-normal text-[14px]">{"18 Nov · 10:20 · Kigali to Huye"}</T>
          <T x={28} y={262} w={30} h={26} lh={26} c="text-ink font-medium text-[18px]">{"●"}</T>
          <T x={67} y={262} w={275} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"Out for delivery"}</T>
          <T x={355} y={263} w={425} h={20} lh={20} c="text-muted font-normal text-[14px]">{"18 Nov · 13:50 · Huye"}</T>
          <T x={28} y={324} w={30} h={26} lh={26} c="text-ink font-medium text-[18px]">{"○"}</T>
          <T x={67} y={324} w={275} h={22} lh={22} c="text-muted font-semibold text-[15px]">{"Delivered"}</T>
          <T x={355} y={325} w={425} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Awaiting delivery confirmation"}</T>
        </B>
        <B x={928} y={366} w={432} h={410} c="bg-brandSoft rounded-[10px]">
          <T x={28} y={30} w={376} h={78} lh={39} c="text-brand font-semibold text-[27px]">{"Only what you\nneed to know."}</T>
          <T x={28} y={134} w={376} h={115} lh={38.3333} c="text-brand font-normal text-[27px]">{"This public page shows general locations and shipment milestones only.\n\nNames, phone numbers, full addresses and internal notes remain private."}</T>
        </B>
        <B x={80} y={796} w={222} h={46} to="P1" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={1} y={13} w={220} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"Track another parcel"}</T>
        </B>
        <B x={1110} y={796} w={232} h={46} to="P4" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={1} y={13} w={230} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"Preview delivered state"}</T>
        </B>
      </B>
      <B x={0} y={920} w={1440} h={80} c="">
        <T x={64} y={30} w={500} h={17} lh={17} c="text-muted font-medium text-[12px]">{"© 2026 MoveSmart  /  Team Delta"}</T>
        <T x={945} y={30} w={430} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Interactive concept • Fictional demonstration data"}</T>
      </B>
    </>
  );
}
