import { useEffect, useState } from "react";
import axios from "axios";

function AdminUsers() {

  const [users, setUsers] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: ""
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchUsers();
  }, []);

  // =========================
  // FETCH USERS
  // =========================
  const fetchUsers = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/admin/users",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setUsers(res.data);

    } catch (err) {

      console.log(
        err.response?.data || err.message
      );
    }
  };

  // =========================
  // DELETE USER
  // =========================
  const deleteUser = async (id) => {

    const confirmDelete = window.confirm(
      "Delete this user?"
    );

    if (!confirmDelete) return;

    try {

      await axios.delete(
        `http://localhost:5000/admin/users/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("User deleted successfully");

      fetchUsers();

    } catch (err) {

      console.log(
        err.response?.data || err.message
      );
    }
  };

  // =========================
  // EDIT USER
  // =========================
  const editUser = (user) => {

    setEditingId(user.id);

    setForm({
      name: user.name,
      email: user.email,
      role: user.role
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // =========================
  // UPDATE USER
  // =========================
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.put(
        `http://localhost:5000/admin/users/${editingId}`,
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("User updated successfully");

      setEditingId(null);

      setForm({
        name: "",
        email: "",
        role: ""
      });

      fetchUsers();

    } catch (err) {

      console.log(
        err.response?.data || err.message
      );
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-4xl font-bold text-gray-800">
            👥 User Management
          </h1>

          <p className="text-gray-500">
            Manage system users
          </p>

        </div>

        <button
          onClick={fetchUsers}
          className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700"
        >
          Refresh
        </button>

      </div>

      {/* EDIT FORM */}
      {editingId && (

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-lg p-6 mb-8"
        >

          <h2 className="text-2xl font-bold mb-4">
            ✏️ Edit User
          </h2>

          <div className="grid md:grid-cols-3 gap-4">

            <input
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value
                })
              }
              className="border p-3 rounded-xl"
            />

            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value
                })
              }
              className="border p-3 rounded-xl"
            />

            <select
              value={form.role}
              onChange={(e) =>
                setForm({
                  ...form,
                  role: e.target.value
                })
              }
              className="border p-3 rounded-xl"
            >
              <option value="">
                Select Role
              </option>

              <option value="admin">
                Admin
              </option>

              <option value="user">
                User
              </option>

            </select>

          </div>

          <div className="mt-4 flex gap-3">

            <button
              type="submit"
              className="bg-green-600 text-white px-5 py-2 rounded-xl"
            >
              Update User
            </button>

            <button
              type="button"
              onClick={() => {
                setEditingId(null);

                setForm({
                  name: "",
                  email: "",
                  role: ""
                });
              }}
              className="bg-gray-500 text-white px-5 py-2 rounded-xl"
            >
              Cancel
            </button>

          </div>

        </form>

      )}

      {/* USERS TABLE */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-4 text-left">
                ID
              </th>

              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Email
              </th>

              <th className="p-4 text-left">
                Role
              </th>

              <th className="p-4 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {users.length === 0 ? (

              <tr>

                <td
                  colSpan="5"
                  className="text-center p-6 text-gray-500"
                >
                  No users found
                </td>

              </tr>

            ) : (

              users.map((user) => (

                <tr
                  key={user.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4">
                    {user.id}
                  </td>

                  <td className="p-4">
                    {user.name}
                  </td>

                  <td className="p-4">
                    {user.email}
                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-sm text-white ${
                        user.role === "admin"
                          ? "bg-red-500"
                          : "bg-blue-500"
                      }`}
                    >
                      {user.role}
                    </span>

                  </td>

                  <td className="p-4 text-center">

  {user.role === "admin" ? (

    <span className="text-red-500 font-semibold">
      Protected
    </span>

  ) : (

    <div className="flex justify-center gap-3">

      <button
        onClick={() => editUser(user)}
        className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
      >
        Edit
      </button>

      <button
        onClick={() => deleteUser(user.id)}
        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
      >
        Delete
      </button>

    </div>

  )}

</td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default AdminUsers;