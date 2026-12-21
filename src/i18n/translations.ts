export type Language = 'en' | 'id';
export type PageView = 'home' | 'seafood' | 'dental' | 'miswak';
export type DivisionKey = 'seafood' | 'dental' | 'miswak';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const ASSETS = {
  // Original archived brand assets from livinseaasia.com
  brandHeader: asset('src/assets/images/original/livinsea-header.png'),
  brandEmblem: asset('src/assets/images/original/livinsea-emblem.png'),
  logoSeafood: asset('src/assets/images/original/logo-udang.png'),
  logoDental: asset('src/assets/images/original/logo-gigi.png'),
  logoMiswak: asset('src/assets/images/original/logo-miswak-bundar.png'),
  miswakTitleWordmark: asset('assets/aistudio/Screenshot_2026-12-21_at_12.31.59_PM_bd391379.png'),
  // HD 4:3 recreated card photos matching the original livinseaasia.com imagery
  cardSeafoodQc: asset('assets/aistudio/image_5495003c.png'),
  cardSeafoodSupplier: asset('src/assets/images/seafood_supplier_hd_1797828124053.jpg'),
  cardSeafoodProject: asset('src/assets/images/seafood_project_hd_1797828124339.jpg'),
  cardDentalEducation: asset('src/assets/images/dental_edukasi_hd_1797828125952.jpg'),
  cardDentalTreatment: asset('src/assets/images/dental_tindakan_hd_1797828125510.jpg'),
  cardDentalMaintenance: asset('src/assets/images/dental_perawatan_hd_1797828148031.jpg'),
  cardMiswakFirst: asset('src/assets/images/miswak_first_hd_1797828145871.jpg'),
  cardMiswakTravel: asset('src/assets/images/miswak_travel_hd_1797828149432.jpg'),
  cardMiswakCharity: asset('src/assets/images/miswak_charity_hd_1797828150075.jpg'),
  aboutSeafoodQc: asset('src/assets/images/seafood_supplier_hd_1797828124053.jpg'),
  aboutDentalSuite: asset('src/assets/images/dental_edukasi_hd_1797828125952.jpg'),
  divisionMiswakPhoto: asset('src/assets/images/miswak_first_hd_1797828145871.jpg'),
} as const;

export const CONTACT_INFO = {
  emailSeafood: 'indonesia@livinseaasia.com',
  emailMiswak: 'miswak.id@livinseaasia.com',
  whatsappDisplay: '081216382775',
  whatsappInternational: '6281216382775',
  whatsappSeafoodDisplay: '+62 811-5814-788',
  whatsappSeafoodInternational: '628115814788',
  clinicName: 'Livinsea Pediatric Dental Care',
  address: 'Perumahan Sekardangan Indah Blok F-26, Sekardangan, Sidoarjo, East Java, Indonesia',
  addressId: 'Perumahan Sekardangan Indah Blok F-26, Sekardangan, Sidoarjo, Jawa Timur, Indonesia',
  mapQuery: 'Livinsea Pediatric Dental Care, Perumahan Sekardangan Indah Blok F-26, Sidoarjo, East Java, Indonesia',
  coordinates: {
    lat: -7.4699096,
    lng: 112.7239451,
  },
} as const;

export function buildWhatsAppUrl(
  message: string,
  internationalNumber: string = CONTACT_INFO.whatsappInternational
): string {
  return `https://wa.me/${internationalNumber}?text=${encodeURIComponent(message)}`;
}

export function buildGoogleMapsDirectionsUrl(): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${CONTACT_INFO.coordinates.lat},${CONTACT_INFO.coordinates.lng}`;
}

export interface DivisionContent {
  key: DivisionKey;
  code: 'A' | 'B' | 'C';
  title: string;
  cardTitle: string;
  titleImage?: string;
  originalHeading: string;
  shortDesc: string;
  logoImage: string;
  logoAlt: string;
  featureImage: string;
  featureImageAlt: string;
  hasWhatsApp: boolean;
  hasClinicMap?: boolean;
  whatsAppDisplay?: string;
  whatsAppInternational?: string;
  whatsAppLabel?: string;
  whatsAppMessage?: string;
  email?: string;
  columns: Array<{
    title: string;
    description: string;
    image: string;
    imageAlt: string;
  }>;
  contactHeading: string;
}

export interface TranslationContent {
  meta: {
    siteName: string;
  };
  nav: {
    home: string;
    divisions: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
  };
  home: {
    headlinePrimary: string;
    headlineSecondary: string;
    viewDivisionBtn: string;
  };
  divisions: Record<DivisionKey, DivisionContent>;
  contactSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    seafoodTitle: string;
    seafoodDesc: string;
    dentalMiswakTitle: string;
    dentalMiswakDesc: string;
    whatsappButtonLabel: string;
    whatsappCombinedMessage: string;
    miswakEmailLabel: string;
    addressTitle: string;
    mapTitle: string;
    getDirections: string;
    mapFallbackNote: string;
  };
  divisionPage: {
    breadcrumbHome: string;
    otherDivisions: string;
    emailButtonLabel: string;
    locationTitle: string;
  };
  backToHome: string;
  footer: {
    tagline: string;
    divisionsHeading: string;
    contactHeading: string;
    locationSummary: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    meta: {
      siteName: 'Livinsea Asia',
    },
    nav: {
      home: 'Home',
      divisions: 'Divisions',
      contact: 'Contact Us',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    home: {
      headlinePrimary: 'We aim quality',
      headlineSecondary: 'Our quality services & products',
      viewDivisionBtn: 'Open Division',
    },
    divisions: {
      seafood: {
        key: 'seafood',
        code: 'A',
        title: 'Livinsea-food & inspection',
        cardTitle: 'Livinsea-food & inspection',
        originalHeading: '',
        shortDesc:
          'Seafood QC inspection, supplier sourcing, and factory project setup across Indonesia.',
        logoImage: ASSETS.logoSeafood,
        logoAlt: 'Livinsea-food & inspection circular emblem',
        featureImage: ASSETS.aboutSeafoodQc,
        featureImageAlt: 'Seafood quality control inspection in a clean processing facility',
        hasWhatsApp: true,
        hasClinicMap: false,
        whatsAppDisplay: CONTACT_INFO.whatsappSeafoodDisplay,
        whatsAppInternational: CONTACT_INFO.whatsappSeafoodInternational,
        whatsAppLabel: 'WhatsApp:',
        whatsAppMessage: 'Hello, I would like to get more information about Livinsea-food & inspection.',
        email: CONTACT_INFO.emailSeafood,
        columns: [
          {
            title: 'Seafood QC Inspection',
            description:
              'Indonesia is one of the biggest exporters of seafood in the world. We provide inspection service to help you maintain quality from all of your packers in Indonesia. The budget is fair, honest, and transparent.',
            image: ASSETS.cardSeafoodQc,
            imageAlt: 'Seafood quality control inspection in an Indonesian processing facility',
          },
          {
            title: 'Find & Meet Supplier',
            description:
              'You might find it is difficult to find trusted and reliable suppliers in Indonesia. With us, we can connect you without any pain. We can arrange your trip and become your translator at the same time.',
            image: ASSETS.cardSeafoodSupplier,
            imageAlt: 'Business meeting and partnership verification with seafood suppliers in Indonesia',
          },
          {
            title: 'Set Up New Project',
            description:
              'We can be a part of your new project. Factory layout, quality management system, preparation for certification, and full operational guidance.',
            image: ASSETS.cardSeafoodProject,
            imageAlt: 'Modern seafood factory layout planning and certification preparation',
          },
        ],
        contactHeading: 'For more details, contact us:',
      },
      dental: {
        key: 'dental',
        code: 'B',
        title: 'Livinsea Pediatric Dental Care (Klinik Gigi Anak)',
        cardTitle: 'Livinsea Pediatric Dental Care (Klinik Gigi Anak)',
        originalHeading: '',
        shortDesc:
          'Early oral health education, child-friendly treatment, and preventive dental care.',
        logoImage: ASSETS.logoDental,
        logoAlt: 'Livinsea Pediatric Dental Care (Klinik Gigi Anak) circular emblem',
        featureImage: ASSETS.aboutDentalSuite,
        featureImageAlt: 'Bright pediatric dental clinic suite designed for children',
        hasWhatsApp: true,
        hasClinicMap: true,
        whatsAppLabel: 'Chat via WhatsApp',
        whatsAppMessage:
          'Hello, I would like to get more information about Livinsea Pediatric Dental Care (Klinik Gigi Anak).',
        columns: [
          {
            title: 'Education & Prevention',
            description:
              'Introducing how to care for teeth and oral health to children from an early age is essential. Active participation from parents is the key, and our pediatric dentists will guide you.',
            image: ASSETS.cardDentalEducation,
            imageAlt: 'Pediatric dental education and early oral hygiene guidance for parents and children',
          },
          {
            title: 'Treatment & Care',
            description:
              'Oral and dental health issues in children require specific medical treatments tailored to each child’s physical and emotional needs. Our specialists deliver gentle, appropriate care.',
            image: ASSETS.cardDentalTreatment,
            imageAlt: 'Gentle pediatric dentist caring for a child in a bright clinic',
          },
          {
            title: 'Ongoing Maintenance',
            description:
              'Regular preventive care is vital to keep your child’s teeth and oral health in prime condition as they grow.',
            image: ASSETS.cardDentalMaintenance,
            imageAlt: 'Happy child receiving routine preventive dental checkup',
          },
        ],
        contactHeading: 'Find us at:',
      },
      miswak: {
        key: 'miswak',
        code: 'C',
        title: 'Miswak Toothbrush Indonesia',
        cardTitle: 'Miswak Toothbrush Indonesia',
        titleImage: ASSETS.miswakTitleWordmark,
        originalHeading: '',
        shortDesc:
          'Natural Salvadora persica & quartz toothbrush—practical without toothpaste for 30–45 days.',
        logoImage: ASSETS.logoMiswak,
        logoAlt: 'Miswak Toothbrush circular emblem',
        featureImage: ASSETS.divisionMiswakPhoto,
        featureImageAlt: 'Natural Salvadora persica miswak oral care toothbrushes',
        hasWhatsApp: true,
        hasClinicMap: true,
        whatsAppLabel: 'Chat via WhatsApp',
        whatsAppMessage: 'Hello, I would like to get more information about Miswak Toothbrush.',
        email: CONTACT_INFO.emailMiswak,
        columns: [
          {
            title: 'First in the World',
            description:
              'A toothbrush infused with the natural benefits of siwak wood and natural quartz. No toothpaste required, and usable as often as needed for 30–45 days of daily brushing.',
            image: ASSETS.cardMiswakFirst,
            imageAlt: 'Natural Salvadora persica siwak and quartz toothbrush',
          },
          {
            title: 'For Every Need',
            description:
              'Practical for travel, children, expectant mothers, seniors, children with special needs, bedrest patients, Hajj & Umrah, and everyday oral hygiene.',
            image: ASSETS.cardMiswakTravel,
            imageAlt: 'Practical Miswak toothbrush travel pouch for everyday and journey use',
          },
          {
            title: 'Charity & Benefits',
            description:
              'Every purchase includes a charity contribution allocated to social initiatives, plus complimentary consultation with our specialist dentists.',
            image: ASSETS.cardMiswakCharity,
            imageAlt: 'Community charity contribution and specialist dental consultation benefit',
          },
        ],
        contactHeading: 'Contact us:',
      },
    },
    contactSection: {
      eyebrow: 'Contact Us',
      heading: 'Reach Livinsea Asia',
      subheading:
        'Contact our divisions directly via WhatsApp, email, or visit Livinsea Pediatric Dental Care in Sidoarjo.',
      seafoodTitle: 'Livinsea-food & inspection',
      seafoodDesc:
        'Independent QC inspection, supplier matching, and new factory project assistance in Indonesia.',
      dentalMiswakTitle: 'Pediatric Dental Care & Miswak Toothbrush',
      dentalMiswakDesc:
        'Consultations, clinic schedules, and Miswak Toothbrush inquiries directly via our official WhatsApp admin.',
      whatsappButtonLabel: 'WhatsApp Admin · 081216382775',
      whatsappCombinedMessage:
        'Hello, I would like to get more information about Pediatric Dental Care / Miswak Toothbrush.',
      miswakEmailLabel: 'Miswak Email:',
      addressTitle: 'Clinic Location & Directions',
      mapTitle: 'Livinsea Pediatric Dental Care Google Maps Location',
      getDirections: 'Get Directions',
      mapFallbackNote: 'Open interactive directions directly in Google Maps.',
    },
    divisionPage: {
      breadcrumbHome: 'Home',
      otherDivisions: 'Other Divisions',
      emailButtonLabel: 'Send Email',
      locationTitle: 'Clinic Location & Directions',
    },
    backToHome: 'Back to Home',
    footer: {
      tagline: 'We aim quality — Our quality services & products across Indonesia.',
      divisionsHeading: 'Divisions',
      contactHeading: 'Contact',
      locationSummary: 'Perumahan Sekardangan Indah Blok F-26, Sidoarjo, East Java, Indonesia',
      rights: 'All rights reserved.',
    },
  },
  id: {
    meta: {
      siteName: 'Livinsea Asia',
    },
    nav: {
      home: 'Beranda',
      divisions: 'Divisi',
      contact: 'Hubungi Kami',
      menuOpen: 'Buka menu',
      menuClose: 'Tutup menu',
    },
    home: {
      headlinePrimary: 'Kami mengutamakan kualitas',
      headlineSecondary: 'Layanan & produk berkualitas kami',
      viewDivisionBtn: 'Buka Divisi',
    },
    divisions: {
      seafood: {
        key: 'seafood',
        code: 'A',
        title: 'Livinsea-food & inspection',
        cardTitle: 'Livinsea-food & inspection',
        originalHeading: '',
        shortDesc:
          'Inspeksi QC hasil laut, pencarian pemasok terpercaya, dan pendirian proyek baru di Indonesia.',
        logoImage: ASSETS.logoSeafood,
        logoAlt: 'Logo bundar Livinsea-food & inspection',
        featureImage: ASSETS.aboutSeafoodQc,
        featureImageAlt: 'Inspeksi kontrol kualitas hasil laut di fasilitas pengolahan bersih',
        hasWhatsApp: true,
        hasClinicMap: false,
        whatsAppDisplay: CONTACT_INFO.whatsappSeafoodDisplay,
        whatsAppInternational: CONTACT_INFO.whatsappSeafoodInternational,
        whatsAppLabel: 'WhatsApp:',
        whatsAppMessage:
          'Halo, saya ingin mendapatkan informasi lebih lanjut mengenai Livinsea-food & inspection.',
        email: CONTACT_INFO.emailSeafood,
        columns: [
          {
            title: 'Inspeksi QC Hasil Laut',
            description:
              'Indonesia merupakan salah satu eksportir hasil laut terbesar di dunia. Kami menyediakan layanan inspeksi untuk membantu Anda menjaga kualitas dari seluruh pemasok di Indonesia dengan anggaran yang adil, jujur, dan transparan.',
            image: ASSETS.cardSeafoodQc,
            imageAlt: 'Inspeksi kontrol kualitas hasil laut di fasilitas pengolahan Indonesia',
          },
          {
            title: 'Temukan & Temui Pemasok',
            description:
              'Mencari pemasok hasil laut yang terpercaya di Indonesia sering kali tidak mudah. Bersama kami, Anda dapat terhubung tanpa hambatan—kami juga mengatur perjalanan bisnis sekaligus menjadi penerjemah Anda.',
            image: ASSETS.cardSeafoodSupplier,
            imageAlt: 'Pertemuan bisnis dan verifikasi kemitraan dengan pemasok hasil laut di Indonesia',
          },
          {
            title: 'Persiapan Proyek Baru',
            description:
              'Kami siap menjadi bagian dari proyek baru Anda: tata letak pabrik, sistem manajemen mutu, persiapan sertifikasi, serta pendampingan operasional.',
            image: ASSETS.cardSeafoodProject,
            imageAlt: 'Perencanaan tata letak pabrik hasil laut dan persiapan sertifikasi mutu',
          },
        ],
        contactHeading: 'Untuk informasi lebih lanjut, hubungi kami:',
      },
      dental: {
        key: 'dental',
        code: 'B',
        title: 'Livinsea Pediatric Dental Care (Klinik Gigi Anak)',
        cardTitle: 'Livinsea Pediatric Dental Care (Klinik Gigi Anak)',
        originalHeading: '',
        shortDesc:
          'Edukasi kesehatan gigi anak sejak dini, tindakan ramah anak, dan perawatan rutin.',
        logoImage: ASSETS.logoDental,
        logoAlt: 'Logo bundar Livinsea Pediatric Dental Care (Klinik Gigi Anak)',
        featureImage: ASSETS.aboutDentalSuite,
        featureImageAlt: 'Ruang klinik gigi anak modern yang bersih dan ramah keluarga',
        hasWhatsApp: true,
        hasClinicMap: true,
        whatsAppLabel: 'Chat via WhatsApp',
        whatsAppMessage:
          'Halo, saya ingin mendapatkan informasi lebih lanjut mengenai Livinsea Pediatric Dental Care (Klinik Gigi Anak).',
        columns: [
          {
            title: 'Edukasi & Pencegahan',
            description:
              'Mengenalkan cara menjaga kesehatan gigi & mulut kepada anak sejak dini sangatlah penting. Peran serta aktif dari orang tua adalah kuncinya, dan dokter gigi kami akan membantu Anda.',
            image: ASSETS.cardDentalEducation,
            imageAlt: 'Edukasi kesehatan gigi anak sejak dini bersama orang tua dan dokter gigi',
          },
          {
            title: 'Tindakan & Pengobatan',
            description:
              'Masalah kesehatan gigi dan mulut pada anak membutuhkan tindakan pengobatan yang spesifik mengingat kondisi fisik dan mental setiap anak berbeda. Dokter gigi kami memberikan penanganan yang tepat.',
            image: ASSETS.cardDentalTreatment,
            imageAlt: 'Dokter gigi spesialis anak merawat anak dengan lembut di klinik',
          },
          {
            title: 'Perawatan',
            description:
              'Perawatan berkala adalah bagian penting untuk menjaga kondisi kesehatan gigi dan mulut anak Anda tetap dalam kondisi prima.',
            image: ASSETS.cardDentalMaintenance,
            imageAlt: 'Anak tersenyum saat menjalani pemeriksaan perawatan gigi berkala',
          },
        ],
        contactHeading: 'Temukan kami di:',
      },
      miswak: {
        key: 'miswak',
        code: 'C',
        title: 'Miswak Toothbrush Indonesia',
        cardTitle: 'Miswak Toothbrush Indonesia',
        titleImage: ASSETS.miswakTitleWordmark,
        originalHeading: '',
        shortDesc:
          'Sikat gigi kayu siwak & kuarsa alami—praktis tanpa pasta gigi hingga 30–45 hari pemakaian.',
        logoImage: ASSETS.logoMiswak,
        logoAlt: 'Logo bundar Miswak Toothbrush',
        featureImage: ASSETS.divisionMiswakPhoto,
        featureImageAlt: 'Sikat gigi dan batang kayu siwak alami Salvadora persica',
        hasWhatsApp: true,
        hasClinicMap: true,
        whatsAppLabel: 'Chat via WhatsApp',
        whatsAppMessage:
          'Halo, saya ingin mendapatkan informasi lebih lanjut mengenai Miswak Toothbrush.',
        email: CONTACT_INFO.emailMiswak,
        columns: [
          {
            title: 'Pertama di Dunia',
            description:
              'Sikat gigi yang mengandung khasiat kayu siwak dan kuarsa alami. Tidak perlu memakai pasta gigi dan dapat digunakan sesering mungkin hingga 30–45 hari pemakaian.',
            image: ASSETS.cardMiswakFirst,
            imageAlt: 'Sikat gigi kayu siwak alami Salvadora persica dan kuarsa',
          },
          {
            title: 'Untuk Segala Kebutuhan',
            description:
              'Praktis dibawa untuk perjalanan, digunakan untuk anak-anak, ibu hamil, orang tua, anak berkebutuhan khusus, bedrest, haji & umrah, serta pemakaian sehari-hari.',
            image: ASSETS.cardMiswakTravel,
            imageAlt: 'Kemasan praktis sikat gigi Miswak untuk perjalanan dan kebutuhan harian',
          },
          {
            title: 'Sedekah dan Benefit',
            description:
              'Pada setiap pembelian Anda terdapat bagian sedekah yang disalurkan untuk kegiatan amal/sosial, serta Anda memperoleh konsultasi gratis dengan dokter gigi spesialis kami.',
            image: ASSETS.cardMiswakCharity,
            imageAlt: 'Manfaat sedekah sosial dan konsultasi gratis dokter gigi spesialis',
          },
        ],
        contactHeading: 'Hubungi kami:',
      },
    },
    contactSection: {
      eyebrow: 'Hubungi Kami',
      heading: 'Kontak Livinsea Asia',
      subheading:
        'Hubungi masing-masing divisi kami melalui WhatsApp, email, atau kunjungi Livinsea Pediatric Dental Care di Sidoarjo.',
      seafoodTitle: 'Livinsea-food & inspection',
      seafoodDesc:
        'Layanan inspeksi QC independen, koneksi pemasok terpercaya, dan pendampingan proyek pabrik di Indonesia.',
      dentalMiswakTitle: 'Pediatric Dental Care & Miswak Toothbrush',
      dentalMiswakDesc:
        'Jadwal klinik gigi anak, konsultasi perawatan, serta informasi produk Miswak Toothbrush melalui admin WhatsApp resmi.',
      whatsappButtonLabel: 'WhatsApp Admin · 081216382775',
      whatsappCombinedMessage:
        'Halo, saya ingin mendapatkan informasi lebih lanjut mengenai Pediatric Dental Care / Miswak Toothbrush.',
      miswakEmailLabel: 'Email Miswak:',
      addressTitle: 'Lokasi Klinik & Petunjuk Arah',
      mapTitle: 'Peta Lokasi Google Maps Livinsea Pediatric Dental Care',
      getDirections: 'Petunjuk Arah',
      mapFallbackNote: 'Buka rute perjalanan langsung di Google Maps.',
    },
    divisionPage: {
      breadcrumbHome: 'Beranda',
      otherDivisions: 'Divisi Lainnya',
      emailButtonLabel: 'Kirim Email',
      locationTitle: 'Lokasi Klinik & Petunjuk Arah',
    },
    backToHome: 'Kembali ke Beranda',
    footer: {
      tagline: 'Kami mengutamakan kualitas — Layanan & produk berkualitas kami di Indonesia.',
      divisionsHeading: 'Divisi',
      contactHeading: 'Kontak',
      locationSummary: 'Perumahan Sekardangan Indah Blok F-26, Sidoarjo, Jawa Timur, Indonesia',
      rights: 'Hak cipta dilindungi.',
    },
  },
};
