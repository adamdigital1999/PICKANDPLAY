
export interface SystemRequirements {
  os: string;
  processor?: string;
  memory?: string;
  graphics?: string;
  storage?: string;
  directx?: string;
}

export interface EliteSpecs {
  pc?: {
    os: string;
    cpu_min: string;
    ram_min: string;
    gpu_min: string;
    cpu_rec: string;
    ram_rec: string;
    gpu_rec: string;
    storage: string;
    directx: string;
  };
  console?: {
    title_id: string; // CUSAxxxxx
    region: string;   // USA, EUR, JPN
    firmware: string; // 9.00, 5.05 etc
    format: string;   // PKG, ISO
    dump_tool?: string;
  };
  mobile?: {
    package: string;     // com.rockstar.gtav
    android_ver: string; // 5.0+
    obb_needed: boolean;
    arch: string;        // arm64-v8a
    mod_info?: string;   // Unlimited Money
  };
}

export interface DownloadLink {
  label?: string; // Legacy support
  id?: string;
  name?: string;
  url: string;
  type?: 'main' | 'torrent' | 'update' | 'other';
  size?: string;
  status?: string;
}

export interface SEOData {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  hashtags?: string[];
}

export interface RichArticleSection {
    heading: string;
    content: string;
}

export interface RichFeature {
    title: string;
    desc: string;
    icon: string;
}

export interface InstallStep {
    step_number: number;
    title: string;
    description: string;
}

export interface FAQItem {
    q: string;
    a: string;
}

export interface RichArticleData {
    title: string;
    download_cta_text: string;
    intro: string;
    features_2026?: RichFeature[];
    sections: RichArticleSection[];
    install_steps: InstallStep[];
    scores?: {
        graphics: number;
        gameplay: number;
        story: number;
        value: number;
    };
    pros?: string[];
    cons?: string[];
    pro_tips?: string[];
    values?: string[];
    heritage?: string;
    safe_alternatives?: string[];
    faq?: FAQItem[];
    challenge?: string;
    requirements?: {
        min: string;
        rec: string;
    };
    conclusion?: string;
}

export interface Game {
  id: string;
  slug?: string;
  title: string;
  arabicTitle?: string;
  description: string; // Keep for legacy/cards
  story?: string; 
  features?: string[];
  category: string;
  rating: number;
  image: string;
  icon?: string;
  videoPreview?: string;
  themeColor?: string;
  badges?: string[];
  screenshots: string[];
  size: string;
  version?: string;
  
  // PC Specific
  repack?: string;
  store?: string;
  protection?: string;
  crack?: string;

  // Common
  releaseDate: string;
  lastUpdate?: string;
  downloads: number;
  
  // Requirements
  minReqs: SystemRequirements;
  recReqs: SystemRequirements;
  
  specs?: EliteSpecs;
  installSteps?: string[]; // Legacy
  
  downloadLink: string;
  downloadLinks?: DownloadLink[];
  seo?: SEOData;

  developer?: string;
  publisher?: string;

  // New Rich Data Structure
  richData?: RichArticleData;
  schemaJSON?: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content?: string; // Full content for detail view if needed
  image: string;
  date: string;
  author: string;
  category: string; // News, Review, Guide
  tags?: string[];
  themeColor?: string;
  relatedGameId?: string;
}
