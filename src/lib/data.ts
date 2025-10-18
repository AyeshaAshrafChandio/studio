import type { Document, Queue, SharingLog } from "@/lib/types";
import { FileText, HeartPulse, Briefcase, GraduationCap, Building, Landmark, Hospital } from "lucide-react";

export const documents: Document[] = [
  { id: 'doc1', name: 'National ID Card', type: 'Personal', uploadDate: '2023-10-15', icon: FileText },
  { id: 'doc2', name: 'Bachelor\'s Degree', type: 'Education', uploadDate: '2023-09-20', icon: GraduationCap },
  { id: 'doc3', name: 'Health Insurance', type: 'Health', uploadDate: '2023-11-01', icon: HeartPulse },
  { id: 'doc4', name: 'Employment Contract', type: 'Official', uploadDate: '2023-08-05', icon: Briefcase },
  { id: 'doc5', name: 'Passport', type: 'Personal', uploadDate: '2023-10-28', icon: FileText },
  { id: 'doc6', name: 'Blood Test Results', type: 'Health', uploadDate: '2023-11-05', icon: HeartPulse },
];

export const queues: Queue[] = [
  { id: 'q1', organization: 'City Hospital', yourToken: 105, currentToken: 88, estimatedWaitTime: 15, icon: Hospital },
  { id: 'q2', organization: 'Downtown Bank', yourToken: 42, currentToken: 30, estimatedWaitTime: 25, icon: Landmark },
  { id: 'q3', organization: 'Govt. Records Office', yourToken: 217, currentToken: 190, estimatedWaitTime: 40, icon: Building },
];

export const sharingLogs: SharingLog[] = [
    { id: 'log1', documentName: 'National ID Card', sharedWith: 'City Hospital', date: '2023-11-02', status: 'Shared' },
    { id: 'log2', documentName: 'Bachelor\'s Degree', sharedWith: 'Tech Solutions Inc.', date: '2023-10-25', status: 'Shared' },
    { id: 'log3', documentName: 'Passport', sharedWith: 'International Bank', date: '2023-10-20', status: 'Denied' },
    { id: 'log4', documentName: 'Health Insurance', sharedWith: 'Downtown Clinic', date: '2023-11-05', status: 'Pending' },
];