import { B, T, I } from "../ui";

// M8 / Driver · Report a problem  (Figma node 2:134)
export const meta = { code: "M8", title: "Driver · Report a problem", w: 390, h: 844, mobile: true };

export default function Screen() {
  return (
    <>
      <B x={0} y={0} w={390} h={108} c="bg-navy">
        <T x={20} y={12} w={100} h={17} lh={17} c="text-white font-semibold text-[12px]">{"9:41"}</T>
        <T x={275} y={12} w={95} h={16} lh={16} c="text-accent font-semibold text-[11px]">{"5G  ·  100%"}</T>
        <T x={20} y={49} w={232} h={33} lh={33} c="text-white font-bold text-[23px]">{"MoveSmart"}</T>
        <T x={298} y={60} w={72} h={15} lh={15} c="text-accent font-semibold text-[10px]">{"DRIVER"}</T>
      </B>
      <B x={20} y={128} w={350} h={642} c="">
        <T x={0} y={0} w={350} h={39} lh={39} c="text-ink font-semibold text-[27px]">{"Report a problem"}</T>
        <T x={0} y={48} w={350} h={19} lh={19} c="text-ink font-medium text-[13px]">{"MS-7K9P-2X4M · Failed delivery attempt"}</T>
        <B x={0} y={92} w={350} h={256} c="bg-white border border-line rounded-[12px]">
          <T x={16} y={16} w={318} h={20} lh={20} c="text-ink font-normal text-[14px]">{"Select an approved reason"}</T>
          <T x={16} y={55} w={22} h={23} lh={23} c="text-muted font-normal text-[16px]">{"●"}</T>
          <T x={46} y={56} w={288} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Recipient unavailable"}</T>
          <T x={16} y={93} w={22} h={23} lh={23} c="text-muted font-normal text-[16px]">{"○"}</T>
          <T x={46} y={94} w={288} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Incorrect / incomplete destination"}</T>
          <T x={16} y={131} w={22} h={23} lh={23} c="text-muted font-normal text-[16px]">{"○"}</T>
          <T x={46} y={132} w={288} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Delivery postponed"}</T>
          <T x={16} y={169} w={22} h={23} lh={23} c="text-muted font-normal text-[16px]">{"○"}</T>
          <T x={46} y={170} w={288} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Parcel could not be delivered"}</T>
          <T x={16} y={207} w={22} h={23} lh={23} c="text-muted font-normal text-[16px]">{"○"}</T>
          <T x={46} y={208} w={288} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Other operational issue"}</T>
        </B>
        <T x={0} y={370} w={350} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Internal note"}</T>
        <I x={0} y={394} w={350} h={84} px={14} r={12} c="text-ink" v={"Recipient was not at the destination.\nA second attempt is request"}/>
        <T x={0} y={494} w={350} h={34} lh={19} c="text-muted font-normal text-[13px]">{"This marks the attempt as Delivery failed.\nOnly a dispatcher can …"}</T>
        <B x={0} y={548} w={326} h={50} to="M9" c="bg-brand hover:brightness-110 rounded-[12px] cursor-pointer">
          <T x={0} y={15} w={326} h={20} lh={20} c="text-white font-semibold text-[14px] text-center">{"Submit failed attempt"}</T>
        </B>
      </B>
      <B x={0} y={770} w={390} h={74} c="bg-white">
        <B x={8} y={12} w={118} h={45} to="M0" c="bg-brandSoft rounded-[8px] cursor-pointer">
          <T x={8} y={14} w={102} h={17} lh={17} c="text-brand font-semibold text-[12px] text-center">{"My deliveries"}</T>
        </B>
        <B x={136} y={12} w={118} h={45} to="M10" c="hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={8} y={14} w={102} h={17} lh={17} c="text-muted font-medium text-[12px] text-center">{"History"}</T>
        </B>
        <B x={264} y={12} w={118} h={45} to="M11" c="hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={8} y={14} w={102} h={17} lh={17} c="text-muted font-medium text-[12px] text-center">{"Account"}</T>
        </B>
      </B>
    </>
  );
}
