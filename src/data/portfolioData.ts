export type ProjectCategory =
  | 'All'
  | 'YouTube Automation'
  | 'TikTok & Facebook'
  | 'Stock Media'
  | 'AI Visuals';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  description: string;
  image: string; // Replace '' with '/images/your-project.jpg' once you add files to /public/images/
  placeholderLabel: string;
  accentGradient: string;
  deliverables: string[];
  workflow: string[];
  tools: string[];
  projectUrl?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'sparkles' | 'clapperboard' | 'share2' | 'database';
  skills: {
    name: string;
    focus: string;
  }[];
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  iconName: 'wand2' | 'youtube' | 'smartphone' | 'layers';
  highlights: string[];
}

export interface ToolItem {
  name: string;
  category: 'AI & Scripting' | 'Video & Motion' | 'Audio & Voice' | 'Publishing & Stock';
  role: string;
}

export interface JourneyStage {
  stage: string;
  phaseLabel: string;
  title: string;
  description: string;
  focusPoints: string[];
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
  platform: 'youtube' | 'tiktok' | 'facebook' | 'adobestock' | 'shutterstock';
}

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Ifra Waheed',
    brandName: 'My Personal Portfolio',
    handle: 'My Personal Portfolio',
    headlinePrefix: 'Crafting Next-Gen Stories with',
    headlineHighlight: 'AI & Digital Media',
    identityBadges: [
      'AI Content Creator',
      'Digital Content Producer',
      'YouTube Automation Enthusiast',
    ],
    heroBio:
      'Aspiring AI Content Creator and Digital Content Producer building end-to-end content systems across YouTube automation, short-form TikTok and Facebook video, and commercial stock media for Adobe Stock and Shutterstock.',
    availabilityLabel: 'Open to creative collaborations & digital production projects',
    location: '',
    email: 'ifra83859@gmail.com',
    portraitImage: '', // Optional: set '/images/profile.jpg' to display a custom portrait
    portraitPlaceholderNote: 'AI Content Creator & Digital Content Producer',
    aboutParagraphs: [
      "Hi, I'm Ifra Waheed, an aspiring AI Content Creator and Digital Content Producer. I enjoy exploring AI-powered creative tools and producing digital content for YouTube, TikTok, Facebook, Adobe Stock, and Shutterstock. My interests include AI video production, short-form storytelling, YouTube automation, and stock media creation. I am continuously learning, experimenting, and developing my creative skills.",
    ],
    aboutPillars: [
      {
        title: 'AI-First Production',
        detail: 'Using generative visual, script, and audio workflows to turn concepts into cohesive media.',
      },
      {
        title: 'Multi-Platform Native',
        detail: 'Tailoring aspect ratios, hooks, pacing, and captions for YouTube, TikTok, and Facebook.',
      },
      {
        title: 'Stock Contributor Mindset',
        detail: 'Creating clean, trend-aware visual assets with accurate titles and keyword metadata.',
      },
    ],
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Services', href: '#services' },
    { label: 'Tools', href: '#tools' },
    { label: 'Projects', href: '#projects' },
    { label: 'Journey', href: '#journey' },
    { label: 'Contact', href: '#contact' },
  ],

  skillGroups: [
    {
      id: 'ai-creation',
      title: 'AI Content & Prompt Engineering',
      subtitle: 'Directing generative models with precision and visual consistency.',
      iconName: 'sparkles',
      skills: [
        { name: 'Visual Prompt Crafting', focus: 'Style consistency, lighting, & composition' },
        { name: 'AI Script & Hook Ideation', focus: 'Retention-oriented story structuring' },
        { name: 'AI Image-to-Video Direction', focus: 'Camera motion & scene transitions' },
        { name: 'Voice & Narration Synthesis', focus: 'Tone pacing & script-to-speech' },
      ],
    },
    {
      id: 'video-automation',
      title: 'Video Production & Automation',
      subtitle: 'Repeatable pipelines built for consistent, scalable output.',
      iconName: 'clapperboard',
      skills: [
        { name: 'Faceless YouTube Workflows', focus: 'Script, voice, B-roll & edit assembly' },
        { name: 'Timeline Editing & Pacing', focus: 'Rhythm, sound design, & motion text' },
        { name: 'Template-Driven Production', focus: 'Modular scenes & reusable presets' },
        { name: 'Thumbnail Concepting', focus: 'High-contrast composition & focal hierarchy' },
      ],
    },
    {
      id: 'short-form',
      title: 'Short-Form & Social Content',
      subtitle: 'Adapting ideas for vertical feeds on TikTok and Facebook.',
      iconName: 'share2',
      skills: [
        { name: '9:16 Vertical Framing', focus: 'Safe-zone layout & mobile readability' },
        { name: '3-Second Opening Hooks', focus: 'Visual pattern interrupts & curiosity gaps' },
        { name: 'Dynamic Captions & Subtitles', focus: 'Word-level pacing & visual emphasis' },
        { name: 'Cross-Platform Repurposing', focus: 'Long-form clips to Reels & TikToks' },
      ],
    },
    {
      id: 'stock-media',
      title: 'Stock Media & Metadata',
      subtitle: 'Preparing commercial-ready assets for contributor libraries.',
      iconName: 'database',
      skills: [
        { name: 'Adobe Stock Contributor Prep', focus: 'Quality checks & asset curation' },
        { name: 'Shutterstock Asset Packaging', focus: 'Clean framing & commercial usability' },
        { name: 'SEO Titles & Keywording', focus: 'Searchable tagging without spam' },
        { name: 'Visual Niche Research', focus: 'Evergreen & seasonal visual concepts' },
      ],
    },
  ] satisfies SkillGroup[],

  services: [
    {
      id: 'svc-ai-content',
      title: 'AI-Powered Content Creation',
      tagline: 'Concept-to-publish generative visuals & storytelling',
      description:
        'Designing original visual narratives, concept visuals, and AI-assisted media sequences tailored for modern digital audiences and creative brands.',
      iconName: 'wand2',
      highlights: [
        'Custom AI visual direction & cohesive aesthetic styling',
        'AI-assisted script drafting and narrative flow',
        'Multi-format assets ready for web and social feeds',
      ],
    },
    {
      id: 'svc-yt-automation',
      title: 'YouTube Automation Production',
      tagline: 'Structured faceless video & channel workflow design',
      description:
        'Building repeatable production workflows for faceless and educational YouTube content—combining research, scripting, AI voiceover, visual assembly, and packaging.',
      iconName: 'youtube',
      highlights: [
        'End-to-end topic-to-timeline production structure',
        'Cohesive narration, B-roll, motion graphics & SFX',
        'Title and thumbnail concept alignment',
      ],
    },
    {
      id: 'svc-short-form',
      title: 'TikTok & Facebook Video Editing',
      tagline: 'Scroll-stopping vertical videos engineered for mobile feeds',
      description:
        'Producing punchy vertical videos for TikTok and Facebook Reels with clear visual hooks, clean kinetic subtitles, and engaging audio pacing.',
      iconName: 'smartphone',
      highlights: [
        '9:16 vertical storytelling & mobile-first framing',
        'Fast-paced cuts with crisp animated captions',
        'Content adaptation from long-form scripts or clips',
      ],
    },
    {
      id: 'svc-stock-media',
      title: 'Stock Media Asset Production',
      tagline: 'Commercial visuals curated for Adobe Stock & Shutterstock',
      description:
        'Creating clean, high-utility stock images, backgrounds, and motion clips crafted with contributor guidelines, visual polish, and accurate keywording.',
      iconName: 'layers',
      highlights: [
        'Trend-aligned concepts for business, tech & lifestyle',
        'Artifact inspection & resolution quality control',
        'Structured titles, categories, and keyword metadata',
      ],
    },
  ] satisfies ServiceItem[],

  tools: [
    { name: 'ChatGPT / Claude', category: 'AI & Scripting', role: 'Ideation, script outlines & prompt iteration' },
    { name: 'Midjourney / Flux', category: 'AI & Scripting', role: 'Concept art, stock visuals & scene frames' },
    { name: 'Runway / Kling / Sora', category: 'AI & Scripting', role: 'AI video generation & motion shots' },
    { name: 'CapCut / Premiere Pro', category: 'Video & Motion', role: 'Timeline assembly, pacing & color' },
    { name: 'After Effects / Remotion', category: 'Video & Motion', role: 'Motion graphics & programmatic templates' },
    { name: 'Canva / Photoshop', category: 'Video & Motion', role: 'Thumbnails, cleanup & asset prep' },
    { name: 'ElevenLabs', category: 'Audio & Voice', role: 'Natural AI narration & voice styling' },
    { name: 'Audacity / SFX Libraries', category: 'Audio & Voice', role: 'Audio cleanup, risers & sound beds' },
    { name: 'YouTube Studio', category: 'Publishing & Stock', role: 'Packaging, scheduling & metadata' },
    { name: 'TikTok & Meta Suite', category: 'Publishing & Stock', role: 'Short-form publishing & formatting' },
    { name: 'Adobe Stock', category: 'Publishing & Stock', role: 'Stock contributor submissions & tagging' },
    { name: 'Shutterstock', category: 'Publishing & Stock', role: 'Stock portfolio uploads & keywording' },
  ] satisfies ToolItem[],

  projects: [
    {
      id: 'proj-yt-docu',
      title: 'Faceless Tech & Future Explained',
      category: 'YouTube Automation',
      summary: 'A modular 16:9 YouTube automation video pipeline combining scripted narration, AI cinema frames, and kinetic callouts.',
      description:
        'A faceless long-form YouTube workflow concept demonstrating how topic research, structured scripting, synthetic voiceover, and layered B-roll come together into a cohesive documentary-style video.',
      image: '',
      placeholderLabel: '16:9 YouTube Concept Preview',
      accentGradient: 'from-purple-600/35 via-indigo-600/20 to-blue-600/35',
      deliverables: ['Full Script & Hook Outline', '16:9 Edited Video Assembly', 'Thumbnail Concept Mockup'],
      workflow: [
        'Topic & angle framing for high viewer curiosity',
        'AI visual storyboard + consistent frame styling',
        'Voiceover pacing, ambient sound bed, and clean transitions',
      ],
      tools: ['ChatGPT', 'Midjourney', 'ElevenLabs', 'Premiere Pro'],
      projectUrl: '#contact',
    },
    {
      id: 'proj-short-series',
      title: 'Vertical AI Facts & Visual Micro-Stories',
      category: 'TikTok & Facebook',
      summary: 'A 9:16 vertical video format crafted for TikTok and Facebook Reels with tight hooks and animated captions.',
      description:
        'A short-form production concept for mobile feeds, designed around an immediate opening visual, rhythmic pacing under 60 seconds, and high-contrast subtitles readable without clutter.',
      image: '',
      placeholderLabel: '9:16 Vertical Reel Preview',
      accentGradient: 'from-blue-600/35 via-purple-600/25 to-fuchsia-600/30',
      deliverables: ['9:16 Vertical Master Export', 'Dynamic Caption Template', 'Platform-Ready Cover Frame'],
      workflow: [
        '1-sentence hook crafted for the first 3 seconds',
        'Fast-cut AI motion clips synced to beat markers',
        'Safe-zone subtitle placement for TikTok & Facebook UI',
      ],
      tools: ['Runway', 'ElevenLabs', 'CapCut', 'Canva'],
      projectUrl: '#contact',
    },
    {
      id: 'proj-stock-collection',
      title: 'Commercial Abstract & Tech Stock Pack',
      category: 'Stock Media',
      summary: 'Curated series of clean, high-resolution visuals and loops prepared for Adobe Stock and Shutterstock.',
      description:
        'A stock media production concept showcasing clean negative space for designer copy, artifact-free upscaling, and structured keyword/title metadata ready for contributor portals.',
      image: '',
      placeholderLabel: 'Stock Contributor Grid Preview',
      accentGradient: 'from-indigo-600/35 via-cyan-600/20 to-purple-600/35',
      deliverables: ['High-Res Visual Set', 'Seamless Background Loops', 'SEO Title & Keyword Sheet'],
      workflow: [
        'Researching evergreen commercial & technology visual themes',
        'Generating and inspecting clean, trademark-free assets',
        'Writing descriptive titles and relevant 25+ keyword sets',
      ],
      tools: ['Midjourney / Flux', 'Photoshop', 'Adobe Stock', 'Shutterstock'],
      projectUrl: '#contact',
    },
    {
      id: 'proj-ai-motion',
      title: 'Cinematic AI Concept Sequence',
      category: 'AI Visuals',
      summary: 'Atmospheric AI-generated visual sequence exploring cohesive lighting, camera motion, and sound design.',
      description:
        'A creative visual study focused on pushing visual consistency across multi-shot AI video scenes—combining style-locked keyframes with subtle camera movement and atmospheric sound design.',
      image: '',
      placeholderLabel: 'AI Visual Study Preview',
      accentGradient: 'from-violet-600/35 via-fuchsia-600/20 to-blue-600/35',
      deliverables: ['Style-Locked Keyframes', 'Image-to-Video Motion Clips', 'Sound-Designed Cut'],
      workflow: [
        'Establishing a unified color palette and lens prompt',
        'Generating consistent anchor frames before animating motion',
        'Color grading and audio layering in post-production',
      ],
      tools: ['Midjourney', 'Kling / Runway', 'After Effects', 'Audacity'],
      projectUrl: '#contact',
    },
  ] satisfies ProjectItem[],

  journey: [
    {
      stage: 'Stage 01',
      phaseLabel: 'Foundation',
      title: 'Discovering AI Media & Digital Storytelling',
      description:
        'Started exploring how generative AI models for text, imagery, and audio could empower solo creators to bring ambitious visual ideas to life.',
      focusPoints: [
        'Prompt engineering fundamentals and visual style control',
        'Understanding narrative pacing and audience attention',
      ],
    },
    {
      stage: 'Stage 02',
      phaseLabel: 'Short-Form Craft',
      title: 'Building TikTok & Facebook Video Workflows',
      description:
        'Focused on vertical 9:16 storytelling—learning how hooks, crisp captions, sound effects, and tight editing shape short-form engagement.',
      focusPoints: [
        '9:16 composition, mobile safe zones, and dynamic text',
        'Repurposing ideas cleanly across TikTok and Facebook video',
      ],
    },
    {
      stage: 'Stage 03',
      phaseLabel: 'Systems & Scale',
      title: 'Developing YouTube Automation Pipelines',
      description:
        'Transitioned into structured long-form workflows—connecting research, scripting, AI voiceover, visual sourcing, and packaging into repeatable steps.',
      focusPoints: [
        'Modular production checklists from idea to final export',
        'Aligning thumbnails, titles, and opening 30-second hooks',
      ],
    },
    {
      stage: 'Stage 04',
      phaseLabel: 'Current Focus',
      title: 'Stock Media Production & Multi-Channel Growth',
      description:
        'Actively expanding creative output across Adobe Stock and Shutterstock contributor portfolios while refining AI-powered video systems.',
      focusPoints: [
        'Producing clean, commercially useful stock imagery & motion',
        'Refining metadata, keywording, and portfolio presentation',
      ],
    },
  ] satisfies JourneyStage[],

  socials: [
    {
      label: 'YouTube',
      handle: 'Profile link unavailable',
      url: '',
      platform: 'youtube',
    },
    {
      label: 'TikTok',
      handle: 'Profile link unavailable',
      url: '',
      platform: 'tiktok',
    },
    {
      label: 'Facebook',
      handle: 'Profile link unavailable',
      url: '',
      platform: 'facebook',
    },
    {
      label: 'Adobe Stock',
      handle: 'Portfolio link unavailable',
      url: '',
      platform: 'adobestock',
    },
    {
      label: 'Shutterstock',
      handle: 'Portfolio link unavailable',
      url: '',
      platform: 'shutterstock',
    },
  ] satisfies SocialLink[],
};
