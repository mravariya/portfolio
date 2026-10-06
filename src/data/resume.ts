import type { ResumeData, ExperienceItem, EducationItem } from '../types/resume';
import rawResume from './resume.json';

// Type assertion ensuring the JSON strictly matches the ResumeData interface
export const resume: ResumeData = rawResume as ResumeData;

export function formatDateRange(start: string, end: string | null, current?: boolean): string {
  const formatMonthYear = (dateStr: string): string => {
    const [year, month] = dateStr.split('-');
    if (!month) return year;
    const monthNames = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];
    const monthIndex = parseInt(month, 10) - 1;
    return `${monthNames[monthIndex] || month} ${year}`;
  };

  const startFormatted = formatMonthYear(start);
  if (current || !end) {
    return `${startFormatted} — Present`;
  }
  return `${startFormatted} — ${formatMonthYear(end)}`;
}

export function getTeachingRoles(experience: ExperienceItem[]): ExperienceItem[] {
  return experience.filter(item => 
    item.role.toLowerCase().includes('educator') ||
    item.organization.toLowerCase().includes('school')
  );
}

export function getWorkshopRoles(experience: ExperienceItem[]): ExperienceItem[] {
  return experience.filter(item => 
    item.role.toLowerCase().includes('trainer') ||
    item.role.toLowerCase().includes('facilitator') ||
    item.organization.toLowerCase().includes('devfolio') ||
    item.organization.toLowerCase().includes('major league hacking')
  );
}

