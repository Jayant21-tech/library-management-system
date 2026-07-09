import api from "./api";
import { Member } from "@/types/member";

export interface MemberCreate {
  membership_number: string;
  full_name: string;
  email: string;
  phone: string;
  address: string;
  status: string;
}

export async function getMembers(): Promise<Member[]> {
  const response = await api.get("/members/");
  return response.data;
}

export async function createMember(member: MemberCreate) {
  const response = await api.post("/members/", member);
  return response.data;
}

export async function updateMember(
  id: number,
  member: MemberCreate
) {
  const response = await api.put(`/members/${id}`, member);
  return response.data;
}

export async function deleteMember(id: number) {
  const response = await api.delete(`/members/${id}`);
  return response.data;
}