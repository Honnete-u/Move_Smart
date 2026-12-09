import { B, T, I } from "../ui";

// P3 / Tracking · No result  (Figma node 2:14)
export const meta = { code: "P3", title: "Tracking · No result", w: 1440, h: 1000, mobile: false };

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
        <T x={80} y={62} w={650} h={17} lh={17} c="text-muted font-semibold text-[12px]">{"PARCEL TRACKING"}</T>
        <T x={80} y={103} w={1150} h={58} lh={58} c="text-ink font-normal text-[41px]">{"Let’s find your parcel"}</T>
        <B x={80} y={196} w={1280} h={434} c="bg-badBg rounded-[10px]">
          <B x={32} y={32} w={178} h={30} c="bg-brandSoft rounded-[15px]">
            <T x={12} y={6} w={154} h={17} lh={17} c="text-brand font-semibold text-[12px]">{"NO MATCH FOUND"}</T>
          </B>
          <T x={32} y={98} w={1130} h={44} lh={44} c="text-ink font-semibold text-[36px]">{"We couldn’t find that reference."}</T>
          <T x={32} y={160} w={1120} h={23} lh={23} c="text-muted font-normal text-[16px]">{"Check every letter and number, then try again. A new shipment may take a few minutes to appear."}</T>
          <T x={32} y={220} w={858} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Tracking reference"}</T>
          <I x={32} y={246} w={858} h={50} px={16} r={8} c="text-ink" v={"MS-7K9P-2X4?"}/>
          <B x={914} y={246} w={314} h={46} to="P2" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
            <T x={0} y={13} w={314} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"Try valid demo reference"}</T>
          </B>
          <T x={32} y={312} w={1100} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Invalid format. Use the full reference from your receipt, such as MS-7K9P-2X4M."}</T>
          <B x={32} y={362} w={202} h={46} to="P1" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
            <T x={1} y={13} w={200} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"Back to tracking"}</T>
          </B>
        </B>
        <T x={80} y={690} w={800} h={32} lh={32} c="text-ink font-normal text-[23px]">{"Still need help?"}</T>
        <T x={80} y={734} w={1150} h={23} lh={23} c="text-muted font-normal text-[16px]">{"Contact the delivery company with your receipt. Never share a password or payment details."}</T>
      </B>
      <B x={0} y={920} w={1440} h={80} c="">
        <T x={64} y={30} w={500} h={17} lh={17} c="text-muted font-medium text-[12px]">{"© 2026 MoveSmart  /  Team Delta"}</T>
        <T x={945} y={30} w={430} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Interactive concept • Fictional demonstration data"}</T>
      </B>
    </>
  );
}
