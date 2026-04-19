
export interface NavItem {
  label: string;
  path: string;
  subItems?: NavItem[];
}

export interface NewsItem {
  id: number;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  imageUrl: string;
}

export interface EventItem {
  id: number;
  title: string;
  date: string;
  location: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  description: string;
  features: string[];
}

export interface DocumentItem {
  id: number;
  title: string;
  type: string;
  size: string;
  date: string;
  fileData?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image?: string;
}

export interface Partner {
  id: number;
  name: string;
  logoUrl: string;
  coverImage: string;
  websiteUrl: string;
}

export interface Procedure {
  title: string;
  description: string;
  requirements: string[];
  cost: string;
  delay: string;
}

export interface Project {
  id: number;
  title: string;
  category: 'Infrastructure' | 'Environnement' | 'Digital' | 'Social' | 'Éducation';
  status: 'En cours' | 'Livré' | 'En étude';
  description: string;
  budget: string;
  imageUrl: string;
  impact: string;
}

export interface SiteImage {
  id: string;
  key: string;
  label: string;
  url: string;
  category: 'hero' | 'content' | 'profile' | 'news' | 'video';
  type?: 'image' | 'video';
  videoUrl?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'alert' | 'success';
  timestamp: number;
}

export type UserRole = 'citizen' | 'agent';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
}

export type RequestStatus = 'pending' | 'approved' | 'rejected';

export interface Attachment {
  name: string;
  size: number;
  type: string;
  url: string;
}

export type RequestType = 
  | 'naissance' 
  | 'residence' 
  | 'domicile' 
  | 'mariage' 
  | 'deces' 
  | 'construction'
  | 'certificat_urbanisme'
  | 'domaine_public';

export interface AdminRequest {
  id: string;
  userId: string;
  userName: string;
  email: string;
  type: RequestType;
  status: RequestStatus;
  date: string;
  createdAt: string;
  processedAt?: string;
  data: Record<string, string>;
  attachments: Attachment[];
  adminComment?: string;
  isRead?: boolean;
}
