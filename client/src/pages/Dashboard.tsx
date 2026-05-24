import { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = () => {
  const [leads, setLeads] = useState<any[]>([]);

  // Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("New");
  const [source, setSource] = useState("Website");

  // Search & Filter States
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterSource, setFilterSource] = useState("");

  // Edit States
  const [editId, setEditId] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const token = localStorage.getItem("token");

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");

    window.location.href = "/login";
  };

  // Fetch Leads
  const fetchLeads = async () => {
    try {

      const response = await axios.get(
        `http://localhost:5000/api/leads?search=${search}&status=${filterStatus}&source=${filterSource}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setLeads(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, [search, filterStatus, filterSource]);

  // Analytics
  const totalLeads = leads.length;

  const newLeads = leads.filter(
    (lead) => lead.status === "New"
  ).length;

  const contactedLeads = leads.filter(
    (lead) => lead.status === "Contacted"
  ).length;

  const qualifiedLeads = leads.filter(
    (lead) => lead.status === "Qualified"
  ).length;

  // Edit Lead
  const handleEditLead = (lead: any) => {
    setName(lead.name);
    setEmail(lead.email);
    setStatus(lead.status);
    setSource(lead.source);

    setEditId(lead._id);

    setIsEditing(true);
  };

  // Add or Update Lead
  const handleAddLead = async () => {
    try {

      if (isEditing) {

        await axios.put(
          `http://localhost:5000/api/leads/update/${editId}`,
          {
            name,
            email,
            status,
            source
          },
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        alert("Lead Updated Successfully");

        setIsEditing(false);
        setEditId("");

      } else {

        await axios.post(
          "http://localhost:5000/api/leads/create",
          {
            name,
            email,
            status,
            source
          },
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        alert("Lead Added Successfully");
      }

      fetchLeads();

      setName("");
      setEmail("");
      setStatus("New");
      setSource("Website");

    } catch (error) {
      console.log(error);
    }
  };

  // Delete Lead
  const handleDeleteLead = async (id: string) => {
    try {

      await axios.delete(
        `http://localhost:5000/api/leads/delete/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Lead Deleted Successfully");

      fetchLeads();

    } catch (error) {
      console.log(error);
    }
  };

  // Update Status
  const handleStatusChange = async (
    id: string,
    newStatus: string
  ) => {
    try {

      await axios.put(
        `http://localhost:5000/api/leads/update/${id}`,
        {
          status: newStatus
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      fetchLeads();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold text-blue-600">
          Smart Leads CRM
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>

      {/* Analytics Cards */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-gray-500 text-lg">
            Total Leads
          </h2>

          <p className="text-3xl font-bold mt-2">
            {totalLeads}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-gray-500 text-lg">
            New Leads
          </h2>

          <p className="text-3xl font-bold text-blue-600 mt-2">
            {newLeads}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-gray-500 text-lg">
            Contacted
          </h2>

          <p className="text-3xl font-bold text-yellow-500 mt-2">
            {contactedLeads}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-gray-500 text-lg">
            Qualified
          </h2>

          <p className="text-3xl font-bold text-green-600 mt-2">
            {qualifiedLeads}
          </p>
        </div>

      </div>

      {/* Filters */}

      <div className="bg-white rounded-2xl shadow-md p-6 mb-8">

        <h2 className="text-2xl font-bold mb-4">
          Search & Filters
        </h2>

        <div className="flex flex-col md:flex-row gap-4">

          <input
            type="text"
            placeholder="Search by name or email"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="border border-gray-300 rounded-lg p-3 flex-1"
          />

          <select
            value={filterStatus}
            onChange={(e) =>
              setFilterStatus(e.target.value)
            }
            className="border border-gray-300 rounded-lg p-3"
          >
            <option value="">All Status</option>

            <option value="New">New</option>

            <option value="Contacted">
              Contacted
            </option>

            <option value="Qualified">
              Qualified
            </option>

          </select>

          <select
            value={filterSource}
            onChange={(e) =>
              setFilterSource(e.target.value)
            }
            className="border border-gray-300 rounded-lg p-3"
          >
            <option value="">All Sources</option>

            <option value="Website">
              Website
            </option>

            <option value="Instagram">
              Instagram
            </option>

            <option value="LinkedIn">
              LinkedIn
            </option>

          </select>

        </div>

      </div>

      {/* Add Lead */}

      <div className="bg-white rounded-2xl shadow-md p-6 mb-8">

        <h2 className="text-2xl font-bold mb-4">
          {isEditing
            ? "Edit Lead"
            : "Add Lead"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">

          <input
            type="text"
            placeholder="Lead Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="border border-gray-300 rounded-lg p-3"
          />

          <input
            type="email"
            placeholder="Lead Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="border border-gray-300 rounded-lg p-3"
          />

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
            className="border border-gray-300 rounded-lg p-3"
          >
            <option value="New">New</option>

            <option value="Contacted">
              Contacted
            </option>

            <option value="Qualified">
              Qualified
            </option>

          </select>

          <select
            value={source}
            onChange={(e) =>
              setSource(e.target.value)
            }
            className="border border-gray-300 rounded-lg p-3"
          >
            <option value="Website">
              Website
            </option>

            <option value="Instagram">
              Instagram
            </option>

            <option value="LinkedIn">
              LinkedIn
            </option>

          </select>

          <button
            onClick={handleAddLead}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-3 font-semibold"
          >
            {isEditing
              ? "Update Lead"
              : "Add Lead"}
          </button>

        </div>

      </div>

      {/* Leads Table */}

      <div className="bg-white rounded-2xl shadow-md p-6 overflow-x-auto">

        <h2 className="text-2xl font-bold mb-4">
          All Leads
        </h2>

        <table className="w-full border-collapse">

          <thead>

            <tr className="bg-gray-100">

              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Email
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Source
              </th>

              <th className="p-4 text-left">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {leads.map((lead) => (

              <tr
                key={lead._id}
                className="border-b"
              >

                <td className="p-4">
                  {lead.name}
                </td>

                <td className="p-4">
                  {lead.email}
                </td>

                <td className="p-4">

                  <select
                    value={lead.status}
                    onChange={(e) =>
                      handleStatusChange(
                        lead._id,
                        e.target.value
                      )
                    }
                    className="border rounded-lg p-2"
                  >
                    <option value="New">
                      New
                    </option>

                    <option value="Contacted">
                      Contacted
                    </option>

                    <option value="Qualified">
                      Qualified
                    </option>

                  </select>

                </td>

                <td className="p-4">
                  {lead.source}
                </td>

                <td className="p-4">

                  <button
                    onClick={() =>
                      handleEditLead(lead)
                    }
                    className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-lg mr-3"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() =>
                      handleDeleteLead(
                        lead._id
                      )
                    }
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Dashboard;