export const styles = {
  boxWidth: "xl:max-w-[1280px] w-full",

  heading2:
    "font-poppins font-semibold xs:text-[44px] sm:text-[48px] text-[32px] text-white xs:leading-[58px] sm:leading-[64px] leading-[42px] w-full",
  paragraph:
    "font-poppins font-normal text-dimWhite text-[16px] sm:text-[18px] leading-[28px] sm:leading-[30.8px]",

  flexCenter: "flex justify-center items-center",
  flexStart: "flex justify-center items-start",
  flexEnd: "flex justify-center items-end",

  paddingX: "sm:px-16 px-6",
  paddingY: "sm:py-16 py-10",
  padding: "sm:px-12 px-6 sm:py-12 py-8",

  marginX: "sm:mx-16 mx-6",
  marginY: "sm:my-16 my-8",
} as const;

export const layout = {
  section: `flex md:flex-row flex-col items-center gap-10 ${styles.paddingY}`,
  sectionReverse: `flex md:flex-row flex-col-reverse items-center gap-10 ${styles.paddingY}`,

  sectionImgReverse: `flex-1 flex ${styles.flexCenter} relative w-full`,
  sectionImg: `flex-1 flex ${styles.flexCenter} relative w-full`,

  sectionInfo: `flex-1 ${styles.flexStart} flex-col w-full`,
} as const;

export default styles;
