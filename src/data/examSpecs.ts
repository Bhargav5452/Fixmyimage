/**
 * Exam photo / signature upload specs (India).
 * ─────────────────────────────────────────────────────────────────
 * Last checked: 27 Nov 2026 against coaching-site summaries of the
 * official notifications. Where sources disagreed, the range is the
 * overlap of the published ranges, so a file that fits here fits
 * every version we found. Users can always edit the numbers in the tool.
 *
 * flexDims: true  → pixel size is "preferred"/"minimum", so the tool may
 *                   scale the image up to reach the minimum KB.
 * live: true      → the portal captures this live (webcam); no file needed.
 */

export interface UploadSpec {
  id: string;            // 'photo' | 'signature' | 'thumb' | 'declaration' | 'postcard'
  label: string;
  minKB: number;
  maxKB: number;
  width: number;         // px
  height: number;        // px
  dimsNote: string;      // human readable, as worded in notices
  flexDims?: boolean;
  live?: boolean;
  tip?: string;
}

export interface ExamSpec {
  slug: string;          // used in /{slug}-photo-resizer/
  name: string;          // short display name
  fullName: string;
  body: string;          // conducting body
  covers: string;        // exams this page covers
  uploads: UploadSpec[];
  notes: string[];
  faqs: { q: string; a: string }[];
}

const IBPS_UPLOADS: UploadSpec[] = [
  { id: 'photo', label: 'Photograph', minKB: 20, maxKB: 50, width: 200, height: 230, dimsNote: '200 × 230 px (preferred), 4.5 cm × 3.5 cm', flexDims: true,
    tip: 'Recent colour passport photo, light background, face clearly visible.' },
  { id: 'signature', label: 'Signature', minKB: 10, maxKB: 20, width: 140, height: 60, dimsNote: '140 × 60 px (preferred)', flexDims: true,
    tip: 'Sign with a black pen on white paper and crop tightly around the ink.' },
  { id: 'thumb', label: 'Left thumb impression', minKB: 20, maxKB: 50, width: 240, height: 240, dimsNote: '240 × 240 px at 200 DPI (preferred), 3 cm × 3 cm', flexDims: true },
  { id: 'declaration', label: 'Handwritten declaration', minKB: 50, maxKB: 100, width: 800, height: 400, dimsNote: '800 × 400 px at 200 DPI (preferred), 10 cm × 5 cm', flexDims: true,
    tip: 'Write the declaration in English with black ink on white paper, then photograph it flat in good light.' },
];

export const EXAMS: ExamSpec[] = [
  {
    slug: 'ibps',
    name: 'IBPS',
    fullName: 'IBPS PO, Clerk, RRB & SO',
    body: 'Institute of Banking Personnel Selection',
    covers: 'IBPS PO, IBPS Clerk (CSA), IBPS RRB Officer & Office Assistant, IBPS SO',
    uploads: IBPS_UPLOADS,
    notes: [
      'IBPS also captures a live photo during the application, but still asks for the uploaded photograph below.',
      'All four files must be JPG/JPEG.',
    ],
    faqs: [
      { q: 'What is the IBPS photo size in KB?', a: 'The IBPS photograph must be a JPG between 20 KB and 50 KB, with a preferred size of 200 × 230 pixels.' },
      { q: 'What is the IBPS signature size?', a: 'The signature must be a JPG between 10 KB and 20 KB, with a preferred size of 140 × 60 pixels. Sign with black ink on white paper.' },
      { q: 'My signature is under 10 KB even at full quality. What do I do?', a: 'A small, clean signature can compress below the minimum. Since 140 × 60 is a preferred size, this tool enlarges the image slightly and, if needed, pads the file so it lands inside 10–20 KB.' },
      { q: 'Is my photo uploaded to your server?', a: 'No. Everything runs in your browser, so your photo, signature and thumb impression never leave your device.' },
    ],
  },
  {
    slug: 'sbi',
    name: 'SBI',
    fullName: 'SBI PO & Clerk',
    body: 'State Bank of India',
    covers: 'SBI PO, SBI Clerk (Junior Associate), SBI SO',
    uploads: IBPS_UPLOADS,
    notes: [
      'SBI uses the same image standard as IBPS for photo, signature, thumb impression and handwritten declaration.',
      'Check the current SBI notification before you apply, in case a cycle changes the limits.',
    ],
    faqs: [
      { q: 'What is the SBI Clerk photo size?', a: 'Use a JPG photo between 20 KB and 50 KB, preferably 200 × 230 pixels (4.5 cm × 3.5 cm).' },
      { q: 'What is the SBI signature size?', a: 'Use a JPG between 10 KB and 20 KB, preferably 140 × 60 pixels, signed in black ink on white paper.' },
      { q: 'Does this work on a phone?', a: 'Yes. Take a photo of your signature or declaration with your phone camera, open this page, and download the resized file.' },
    ],
  },
  {
    slug: 'ssc',
    name: 'SSC',
    fullName: 'SSC CGL, CHSL, MTS & GD',
    body: 'Staff Selection Commission',
    covers: 'SSC CGL, SSC CHSL, SSC MTS, SSC GD Constable, SSC Selection Post',
    uploads: [
      { id: 'signature', label: 'Signature', minKB: 10, maxKB: 20, width: 300, height: 100, dimsNote: 'About 6.0 cm × 2.0 cm', flexDims: true,
        tip: 'Running-hand signature. Signatures in capital letters are not accepted.' },
      { id: 'photo', label: 'Photograph (only if your form asks for a file)', minKB: 20, maxKB: 50, width: 350, height: 450, dimsNote: '3.5 cm × 4.5 cm', flexDims: true,
        tip: 'Recent SSC notices (e.g. CGL 2026) capture the photo live by webcam. Use this only for forms that still ask for a photo file.' },
    ],
    notes: [
      'SSC CGL 2026 captures your photograph live during the application, so most candidates only need the signature file.',
      'Do not sign in capital letters; SSC rejects block-letter signatures.',
    ],
    faqs: [
      { q: 'What is the SSC signature size in KB?', a: 'The SSC signature must be a JPG between 10 KB and 20 KB, about 6.0 cm wide and 2.0 cm high.' },
      { q: 'Do I need to upload a photo for SSC CGL 2026?', a: 'No photo file for CGL 2026: the photograph is captured live through your webcam or phone camera during the application. You still upload the signature.' },
      { q: 'Can I sign in capital letters?', a: 'No. SSC does not accept signatures written in capital letters. Use your normal running-hand signature.' },
    ],
  },
  {
    slug: 'rrb',
    name: 'RRB',
    fullName: 'RRB NTPC, ALP, Group D & Technician',
    body: 'Railway Recruitment Boards',
    covers: 'RRB NTPC (Graduate & UG), RRB ALP, RRB Group D, RRB Technician',
    uploads: [
      { id: 'signature', label: 'Signature', minKB: 30, maxKB: 49, width: 600, height: 250, dimsNote: 'Minimum 140 × 60 px, JPG', flexDims: true,
        tip: 'RRB needs a larger signature file than most exams (30–49 KB), so scan or photograph it at good resolution.' },
    ],
    notes: [
      'Current RRB notifications capture the photograph live, so you only upload the signature.',
      'Older guides quote 10–20 KB for RRB signatures. Recent RRB notices ask for 30–49 KB.',
    ],
    faqs: [
      { q: 'What is the RRB NTPC signature size?', a: 'The signature must be a JPG between 30 KB and 49 KB, with a minimum size of 140 × 60 pixels.' },
      { q: 'Why is my RRB signature rejected as too small?', a: 'Many tools shrink signatures to 10–20 KB, which is below the RRB minimum of 30 KB. This tool targets 30–49 KB and enlarges the image if needed.' },
      { q: 'Do I need to upload a photo for RRB NTPC?', a: 'No photo file for current cycles: the photograph is captured live during the application.' },
    ],
  },
  {
    slug: 'upsc',
    name: 'UPSC',
    fullName: 'UPSC CSE & other UPSC exams',
    body: 'Union Public Service Commission',
    covers: 'UPSC Civil Services (CSE), CDS, NDA, CAPF and other exams on upsconline',
    uploads: [
      { id: 'photo', label: 'Photograph', minKB: 20, maxKB: 200, width: 500, height: 500, dimsNote: '350 × 350 px to 1000 × 1000 px', flexDims: true,
        tip: 'The face should cover about three-quarters of the photo. Name the file "photo".' },
      { id: 'signature', label: 'Signature', minKB: 20, maxKB: 100, width: 500, height: 200, dimsNote: '350–500 px', flexDims: true,
        tip: 'Black ink on plain white paper, scanned sharp and well lit. Name the file "signature".' },
    ],
    notes: [
      'UPSC also takes a live photo during the application, and it must match the uploaded photograph.',
      'Some guides quote up to 300 KB for the photo; staying under 200 KB is accepted either way.',
    ],
    faqs: [
      { q: 'What is the UPSC photo size in KB?', a: 'Use a JPG photo between 20 KB and 200 KB, between 350 × 350 and 1000 × 1000 pixels.' },
      { q: 'What is the UPSC signature size?', a: 'Use a JPG signature between 20 KB and 100 KB, with dimensions in the 350–500 pixel range.' },
      { q: 'Does the uploaded photo need to match the live photo?', a: 'Yes. UPSC compares your uploaded photograph with the live photo captured during the application, so use a recent photo.' },
    ],
  },
  {
    slug: 'neet',
    name: 'NEET',
    fullName: 'NEET UG',
    body: 'National Testing Agency (NTA)',
    covers: 'NEET UG application form',
    uploads: [
      { id: 'photo', label: 'Passport size photo', minKB: 10, maxKB: 200, width: 350, height: 450, dimsNote: 'Passport size, white background', flexDims: true,
        tip: 'White background, face covering about 80% of the photo with ears visible.' },
      { id: 'postcard', label: 'Postcard size photo (4" × 6")', minKB: 10, maxKB: 200, width: 800, height: 1200, dimsNote: '4 × 6 inches', flexDims: true,
        tip: 'Same photo standard as the passport photo, in 4 × 6 inch postcard shape.' },
      { id: 'signature', label: 'Signature', minKB: 10, maxKB: 30, width: 350, height: 150, dimsNote: 'Black ink on white paper', flexDims: true,
        tip: 'Do not sign in capital letters.' },
    ],
    notes: [
      'Guides quote the NEET signature as 4–30 KB or 10–200 KB. The tool targets 10–30 KB, which fits both.',
      'Your name and the date the photo was taken are often required on the photo. Check the current information bulletin.',
    ],
    faqs: [
      { q: 'What is the NEET photo size in KB?', a: 'Both the passport size and postcard size photos must be JPG files between 10 KB and 200 KB.' },
      { q: 'What is the NEET postcard size photo?', a: 'A 4 × 6 inch colour photo with a white background, uploaded as a JPG between 10 KB and 200 KB.' },
      { q: 'What is the NEET signature size?', a: 'Keep the signature JPG between 10 KB and 30 KB, which satisfies every published range we found.' },
    ],
  },
  {
    slug: 'jee-main',
    name: 'JEE Main',
    fullName: 'JEE Main',
    body: 'National Testing Agency (NTA)',
    covers: 'JEE Main application form (Session 1 & 2)',
    uploads: [
      { id: 'photo', label: 'Photograph', minKB: 10, maxKB: 200, width: 350, height: 450, dimsNote: '3.5 cm × 4.5 cm', flexDims: true,
        tip: 'Recent colour photo. Name the file "Photograph".' },
      { id: 'signature', label: 'Signature', minKB: 10, maxKB: 30, width: 350, height: 150, dimsNote: 'Black ink on white paper', flexDims: true,
        tip: 'Name the file "Signature".' },
    ],
    notes: [
      'Guides disagree on the JEE Main signature limit (4–30 KB vs 10–100 KB). The tool targets 10–30 KB, which fits both.',
    ],
    faqs: [
      { q: 'What is the JEE Main photo size in KB?', a: 'The photograph must be a JPG between 10 KB and 200 KB, sized 3.5 cm × 4.5 cm.' },
      { q: 'What is the JEE Main signature size?', a: 'Keep the signature JPG between 10 KB and 30 KB, which satisfies every published range we found.' },
    ],
  },
];

export const getExam = (slug: string) => EXAMS.find(e => e.slug === slug);
