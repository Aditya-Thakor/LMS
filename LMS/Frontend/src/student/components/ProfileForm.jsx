import { useState } from "react";

export default function ProfileForm({ student }) {

  const [formData, setFormData] = useState({
    name: student.name || "",
    email: student.email || "",
    phone: student.phone || "",
    location: student.location || "",
    bio: student.bio || "",
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  const handleCancel = () => {
    setFormData({
      name: student.name || "",
      email: student.email || "",
      phone: student.phone || "",
      location: student.location || "",
      bio: student.bio || "",
    });

    setIsEditing(false);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

      <div className="mb-6 flex items-center justify-between">

        <div>
          <h2 className="text-xl font-bold text-[#0B1F4D]">
            Personal Information
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage your student profile details
          </p>
        </div>

        {!isEditing && (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="rounded-lg bg-[#0B1F4D] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#163A70]"
          >
            <i className="fa-solid fa-pen-to-square mr-2"></i>
            Edit Profile
          </button>
        )}

      </div>

      <form onSubmit={handleSave} className="space-y-5">

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#0B1F4D] disabled:bg-slate-100"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#0B1F4D] disabled:bg-slate-100"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#0B1F4D] disabled:bg-slate-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Location
            </label>

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#0B1F4D] disabled:bg-slate-100"
            />
          </div>

        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            About Me
          </label>

          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            disabled={!isEditing}
            rows="4"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#0B1F4D] disabled:bg-slate-100"
            placeholder="Write something about yourself..."
          />
        </div>

        {isEditing && (
          <div className="flex justify-end gap-3 border-t border-slate-200 pt-5">

            <button
              type="button"
              onClick={handleCancel}
              className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-[#DC2626] px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
            >
              <i className="fa-solid fa-check mr-2"></i>
              Save Changes
            </button>

          </div>
        )}

      </form>
    </div>
  );
}
