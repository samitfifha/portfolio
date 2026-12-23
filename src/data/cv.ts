import type { Lang } from '../i18n/strings';

// PDFs exported from the CV builder; replace the files in public/cv/ to update them.
export const cvHref = (lang: Lang) => `/cv/Sami_Tfifha_CV_${lang.toUpperCase()}.pdf`;
