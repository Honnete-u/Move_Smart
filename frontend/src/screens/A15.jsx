import { B, T, I } from "../ui";

// A15 / Account · Administrator profile  (Figma node 2:2952)
export const meta = { code: "A15", title: "Account · Administrator profile", w: 1440, h: 1000, mobile: false };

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
        <B x={0} y={132} w={552} h={530} c="bg-white border border-line rounded-[10px]">
          <T x={22} y={20} w={508} h={29} lh={29} c="text-ink font-semibold text-[20px]">{"Profile information"}</T>
          <T x={22} y={82} w={508} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Full name"}</T>
          <I x={22} y={106} w={508} h={46} px={14} r={10} c="text-ink" v={"Diane Uwase"}/>
          <T x={22} y={182} w={508} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Work email (managed by administrator)"}</T>
          <I x={22} y={206} w={508} h={46} px={14} r={10} c="text-muted" v={"dispatcher@movesmart.example"}/>
          <T x={22} y={282} w={508} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Contact number"}</T>
          <I x={22} y={306} w={508} h={46} px={14} r={10} c="text-ink" v={"+250 700 000 404"}/>
          <T x={22} y={390} w={508} h={40} lh={19} c="text-muted font-normal text-[13px]">{"Role: Dispatcher\nContact an administrator to change your role or …"}</T>
          <B x={22} y={464} w={484} h={44} to="A16" c="bg-brand hover:brightness-110 rounded-[8px] cursor-pointer">
            <T x={0} y={12.5} w={484} h={19} lh={19} c="text-white font-semibold text-[13px] text-center">{"Save profile"}</T>
          </B>
        </B>
        <B x={576} y={132} w={568} h={530} c="bg-white border border-line rounded-[10px]">
          <T x={22} y={20} w={524} h={29} lh={29} c="text-ink font-semibold text-[20px]">{"Change password"}</T>
          <T x={22} y={82} w={524} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Current password"}</T>
          <I x={22} y={106} w={524} h={46} px={14} r={10} c="text-muted" v={"••••••••••••"}/>
          <T x={22} y={182} w={524} h={17} lh={17} c="text-muted font-medium text-[12px]">{"New password"}</T>
          <I x={22} y={206} w={524} h={46} px={14} r={10} c="text-muted" v={"••••••••••••••"}/>
          <T x={22} y={282} w={524} h={17} lh={17} c="text-muted font-medium text-[12px]">{"Confirm new password"}</T>
          <I x={22} y={306} w={524} h={46} px={14} r={10} c="text-muted" v={"••••••••••••••"}/>
          <T x={22} y={390} w={524} h={40} lh={19} c="text-muted font-normal text-[13px]">{"Use at least 12 characters.\nChanging your password ends this demo…"}</T>
          <B x={22} y={464} w={500} h={44} to="P0" c="bg-brand hover:brightness-110 rounded-[8px] cursor-pointer">
            <T x={0} y={12.5} w={500} h={19} lh={19} c="text-white font-semibold text-[13px] text-center">{"Update password & sign out"}</T>
          </B>
        </B>
        <B x={0} y={710} w={264} h={44} c="bg-white border border-line rounded-[10px]">
          <T x={1} y={12.5} w={262} h={19} lh={19} c="text-ink font-medium text-[13px]">{"Back to dispatcher overview"}</T>
        </B>
      </B>
    </>
  );
}
