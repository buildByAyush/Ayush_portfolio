export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  category: 'AI/ML' | 'Full Stack' | 'Web3/Audio' | 'Cloud/IoT';
  image: string;
  badgeIconName: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  status?: 'Completed' | 'Ongoing' | 'In Progress';
  architecture?: string[];
  keyHighlights?: string[];
  metrics?: { label: string; value: string }[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  url?: string;
  iconName?: string;
}

export interface SkillItem {
  name: string;
  iconName: string;
  category: 'Languages' | 'Frontend' | 'Backend' | 'AI / ML' | 'Databases' | 'Tools';
  description?: string;
  yearsOfExp?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
  iconName: string;
}

export interface BlogPost {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  coverImage: string;
  tags: string[];
  author: {
    name: string;
    avatar: string;
  };
}

export interface CodingProfile {
  platform: string;
  username: string;
  link: string;
  stat: string;
}

export interface AchievementStat {
  value: string;
  label: string;
  subtext?: string;
}
