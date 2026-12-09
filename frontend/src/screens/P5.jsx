import { B, T, I } from "../ui";

// P5 / Staff sign in · Error  (Figma node 2:1982)
export const meta = { code: "P5", title: "Staff sign in · Error", w: 1440, h: 1000, mobile: false };

export default function Screen() {
  return (
    <>
      <B x={0} y={0} w={1440} h={88} c="bg-white">
        <T x={64} y={23} w={220} h={36} lh={36} c="text-ink font-bold text-[25px]">{"MoveSmart"}</T>
        <T x={274} y={34} w={240} h={15} lh={15} c="text-brand font-semibold text-[10px]">{"TRANSPORT & PARCELS"}</T>
        <B x={1180} y={21} w={178} h={46} to="P1" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={1} y={13} w={176} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"Track a parcel"}</T>
        </B>
      </B>
      <B x={0} y={88} w={1440} h={832} c="">
        <B x={40} y={24} w={668} h={784} c="bg-navy rounded-[18px]">
          <B x={40} y={40} w={218} h={30} c="bg-brandSoft rounded-[15px]">
            <T x={12} y={6} w={194} h={17} lh={17} c="text-side font-semibold text-[12px]">{"OPERATIONS, CONNECTED"}</T>
          </B>
          <T x={40} y={116} w={570} h={225} lh={75} c="text-white font-semibold text-[52px]">{"Every parcel.\nEvery step.\nOne workspace."}</T>
          <T x={40} y={370} w={565} h={52} lh={26} c="text-white font-medium text-[18px]">{"A clearer way to manage shipments, coordinate\ndrivers and keep customers informed."}</T>
          <B x={40} y={488} w={586} h={68} c="bg-navy2 rounded-[9px]">
            <T x={18} y={20} w={38} h={25} lh={25} c="text-accent font-semibold text-[17px]">{"01"}</T>
            <T x={72} y={12} w={160} h={23} lh={23} c="text-white font-normal text-[16px]">{"Register"}</T>
            <T x={72} y={38} w={470} h={19} lh={19} c="text-side font-normal text-[13px]">{"Capture parcel and route details"}</T>
          </B>
          <B x={40} y={568} w={586} h={68} c="bg-navy2 rounded-[9px]">
            <T x={18} y={20} w={38} h={25} lh={25} c="text-accent font-semibold text-[17px]">{"02"}</T>
            <T x={72} y={12} w={160} h={23} lh={23} c="text-white font-normal text-[16px]">{"Dispatch"}</T>
            <T x={72} y={38} w={470} h={19} lh={19} c="text-side font-normal text-[13px]">{"Match every shipment to a driver"}</T>
          </B>
          <B x={40} y={648} w={586} h={68} c="bg-navy2 rounded-[9px]">
            <T x={18} y={20} w={38} h={25} lh={25} c="text-accent font-semibold text-[17px]">{"03"}</T>
            <T x={72} y={12} w={160} h={23} lh={23} c="text-white font-normal text-[16px]">{"Deliver"}</T>
            <T x={72} y={38} w={470} h={19} lh={19} c="text-side font-normal text-[13px]">{"Track progress through confirmation"}</T>
          </B>
        </B>
        <T x={812} y={76} w={500} h={17} lh={17} c="text-muted font-semibold text-[12px]">{"STAFF WORKSPACE"}</T>
        <T x={812} y={110} w={510} h={52} lh={52} c="text-ink font-semibold text-[36px]">{"Welcome back"}</T>
        <T x={812} y={170} w={500} h={23} lh={23} c="text-muted font-normal text-[16px]">{"Sign in with your authorized staff account."}</T>
        <T x={812} y={228} w={496} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Work email"}</T>
        <I x={812} y={254} w={496} h={50} px={16} r={8} c="text-muted" v={"dispatcher@movesmart.example"}/>
        <T x={812} y={330} w={496} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Password"}</T>
        <I x={812} y={356} w={496} h={50} px={16} r={8} c="text-muted" v={"••••••••••••"}/>
        <B x={812} y={448} w={476} h={46} to="D0" c="bg-brand hover:brightness-110 rounded-[8px] cursor-pointer">
          <T x={0} y={13} w={476} h={20} lh={20} c="text-white font-semibold text-[14px] text-center">{"Sign in · Dispatcher"}</T>
        </B>
        <T x={812} y={512} w={496} h={38} lh={19} c="text-muted font-normal text-[13px]">{"Accounts are created by an administrator.\nContact your administrator if you need access."}</T>
        <T x={812} y={604} w={496} h={16} lh={16} c="text-muted font-semibold text-[11px]">{"EXPLORE A DEMO WORKSPACE"}</T>
        <B x={812} y={644} w={222} h={46} to="A0" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={1} y={13} w={220} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"Administrator"}</T>
        </B>
        <B x={1068} y={644} w={222} h={46} to="M0" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={1} y={13} w={220} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"Driver · Mobile"}</T>
        </B>
        <T x={812} y={716} w={500} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Demo uses prefilled details; no credentials are submitted."}</T>
        <B x={812} y={752} w={218} h={44} to="P0" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={1} y={12.5} w={216} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Return to sign in"}</T>
        </B>
      </B>
      <B x={0} y={920} w={1440} h={80} c="">
        <T x={64} y={30} w={500} h={17} lh={17} c="text-muted font-medium text-[12px]">{"© 2026 MoveSmart  /  Team Delta"}</T>
        <T x={945} y={30} w={430} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Interactive concept • Fictional demonstration data"}</T>
      </B>
    </>
  );
}
