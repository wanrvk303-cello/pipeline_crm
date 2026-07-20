export interface User {
  id: string;
  email: string;
  full_name: string;
  role: "manager" | "rep";
  avatar_url?: string;
}

export interface Company {
  id: string;
  name: string;
  industry: string | null;
  website: string | null;
  phone: string | null;
  address: string | null;
  created_at: string;
  updated_at: string;
}

export interface Contact {
  id: string;
  company_id: string | null;
  first_name: string;
  last_name: string;
  email: string | null;
  phone: string | null;
  title: string | null;
  created_at: string;
  updated_at: string;
  company?: Company;
  deals?: Deal[];
}

export type DealStage = "lead" | "contacted" | "proposal" | "won" | "lost";

export const DEAL_STAGES: { value: DealStage; label: string; color: string }[] = [
  { value: "lead", label: "Lead", color: "bg-gray-500" },
  { value: "contacted", label: "Contacted", color: "bg-blue-500" },
  { value: "proposal", label: "Proposal", color: "bg-yellow-500" },
  { value: "won", label: "Won", color: "bg-green-500" },
  { value: "lost", label: "Lost", color: "bg-red-500" },
];

export interface Deal {
  id: string;
  contact_id: string | null;
  owner_id: string;
  name: string;
  value: number;
  stage: DealStage;
  expected_close_date: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  contact?: Contact;
  owner?: User;
}

export interface Database {
  companies: Company;
  contacts: Contact;
  deals: Deal;
}

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  pageSize: number;
}
