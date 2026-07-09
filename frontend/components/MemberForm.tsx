"use client";

import { useEffect, useState } from "react";
import { MemberCreate } from "@/services/memberService";

interface MemberFormProps {
  initialData?: MemberCreate;
  onSubmit: (member: MemberCreate) => void;
  onCancel: () => void;
  title?: string;
}

const emptyMember: MemberCreate = {
  membership_number: "",
  full_name: "",
  email: "",
  phone: "",
  address: "",
  status: "ACTIVE",
};

export default function MemberForm({
  initialData,
  onSubmit,
  onCancel,
  title,
}: MemberFormProps) {
  const [member, setMember] = useState<MemberCreate>(emptyMember);

  useEffect(() => {
    if (initialData) {
      setMember(initialData);
    } else {
      setMember(emptyMember);
    }
  }, [initialData]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    setMember((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit(member);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border rounded-lg p-6 mb-6 bg-gray-50"
    >
      <h2 className="text-2xl font-semibold mb-4">
        {title || "Member Form"}
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <input
          name="membership_number"
          placeholder="Membership Number"
          value={member.membership_number}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          name="full_name"
          placeholder="Full Name"
          value={member.full_name}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={member.email}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          name="phone"
          placeholder="Phone"
          value={member.phone}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

        <input
          name="address"
          placeholder="Address"
          value={member.address}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          name="status"
          placeholder="Status"
          value={member.status}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />

      </div>

      <div className="mt-4 flex gap-3">

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Cancel
        </button>

      </div>

    </form>
  );
}