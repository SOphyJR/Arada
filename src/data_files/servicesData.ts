import type { ImageMetadata } from 'astro';
import en from '@data/i18n/en.json';
import am from '@data/i18n/am.json';
import { sanitizePublicText, type Lang } from '@utils/i18n';

import img1 from '@images/product-image-1.avif';
import img2 from '@images/product-image-2.avif';
import img3 from '@images/product-image-3.avif';
import img4 from '@images/product-image-4.avif';
import imgMain1 from '@images/product-image-main-1.avif';
import imgMain2 from '@images/product-image-main-2.avif';
import imgMain3 from '@images/product-image-main-3.avif';
import imgMain4 from '@images/product-image-main-4.avif';

export interface ServiceDetail {
  slug: string;
  icon: string;
  title: string;
  text: string;
  office: string;
  hours: string;
  whatToBring: string[];
  cardImage: ImageMetadata;
  mainImage: ImageMetadata;
  imageAlt: string;
  guidePath?: string;
}

interface ServiceMetaEntry {
  slug: string;
  cardImage: ImageMetadata;
  mainImage: ImageMetadata;
  guidePath?: string;
  en: {
    office: string;
    imageAlt: string;
    whatToBring: string[];
  };
  am: {
    office: string;
    imageAlt: string;
    whatToBring: string[];
  };
}

const SERVICE_META: ServiceMetaEntry[] = [
  {
    slug: 'civil-registration-residency-id',
    cardImage: img1,
    mainImage: imgMain1,
    guidePath: '/guides/residency-id/',
    en: {
      office: 'Woreda Civil Registration & Residency Service Office',
      imageAlt: 'Resident being assisted at the civil registration and residency ID counter',
      whatToBring: [
        'Existing residency ID (for renewal or replacement) or woreda transfer letter',
        'Two recent passport-size photographs',
        'House ownership deed, kebele/woreda rental agreement, or verified host letter',
        'Supporting civil certificate (birth, marriage, or death notice where applicable)',
      ],
    },
    am: {
      office: 'የወረዳ የሲቪል ምዝገባ እና የነዋሪነት አገልግሎት ጽ/ቤት',
      imageAlt: 'በሲቪል ምዝገባ እና የነዋሪነት መታወቂያ አገልግሎት መስኮት የሚገለገል ነዋሪ',
      whatToBring: [
        'የቀድሞ የነዋሪነት መታወቂያ (ለእድሳት ወይም ለምትክ) ወይም የወረዳ የዝውውር ደብዳቤ',
        'ሁለት የቅርብ ጊዜ የፓስፖርት መጠን ፎቶግራፎች',
        'የቤት ባለቤትነት ማረጋገጫ፣ የኪራይ ውል ወይም የተረጋገጠ የአስተናጋጅ ደብዳቤ',
        'ተገቢ የሲቪል ሰነድ (የልደት፣ የጋብቻ ወይም የሞት ማስረጃ እንደየጉዳዩ)',
      ],
    },
  },
  {
    slug: 'land-building-permits',
    cardImage: img2,
    mainImage: imgMain2,
    guidePath: '/guides/building-permit/',
    en: {
      office: 'Arada Sub-City Land Management & Construction Permit Office',
      imageAlt: 'Urban planners and engineers reviewing building permit drawings at an office desk',
      whatToBring: [
        'Valid residency ID or passport of the title holder / legal representative',
        'Land holding title deed (Carta) or lease agreement',
        'Stamped architectural, structural, and site design drawings (where required)',
        'Completed application form and tax clearance receipt',
      ],
    },
    am: {
      office: 'የአራዳ ክፍለ ከተማ የመሬት አስተዳደር እና የግንባታ ፈቃድ ጽ/ቤት',
      imageAlt: 'የግንባታ ፈቃድ ንድፎችን በቢሮ ውስጥ የሚመረምሩ ባለሙያዎች',
      whatToBring: [
        'የይዞታ ባለቤት ወይም ሕጋዊ ወኪል የታደሰ መታወቂያ ወይም ፓስፖርት',
        'የይዞታ ማረጋገጫ ካርታ ወይም የሊዝ ውል',
        'በባለሙያ የጸደቀ የሕንጻ እና የቦታ ንድፍ (እንደ አስፈላጊነቱ)',
        'የተሞላ የማመልከቻ ቅጽ እና የግብር ክፍያ ማረጋገጫ',
      ],
    },
  },
  {
    slug: 'trade-business-licensing',
    cardImage: img3,
    mainImage: imgMain3,
    guidePath: '/guides/trade-licence/',
    en: {
      office: 'Arada Sub-City Trade & Industry Development Office',
      imageAlt: 'Business owner reviewing trade licence documents with a service officer',
      whatToBring: [
        'Valid residency ID and Taxpayer Identification Number (TIN)',
        'Commercial registration certificate (or application for new registration)',
        'Lease agreement or proof of business premises address in Arada',
        'Passport-size photographs and sector competence certificate (if regulated)',
      ],
    },
    am: {
      office: 'የአራዳ ክፍለ ከተማ የንግድ እና ኢንዱስትሪ ልማት ጽ/ቤት',
      imageAlt: 'ከአገልግሎት ባለሙያ ጋር የንግድ ፈቃድ ሰነዶችን የሚያረጋግጥ ነጋዴ',
      whatToBring: [
        'የታደሰ የነዋሪነት መታወቂያ እና የግብር ከፋይ መለያ ቁጥር (TIN)',
        'የንግድ ምዝገባ የምስክር ወረቀት (ወይም አዲስ የምዝገባ ማመልከቻ)',
        'በአራዳ ክፍለ ከተማ የሚገኝ የንግድ ቦታ የኪራይ ውል ወይም የባለቤትነት ማረጋገጫ',
        'የፓስፖርት መጠን ፎቶግራፍ እና የሙያ ብቃት ማረጋገጫ (ለሚጠይቁ ዘርፎች)',
      ],
    },
  },
  {
    slug: 'jobs-enterprise-development',
    cardImage: img1,
    mainImage: imgMain1,
    en: {
      office: 'Sub-City & Woreda Job Creation and Enterprise Development Office',
      imageAlt: 'Community and enterprise development support desk at Arada Sub-City',
      whatToBring: [
        'Valid Arada Sub-City residency ID',
        'Educational credentials or vocational (TVET) training certificate (if applicable)',
        'Business plan or group formation minutes (for micro & small enterprise support)',
        'Woreda job-seeker registration slip',
      ],
    },
    am: {
      office: 'የክፍለ ከተማ እና የወረዳ የሥራ ዕድል ፈጠራ እና ኢንተርፕራይዝ ልማት ጽ/ቤት',
      imageAlt: 'በአራዳ ክፍለ ከተማ የኢንተርፕራይዝ እና የሥራ ዕድል ድጋፍ አገልግሎት መስኮት',
      whatToBring: [
        'የታደሰ የአራዳ ክፍለ ከተማ የነዋሪነት መታወቂያ',
        'የትምህርት ማስረጃ ወይም የቴክኒክና ሙያ ሥልጠና የምስክር ወረቀት (ካለ)',
        'የንግድ ዕቅድ ወይም የማኅበር መመስረቻ ቃለ-ጉባኤ (ለጥቃቅንና አነስተኛ ድጋፍ)',
        'የወረዳ የሥራ ፈላጊነት ምዝገባ ማረጋገጫ',
      ],
    },
  },
  {
    slug: 'health-services',
    cardImage: img4,
    mainImage: imgMain4,
    en: {
      office: 'Arada Sub-City Health Office & Woreda Health Centres',
      imageAlt: 'Clean modern reception counter inside a community health centre in Arada',
      whatToBring: [
        'Residency ID or referral note (for routine outpatient & community programs)',
        'Community-Based Health Insurance (CBHI) membership card, if enrolled',
        'Previous medical card or maternal/child vaccination booklet (if applicable)',
      ],
    },
    am: {
      office: 'የአራዳ ክፍለ ከተማ ጤና ጽ/ቤት እና የወረዳ ጤና ጣቢያዎች',
      imageAlt: 'በአራዳ ክፍለ ከተማ የሚገኝ ንጹሕ እና ዘመናዊ የጤና ጣቢያ መቀበያ ክፍል',
      whatToBring: [
        'የነዋሪነት መታወቂያ ወይም የሪፈራል ወረቀት',
        'የማኅበረሰብ ጤና መድኅን (CBHI) አባልነት ካርድ (ካለ)',
        'የቀድሞ ሕክምና ካርድ ወይም የእናቶችና ሕፃናት ክትባት ደብተር (እንደ አስፈላጊነቱ)',
      ],
    },
  },
  {
    slug: 'education',
    cardImage: img2,
    mainImage: imgMain2,
    en: {
      office: 'Arada Sub-City Education Office & Woreda Desks',
      imageAlt: 'Education administration desk assisting parents and students in Arada',
      whatToBring: [
        'Parent/guardian residency ID',
        'Student birth certificate or previous school transcript & transfer letter',
        'Recent student passport-size photographs',
      ],
    },
    am: {
      office: 'የአራዳ ክፍለ ከተማ ትምህርት ጽ/ቤት እና የወረዳ ዴስኮች',
      imageAlt: 'ወላጆችን እና ተማሪዎችን የሚያገለግል የትምህርት አስተዳደር ቢሮ',
      whatToBring: [
        'የወላጅ ወይም የአሳዳጊ የነዋሪነት መታወቂያ',
        'የተማሪ የልደት የምስክር ወረቀት ወይም የቀድሞ ትምህርት ቤት ትራንስክሪፕት እና መሸኛ',
        'የተማሪ የቅርብ ጊዜ የፓስፖርት መጠን ፎቶግራፎች',
      ],
    },
  },
  {
    slug: 'sanitation-green-spaces',
    cardImage: img3,
    mainImage: imgMain3,
    en: {
      office: 'Arada Sub-City Cleansing, Beautification & Green Development Office',
      imageAlt: 'Municipal workers maintaining walkways and urban greenery in Addis Ababa',
      whatToBring: [
        'Residency ID or neighbourhood/business representative letter',
        'Exact street/kebele/woreda location details for waste pickup or tree-planting requests',
        'Completed request letter for commercial waste or public-space permit',
      ],
    },
    am: {
      office: 'የአራዳ ክፍለ ከተማ ጽዳት፣ ውበት እና አረንጓዴ ልማት ጽ/ቤት',
      imageAlt: 'በአዲስ አበባ የእግረኛ መንገዶችን እና አረንጓዴ ቦታዎችን የሚያስተካክሉ ሠራተኞች',
      whatToBring: [
        'የነዋሪነት መታወቂያ ወይም የአካባቢ/የንግድ ተቋም ውክልና ደብዳቤ',
        'ለቆሻሻ አነሳስ ወይም ለችግኝ ተከላ ጥያቄ ትክክለኛ የወረዳ እና የአካባቢ አድራሻ',
        'ለንግድ ቆሻሻ አገልግሎት ወይም ለሕዝብ ቦታ አጠቃቀም የተጻፈ የማመልከቻ ደብዳቤ',
      ],
    },
  },
  {
    slug: 'peace-security',
    cardImage: img4,
    mainImage: imgMain4,
    en: {
      office: 'Arada Sub-City Peace & Security Administration Office & Woreda Desks',
      imageAlt: 'Community coordination desk for neighbourhood safety and peace',
      whatToBring: [
        'Valid residency ID',
        'Brief written statement of the community safety issue or coordination request',
        'Supporting woreda referral or community committee letter (where applicable)',
      ],
    },
    am: {
      office: 'የአራዳ ክፍለ ከተማ ሰላም እና ጸጥታ አስተዳደር ጽ/ቤት እና የወረዳ ዴስኮች',
      imageAlt: 'ለአካባቢ ደኅንነት እና ሰላም ማኅበረሰባዊ ቅንጅት የሚደረግበት ጽ/ቤት',
      whatToBring: [
        'የታደሰ የነዋሪነት መታወቂያ',
        'የማኅበረሰብ ደኅንነት ጉዳይ ወይም የቅንጅት ጥያቄ አጭር የጽሑፍ ማመልከቻ',
        'ተገቢ የወረዳ ወይም የአካባቢ ኮሚቴ ደጋፊ ደብዳቤ (እንደ አስፈላጊነቱ)',
      ],
    },
  },
];

export function getServices(lang: Lang): ServiceDetail[] {
  const dict = lang === 'am' ? am : en;
  const hours = sanitizePublicText(dict.contact.hours);

  return dict.services.items.map((item, idx) => {
    const meta = SERVICE_META[idx];
    const localizedMeta = meta[lang];
    return {
      slug: meta.slug,
      icon: item.icon,
      title: item.title,
      text: item.text,
      office: localizedMeta.office,
      hours,
      whatToBring: [...localizedMeta.whatToBring],
      cardImage: meta.cardImage,
      mainImage: meta.mainImage,
      imageAlt: localizedMeta.imageAlt,
      guidePath: meta.guidePath
        ? lang === 'am'
          ? `/am${meta.guidePath}`
          : meta.guidePath
        : undefined,
    };
  });
}

export function getServiceBySlug(lang: Lang, slug: string): ServiceDetail | undefined {
  return getServices(lang).find(s => s.slug === slug);
}

export const SERVICE_SLUGS = SERVICE_META.map(s => s.slug);
