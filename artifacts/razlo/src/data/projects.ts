import { Project, Category } from '../types/project';

export const CATEGORIES: Category[] = ['All', 'Web Development', 'Video Production', 'Graphic Authority', 'AI Media'];

export function isYouTubeUrl(url: string): boolean {
  return url.includes('youtube.com') || url.includes('youtu.be');
}

export function convertToYouTubeEmbed(url: string): string {
  // Handle youtu.be/VIDEO_ID
  const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;
  
  // Handle youtube.com/watch?v=VIDEO_ID
  const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
  if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;
  
  return url;
}

export const PROJECTS: Project[] = [
  {
    id: '01',
    title: 'veloria',
    category: 'Web Development',
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1772994247/veloria-git-main-rafael-bulezis-projects.vercel.app__sycozm.webp',
    description: "Veloria is a premier seafood destination on the Luanda coastline, blending fresh Atlantic flavors with sophisticated, panoramic ocean views. The experience celebrates Angola's rich maritime heritage through a refined, seasonal menu served in an elegant, sun-drenched setting.",
    techStack: ['React', 'Three.js', 'GSAP', 'WebGL', 'Gemini 2.0'],
    year: '2025',
    liveSiteUrl: 'https://veloria-git-main-rafael-bulezis-projects.vercel.app',
    gallery: [
      'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1773059854/rafael-bulezi-restaurant-demo-velor.vercel.app__7_lvjupf.jpg',
      'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1773060423/rafael-bulezi-restaurant-demo-velor.vercel.app__8_tydoky.jpg',
      'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1773062216/rafael-bulezi-restaurant-demo-velor.vercel.app__10_1_azyjew.webp',
      'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1773059006/rafael-bulezi-restaurant-demo-velor.vercel.app__i4d0lj.jpg',
      'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1773062317/rafael-bulezi-restaurant-demo-velor.vercel.app__11_vvqe0f.jpg',
      'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1773064773/rafael-bulezi-restaurant-demo-velor.vercel.app__12_bn7t2y.webp',
      'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1773059438/rafael-bulezi-restaurant-demo-velor.vercel.app__5_j7t5m4.jpg',
    ]
  },
  {
    id: '02',
    title: 'law and order',
    category: 'Video Production',
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1773073079/Whisk_c451e4d9353ac399ab1438a486573712dr_d8hsrf.jpg',
    videoUrl: 'https://youtu.be/F8s7b0EvDPs?si=G9GgY_6LK17Vxkak',
    fullVideoUrl: 'https://youtu.be/F8s7b0EvDPs?si=G9GgY_6LK17Vxkak',
    description: 'A short film on law and order and what happens without them.',
    techStack: ['Premiere Pro', 'After Effects', 'Stable Diffusion'],
    year: '2026',
  },
  {
    id: '03',
    title: 'DJP BANNER',
    category: 'Graphic Authority',
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1773080570/stay_tune_to_hear_others_perspective_yi0sj1.webp',
    description: 'Brand identity system for a modern art museum in Tokyo.',
    techStack: ['Illustrator', 'Blender', 'Photoshop'],
    year: '2024',
  },
  {
    id: '04',
    title: 'Cakes do Owi',
    category: 'Web Development',
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/q_auto,f_auto,w_1920/v1777219418/cakes-do-owi.vercel.app__6_x6vred.webp',
    description: 'A premium digital storefront and ordering ecosystem for a boutique cake studio, focusing on visual indulgence and seamless user flow.',
    techStack: ['React', 'Framer Motion', 'Tailwind CSS', 'Cloudinary'],
    year: '2026',
    liveSiteUrl: 'https://cakes-do-owi.vercel.app',
    gallery: [
      'https://res.cloudinary.com/dv9jpkgrs/image/upload/q_auto,f_auto,w_1920/v1777219418/cakes-do-owi.vercel.app__6_x6vred.webp',
      'https://res.cloudinary.com/dv9jpkgrs/image/upload/q_auto,f_auto,w_1920/v1777219417/cakes-do-owi.vercel.app__5_jl99eb.webp',
      'https://res.cloudinary.com/dv9jpkgrs/image/upload/q_auto,f_auto,w_1920/v1777219419/cakes-do-owi.vercel.app__1_q7eaic.webp',
      'https://res.cloudinary.com/dv9jpkgrs/image/upload/q_auto,f_auto,w_1920/v1777219423/cakes-do-owi.vercel.app__epginh.jpg',
    ]
  },
  {
    id: '05',
    title: 'SERVO FIEL',
    category: 'AI Media',
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1775849229/Commercial_editorial_photography__202604102024_c5igab.jpg',
    description: 'Directing the company to a new era of media production and content creation through AI-driven editorial. Elevating the company from the unknown to a known entity with global visual standards.',
    techStack: ['Stable Diffusion', 'Midjourney', 'After Effects'],
    year: '2026',
    gallery: [
      'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1775849229/Commercial_editorial_photography__202604102024_c5igab.jpg',
    ]
  },
  {
    id: '06',
    title: 'LYKON ARCHIVE',
    category: 'Video Production',
    image: 'https://res.cloudinary.com/dv9jpkgrs/image/upload/v1773073079/Whisk_c451e4d9353ac399ab1438a486573712dr_d8hsrf.jpg',
    videoUrl: 'https://res.cloudinary.com/dv9jpkgrs/video/upload/v1773607961/lykon_for_razlos_c4abve.mov',
    description: 'Elevating commodity into aspirational objects through high-fidelity visual architecture. A cinematic experience that creates a moving and memorable brand memory.',
    techStack: ['DaVinci Resolve', 'After Effects', 'Topaz AI'],
    year: '2026',
  },
];
