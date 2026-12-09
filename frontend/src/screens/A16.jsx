import { B, T, I } from "../ui";

// A16 / Account · Administrator profile saved  (Figma node 2:2996)
export const meta = { code: "A16", title: "Account · Administrator profile saved", w: 1440, h: 1000, mobile: false };

export default function Screen() {
  return (
    <>
      <B x={0} y={0} w={232} h={1000} c="bg-navy">
        <T x={24} y={28} w={190} h={35} lh={35} c="text-white font-bold text-[24px]">{"MoveSmart"}</T>
        <T x={24} y={88} w={190} h={15} lh={15} c="text-sideLabel font-semibold text-[10px]">{"ACCOUNT & SECURITY"}</T>
        <B x={12} y={128} w={208} h={44} to="A15" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={14} y={12} w={180} h={20} lh={20} c="text-side font-medium text-[14px]">{"Profile & password"}</T>
        </B>
        <B x={16} y={926} w={178} h={44} to="P0" c="hover:bg-navy2 rounded-[8px] cursor-pointer">
          <T x={1} y={12.5} w={176} h={19} lh={19} c="text-side font-normal text-[13px]">{"Sign out"}</T>
        </B>
      </B>
      <B x={232} y={0} w={1208} h={80} c="bg-white">
        <T x={32} y={29} w={1100} h={20} lh={20} c="text-ink font-normal text-[14px]">{"MoveSmart / My account"}</T>
      </B>
      <B x={264} y={112} w={1144} h={856} c="">
        <T x={0} y={0} w={800} h={15} lh={15} c="text-brand font-semibold text-[10px]">{"ADMINISTRATION"}</T>
        <T x={0} y={27} w={1100} h={46} lh={46} c="text-ink font-semibold text-[32px]">{"My account"}</T>
        <T x={0} y={81} w={1110} h={20} lh={20} c="text-muted font-normal text-[14px]">{"Manage your profile and sign-in security."}</T>
        <B x={0} y={132} w={1144} h={240} c="bg-white border border-line rounded-[10px]">
          <T x={28} y={30} w={1088} h={41} lh={41} c="text-ink font-semibold text-[28px]">{"Your profile has been updated."}</T>
          <T x={28} y={92} w={1088} h={23} lh={23} c="text-muted font-normal text-[16px]">{"Your role and account permissions have not changed."}</T>
          <B x={28} y={160} w={258} h={44} to="A15" c="bg-white border border-line hover:bg-canvas rounded-[8px] cursor-pointer">
            <T x={1} y={12.5} w={256} h={19} lh={19} c="text-ink font-semibold text-[13px] text-center">{"Back to my account"}</T>
          </B>
        </B>
      </B>
    </>
  );
}
