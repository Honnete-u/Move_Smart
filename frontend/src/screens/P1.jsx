import { B, T, I } from "../ui";

// P1 / Track a parcel  (Figma node 2:6)
export const meta = { code: "P1", title: "Track a parcel", w: 1440, h: 1000, mobile: false };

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
        <B x={80} y={62} w={220} h={30} c="bg-brandSoft rounded-[15px]">
          <T x={12} y={6} w={196} h={17} lh={17} c="text-brand font-semibold text-[12px]">{"PUBLIC PARCEL TRACKING"}</T>
        </B>
        <T x={80} y={128} w={1000} h={162} lh={81} c="text-ink font-normal text-[58px]">{"Your parcel,\nwithout the guesswork."}</T>
        <T x={80} y={310} w={1100} h={28} lh={28} c="text-ink font-semibold text-[19px]">{"Follow your delivery from registration to arrival. No account needed."}</T>
        <B x={80} y={390} w={1280} h={182} c="bg-white border border-line rounded-[10px]">
          <T x={28} y={24} w={878} h={19} lh={19} c="text-ink font-medium text-[13px]">{"Tracking reference"}</T>
          <I x={28} y={50} w={878} h={50} px={16} r={8} c="text-ink" v={"MS-7K9P-2X4M"}/>
          <B x={930} y={50} w={302} h={46} to="P2" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
            <T x={0} y={13} w={302} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"Track parcel"}</T>
          </B>
          <T x={28} y={137} w={780} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Use the reference on your shipment receipt."}</T>
        </B>
        <T x={80} y={632} w={404} h={26} lh={26} c="text-ink font-medium text-[18px]">{"01 / Enter your reference"}</T>
        <T x={80} y={670} w={390} h={20} lh={20} c="text-muted font-normal text-[14px]">{"A unique reference identifies your parcel."}</T>
        <T x={518} y={632} w={404} h={26} lh={26} c="text-ink font-medium text-[18px]">{"02 / Follow the journey"}</T>
        <T x={518} y={670} w={390} h={20} lh={20} c="text-muted font-normal text-[14px]">{"See the latest status and delivery milestones."}</T>
        <T x={956} y={632} w={404} h={26} lh={26} c="text-ink font-medium text-[18px]">{"03 / Stay private"}</T>
        <T x={956} y={670} w={390} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Contact details and full addresses stay hidden."}</T>
        <B x={80} y={750} w={236} h={46} to="P3" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={1} y={13} w={234} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"Preview invalid reference"}</T>
        </B>
      </B>
      <B x={0} y={920} w={1440} h={80} c="">
        <T x={64} y={30} w={500} h={17} lh={17} c="text-muted font-medium text-[12px]">{"© 2026 MoveSmart  /  Team Delta"}</T>
        <T x={945} y={30} w={430} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Interactive concept • Fictional demonstration data"}</T>
      </B>
    </>
  );
}
