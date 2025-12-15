import {
  GraduationCap,
  School,
  CalendarDays,
  ClipboardCheck,
  UserCheck,
  BookOpen,
  History,
} from 'lucide-react'
import { SidebarSection } from '@/types/sidebar'

export const managementSections: SidebarSection[] = [
  {
    title: 'Academic Management',
    items: [
      {
        name: 'Students',
        href: '/management/students',
        icon: <GraduationCap />,
        children: [
          {
            name: 'Active Students',
            href: '/management/students/active',
            icon: <div />,
          },
          {
            name: 'Alumni / Graduated',
            href: '/management/students/alumni',
            icon: <div />,
          },
          {
            name: 'Drop Out',
            href: '/management/students/drop-out',
            icon: <div />,
          },
        ],
      },
      {
        name: 'Classes / Courses',
        href: '/management/classes',
        icon: <School />,
        children: [
          {
            name: 'Ongoing Classes',
            href: '/management/classes/ongoing',
            icon: <div />,
          },
          {
            name: 'Class History',
            href: '/management/classes/history',
            icon: <div />,
          },
        ],
      },
      {
        name: 'Schedules',
        href: '/management/schedules',
        icon: <CalendarDays />,
        // Jadwal pelajaran mingguan (Roster)
      },
      {
        name: 'Attendance',
        href: '/management/attendance',
        icon: <ClipboardCheck />,
        // Absensi harian murid & guru
      },
    ],
  },
  {
    title: 'Staff & Resources',
    items: [
      {
        name: 'Teachers',
        href: '/management/teachers',
        icon: <UserCheck />,
        // Data guru, sertifikasi, dan performa mengajar
      },
      {
        name: 'Materials / Syllabus',
        href: '/management/materials',
        icon: <BookOpen />,
        // Bank Soal, Modul PDF, Rencana Pembelajaran (RPP)
      },
    ],
  },
]
