import { B, T, I } from "../ui";

// M11 / Driver · My account  (Figma node 2:146)
export const meta = { code: "M11", title: "Driver · My account", w: 390, h: 844, mobile: true };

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
        <T x={0} y={0} w={350} h={39} lh={39} c="text-ink font-semibold text-[27px]">{"My account"}</T>
        <T x={0} y={48} w={350} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Driver · Authorized staff account"}</T>
        <B x={0} y={92} w={350} h={178} c="bg-white border border-line rounded-[12px]">
          <T x={18} y={18} w={314} h={32} lh={32} c="text-ink font-normal text-[23px]">{"Eric Mugisha"}</T>
          <T x={18} y={67} w={314} h={40} lh={20} c="text-muted font-normal text-[14px]">{"eric@movesmart.example\n+250 700 000 303"}</T>
          <T x={18} y={135} w={314} h={19} lh={19} c="text-muted font-normal text-[13px]">{"Vehicle: RAC 214 B · Delivery van"}</T>
        </B>
        <T x={0} y={294} w={350} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Phone number"}</T>
        <I x={0} y={318} w={350} h={48} px={14} r={12} c="text-ink" v={"+250 700 000 303"}/>
        <T x={0} y={392} w={350} h={17} lh={17} c="text-muted font-medium text-[12px]">{"New password"}</T>
        <B x={0} y={416} w={350} h={48} to="M15" c="bg-white border border-line hover:bg-canvas rounded-[12px] cursor-pointer">
          <T x={14} y={13} w={322} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"••••••••••••••"}</T>
        </B>
        <T x={0} y={490} w={350} h={34} lh={19} c="text-muted font-normal text-[13px]">{"Availability is managed by dispatch.\nYour account has access to a…"}</T>
        <B x={0} y={548} w={142} h={50} to="M14" c="bg-brand hover:brightness-110 rounded-[12px] cursor-pointer">
          <T x={0} y={15} w={142} h={20} lh={20} c="text-white font-semibold text-[14px] text-center">{"Save profile"}</T>
        </B>
        <B x={184} y={548} w={144} h={50} to="P0" c="bg-white border border-line hover:bg-canvas rounded-[12px] cursor-pointer">
          <T x={1} y={15} w={142} h={20} lh={20} c="text-ink font-semibold text-[14px] text-center">{"Sign out"}</T>
        </B>
      </B>
      <B x={0} y={770} w={390} h={74} c="bg-white">
        <B x={8} y={12} w={118} h={45} to="M0" c="hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={8} y={14} w={102} h={17} lh={17} c="text-muted font-medium text-[12px] text-center">{"My deliveries"}</T>
        </B>
        <B x={136} y={12} w={118} h={45} to="M10" c="hover:bg-canvas rounded-[8px] cursor-pointer">
          <T x={8} y={14} w={102} h={17} lh={17} c="text-muted font-medium text-[12px] text-center">{"History"}</T>
        </B>
        <B x={264} y={12} w={118} h={45} to="M11" c="bg-brandSoft rounded-[8px] cursor-pointer">
          <T x={8} y={14} w={102} h={17} lh={17} c="text-brand font-semibold text-[12px] text-center">{"Account"}</T>
        </B>
      </B>
    </>
  );
}
