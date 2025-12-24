import { ReactNode } from 'react';

export interface SectionProps {
  id?: string;
  className?: string;
}

export interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export interface StatCardProps {
  icon: ReactNode;
  value: string;
  label: string;
  description: string;
  suffix?: string;
}

export interface TeamMemberProps {
  name: string;
  role: string;
  focus: string;
  bio: string;
  imageUrl: string;
  linkedinUrl?: string;
}

export interface ProcessStepProps {
  step: number;
  title: string;
  description: string;
  icon: ReactNode;
}