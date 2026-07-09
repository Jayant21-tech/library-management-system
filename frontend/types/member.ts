export interface Member {
  id: number;
  membership_number: string;
  full_name: string;
  email: string;
  phone: string;
  address: string | null;
  status: string;
}