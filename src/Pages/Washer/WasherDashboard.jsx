// src/pages/washer/WasherDashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PackageForm from "./PackageForm";

const API_BASE = "http://localhost:8080/api/washer/packages";

const WasherDashboard = () => {
  const navigate = useNavigate();
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editing, setEditing] = useState(null); // package to edit or null
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/washer/signin");
      return;
    }
    fetchPackages();
    // eslint-disable-next-line
  }, []);

  const authHeader = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`
  });

  async function fetchPackages() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(API_BASE, { headers: authHeader() });
      if (!res.ok) {
        const body = await res.json().catch(()=>({message: 'Failed to fetch'}));
        throw new Error(body.message || `Failed to fetch (${res.status})`);
      }
      const data = await res.json();
      setPackages(data);
    } catch (err) {
      console.error(err);
      setError(err.message || "Could not load packages");
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(pkg) {
    setError(""); setSuccess("");
    try {
      const res = await fetch(API_BASE, {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify(pkg)
      });
      const body = await res.json().catch(()=>({message: ''}));
      if (!res.ok) throw new Error(body.message || `Create failed (${res.status})`);
      setSuccess("Package created successfully");
      fetchPackages();
    } catch (err) {
      console.error(err);
      setError(err.message || "Create failed");
    }
  }

  async function handleUpdate(id, pkg) {
    setError(""); setSuccess("");
    try {
      const res = await fetch(`${API_BASE}/${id}`, {
        method: "PUT",
        headers: authHeader(),
        body: JSON.stringify(pkg)
      });
      const body = await res.json().catch(()=>({message: ''}));
      if (!res.ok) throw new Error(body.message || `Update failed (${res.status})`);
      setSuccess("Package updated successfully");
      setEditing(null);
      fetchPackages();
    } catch (err) {
      console.error(err);
      setError(err.message || "Update failed");
    }
  }

  async function handleDelete(id) {
    setError(""); setSuccess("");
    if (!window.confirm("Delete this package?")) return;
    try {
      const res = await fetch(`${API_BASE}/${id}`, {
        method: "DELETE",
        headers: authHeader()
      });

      console.log(id,"ididididididdidididididid");

      if (!res.ok) {
        const body = await res.json().catch(()=>({message:''}));
        throw new Error(body.message || `Delete failed (${res.status})`);
      }
      setSuccess("Package deleted successfully");
      fetchPackages();
    } catch (err) {
      console.error(err);
      setError(err.message || "Delete failed");
    }
  }

//   async function handleDelete(pkgId) {
//   // Defensive checks
//   if (pkgId === undefined || pkgId === null) {
//     console.error("handleDelete: missing pkgId", pkgId);
//     alert("Cannot delete: package id is missing.");
//     return;
//   }

//   // normalize id to number
//   const idNum = Number(pkgId);
//   if (Number.isNaN(idNum)) {
//     console.error("handleDelete: invalid pkgId", pkgId);
//     alert("Cannot delete: invalid package id.");
//     return;
//   }

//   // confirm with user
//   const ok = window.confirm("Are you sure you want to delete this package?");
//   if (!ok) return;

//   try {
//     const res = await fetch(`${API_BASE}/${idNum}`, {
//       method: "DELETE",
//       headers: authHeader()
//     });

//     if (res.ok) {
//       // success — refresh list or remove locally
//       alert("Package deleted successfully.");
//       // call your function to refresh packages, e.g. fetchPackages()
//       fetchPackages();
//       return;
//     }

//     // not ok — try to parse body for message
//     let body = null;
//     try {
//       body = await res.json();
//     } catch (e) {
//       // response not JSON
//       console.error("Delete error - non-json response", e);
//     }

//     const errMsg = body?.message || body?.error || `Delete failed (status ${res.status})`;
//     console.error("Delete failed:", errMsg);
//     alert(errMsg);

//   } catch (err) {
//     console.error("Delete request failed:", err);
//     alert("Network error while deleting package. Check console for details.");
//   }
// }

  return (
    <div className="container py-4">
      <h2>Washer Dashboard</h2>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="row">
        <div className="col-md-5">
          <div className="card p-3 mb-3">
            <h5 className="card-title">Create New Package</h5>
            <PackageForm
              initial={{ name: "", description: "", price: "", duration: "" }}
              onSubmit={pkg => handleCreate(pkg)}
              submitLabel="Create"
            />
          </div>

          {editing && (
            <div className="card p-3 mb-3">
              <h5 className="card-title">Edit Package</h5>
              <PackageForm
                initial={{
                  name: editing.name,
                  description: editing.description,
                  price: editing.price,
                  duration: editing.duration
                }}
                onSubmit={pkg => handleUpdate(editing.id, pkg)}
                submitLabel="Update"
                onCancel={() => setEditing(null)}
              />
            </div>
          )}
        </div>

        <div className="col-md-7">
          <h5>Your Packages</h5>
          {loading ? (
            <div>Loading packages…</div>
          ) : packages.length === 0 ? (
            <div className="text-muted">No packages yet.</div>
          ) : (
            <div className="list-group">
              {packages.map((p) => (
                <div key={p.id} className="list-group-item d-flex justify-content-between align-items-start">
                  <div>
                    <div className="fw-bold">{p.name} — ₹{p.price}</div>
                    <div className="text-muted">{p.description}</div>
                    <small className="text-muted">Duration: {p.duration} hour(s)</small>
                  </div>
                  <div className="d-flex gap-2">
                    <button className="btn btn-sm btn-outline-primary" onClick={() => setEditing(p)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WasherDashboard;
