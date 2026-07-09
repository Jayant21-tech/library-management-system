"use client";

import { useEffect, useState } from "react";
import MemberForm from "@/components/MemberForm";
import { Member } from "@/types/member";
import { MemberCreate, getMembers, createMember, updateMember, deleteMember } from "@/services/memberService";

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingMemberId, setEditingMemberId] = useState<number | null>(null);
  const [editingMember, setEditingMember] = useState<MemberCreate | undefined>();

  useEffect(() => { loadMembers(); }, []);

  async function loadMembers() {
    const data = await getMembers();
    setMembers(data);
  }

  async function handleCreate(member: MemberCreate) {
    await createMember(member);
    await loadMembers();
    closeForm();
  }

  async function handleUpdate(member: MemberCreate) {
    if (editingMemberId === null) return;
    await updateMember(editingMemberId, member);
    await loadMembers();
    closeForm();
  }

  async function handleDelete(id: number) {
    if (!window.confirm("Are you sure you want to delete this member?")) return;
    await deleteMember(id);
    await loadMembers();
  }

  function openAddForm() {
    setEditingMember(undefined);
    setEditingMemberId(null);
    setShowForm(true);
  }

  function openEditForm(member: Member) {
    setEditingMemberId(member.id);
    setEditingMember({
      membership_number: member.membership_number,
      full_name: member.full_name,
      email: member.email,
      phone: member.phone,
      address: member.address ?? "",
      status: member.status,
    });
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingMember(undefined);
    setEditingMemberId(null);
  }

  return (
    <main className="max-w-6xl mx-auto p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Members</h1>
        <button onClick={openAddForm} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded">
          + Add Member
        </button>
      </div>

      {showForm && (
        <MemberForm
          title={editingMember ? "Edit Member" : "Add Member"}
          initialData={editingMember}
          onSubmit={editingMember ? handleUpdate : handleCreate}
          onCancel={closeForm}
        />
      )}

      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">Membership No.</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Phone</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id}>
              <td className="border p-2">{member.membership_number}</td>
              <td className="border p-2">{member.full_name}</td>
              <td className="border p-2">{member.email}</td>
              <td className="border p-2">{member.phone}</td>
              <td className="border p-2">{member.status}</td>
              <td className="border p-2">
                <div className="flex gap-2">
                  <button onClick={() => openEditForm(member)} className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded">Edit</button>
                  <button onClick={() => handleDelete(member.id)} className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded">Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
