import type { Metadata } from 'next';
import PgdcaCourseClient from '@/components/PgdcaCourseClient';

export const metadata: Metadata = {
  title: 'PGDCA & PC-162 Self-Training Course',
  description:
    'Free 6-module self-paced PGDCA & TGPSC PC-162 computer course for Telangana govt employees: Fundamentals, MS Word, Excel, PowerPoint, DBMS/SQL, and Cyber Security.',
};

export default function PgdcaCoursePage() {
  return <PgdcaCourseClient />;
}
