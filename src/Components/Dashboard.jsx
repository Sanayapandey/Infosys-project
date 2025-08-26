import "./Dashboard.css";

import React, { useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";

export default function Dashboard({ onLogout }) {
  const [crops, setCrops] = useState([]);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All Types");
  const [filterStatus, setFilterStatus] = useState("All Status");

  const [showForm, setShowForm] = useState(false);
  const [formMode, setFormMode] = useState("add");
  const [editingId, setEditingId] = useState(null);

  const [isImageLoading, setIsImageLoading] = useState(false);
  const [imageError, setImageError] = useState("");

  const qrRefs = useRef({});

  const emptyCrop = {
    name: "",
    type: "Fruit",
    soil: "",
    status: "Planted",
    pesticides: "",
    plantedDate: "",
    harvestDate: "",
    location: "",
    image: null,
  };
  const [newCrop, setNewCrop] = useState(emptyCrop);

  const cropTypes = ["All Types", "Fruit", "Vegetable", "Grain", "Pulse"];
  const statuses = ["All Status", "Planted", "Growing", "Harvested"];

  const filteredCrops = crops.filter(
    (crop) =>
      (search.trim() === "" || crop.name.toLowerCase().includes(search.toLowerCase())) &&
      (filterType === "All Types" || crop.type === filterType) &&
      (filterStatus === "All Status" || crop.status === filterStatus)
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewCrop((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    setImageError("");
    const file = e?.target?.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setImageError("Selected file is not an image.");
      return;
    }

    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      setImageError("Image is too large (max 5MB).");
      return;
    }

    setIsImageLoading(true);
    const reader = new FileReader();
    reader.onload = () => {
      setNewCrop((prev) => ({ ...prev, image: reader.result }));
      setIsImageLoading(false);
    };
    reader.onerror = () => {
      setImageError("Failed to read image file.");
      setIsImageLoading(false);
    };
    reader.readAsDataURL(file);
  };

  const openAddForm = () => {
    setFormMode("add");
    setEditingId(null);
    setNewCrop(emptyCrop);
    setImageError("");
    setShowForm(true);
  };

  const openEditForm = (crop) => {
    setFormMode("edit");
    setEditingId(crop.id);
    setNewCrop({ ...crop });
    setImageError("");
    setShowForm(true);
  };

  const handleAddOrUpdate = (e) => {
    e.preventDefault();
    if (!newCrop.name.trim()) return alert("Crop name cannot be empty!");
    if (
      formMode === "add" &&
      crops.some((c) => c.name.toLowerCase() === newCrop.name.toLowerCase())
    )
      return alert("Crop with this name already exists!");
    if (isImageLoading) return alert("Please wait for the image to finish loading.");

    if (formMode === "add") {
      setCrops((prev) => [...prev, { ...newCrop, id: Date.now() }]);
    } else {
      setCrops((prev) =>
        prev.map((c) => (c.id === editingId ? { ...c, ...newCrop } : c))
      );
    }

    setNewCrop(emptyCrop);
    setShowForm(false);
    setEditingId(null);
    setFormMode("add");
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this crop? This cannot be undone.")) return;
    setCrops((prev) => prev.filter((c) => c.id !== id));
    delete qrRefs.current[id];
  };

  const handleExport = () => {
    const headers = [
      "Name",
      "Type",
      "Soil",
      "Status",
      "Pesticides",
      "Planted Date",
      "Harvest Date",
      "Location",
      "Has Image",
    ];
    const rows = crops.map((c) => [
      c.name,
      c.type,
      c.soil,
      c.status,
      c.pesticides,
      c.plantedDate,
      c.harvestDate,
      c.location,
      c.image ? "Yes" : "No",
    ]);
    const csv = [headers, ...rows]
      .map((r) =>
        r.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "crops.csv";
    link.click();
  };

  const resetFilters = () => {
    setSearch("");
    setFilterType("All Types");
    setFilterStatus("All Status");
  };

  return (
    <div className="dashboard">
      <h2>Welcome to FarmTrack Dashboard</h2>
      <button onClick={onLogout} className="logout-btn">Logout</button>

      <div className="dashboard-actions">
        <button className="export-btn" onClick={handleExport}>Export</button>
        <button className="add-btn" onClick={openAddForm}>+ Add Crop</button>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Search crops..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          {cropTypes.map((t, i) => <option key={i} value={t}>{t}</option>)}
        </select>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          {statuses.map((s, i) => <option key={i} value={s}>{s}</option>)}
        </select>
        <button className="reset-btn" onClick={resetFilters}>Reset Filters</button>
      </div>

      <table className="crop-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Crop</th>
            <th>Type</th>
            <th>Soil Type</th>
            <th>Status</th>
            <th>Pesticides</th>
            <th>Sowing Date</th>
            <th>Maturity Date</th>
            <th>Location</th>
            <th>QR Code</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredCrops.length === 0 ? (
            <tr><td colSpan="11" className="no-data">No crops found.</td></tr>
          ) : (
            filteredCrops.map((c) => (
              <tr key={c.id}>
                <td>{c.image ? <img src={c.image} alt={c.name} className="crop-image"/> : "No Image"}</td>
                <td>{c.name}</td>
                <td>{c.type}</td>
                <td>{c.soil}</td>
                <td>{c.status}</td>
                <td>{c.pesticides}</td>
                <td>{c.plantedDate}</td>
                <td>{c.harvestDate}</td>
                <td>{c.location}</td>
                <td className="qr-cell">
                  <QRCodeCanvas
                    ref={(el) => (qrRefs.current[c.id] = el)}
                    value={JSON.stringify({ name: c.name, type: c.type, location: c.location })}
                    size={64}
                  />
                  <button
                    onClick={() => {
                      const canvas = qrRefs.current[c.id];
                      if (canvas) {
                        const url = canvas.toDataURL("image/png");
                        const link = document.createElement("a");
                        link.href = url;
                        link.download = `${c.name}_QR.png`;
                        link.click();
                      }
                    }}
                    style={{ fontSize: 10, marginTop: 4 }}
                  >
                    Download
                  </button>
                </td>
                <td>
                  <button className="export-btn" onClick={() => openEditForm(c)} style={{ marginRight: 8 }}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(c.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {showForm && (
        <div className="modal">
          <div className="modal-content">
            <h3>{formMode === "add" ? "Add New Crop" : "Edit Crop"}</h3>
            <form onSubmit={handleAddOrUpdate}>
              <input type="text" name="name" placeholder="Crop Name" value={newCrop.name} onChange={handleChange} required/>
              <select name="type" value={newCrop.type} onChange={handleChange} required>
                <option value="">Select Type</option>
                <option value="Cereals">Cereals</option>
                <option value="Fruit">Fruit</option>
                <option value="Vegetable">Vegetable</option>
                <option value="Grain">Grain</option>
                <option value="Oilseed">Oilseed</option>
                <option value="Fibercrop">Fibercrop</option>
                <option value="Pulse">Pulse</option>
              </select>
              <input type="text" name="soil" placeholder="Soil Type" value={newCrop.soil} onChange={handleChange}/>
              <select name="status" value={newCrop.status} onChange={handleChange} required>
                <option value="">Select Status</option>
                <option value="Planted">Planted</option>
                <option value="Growing">Growing</option>
                <option value="Harvested">Harvested</option>
              </select>
              <input type="text" name="pesticides" placeholder="Pesticides" value={newCrop.pesticides} onChange={handleChange}/>
              <input type="date" name="plantedDate" value={newCrop.plantedDate} onChange={handleChange}/>
              <input type="date" name="harvestDate" value={newCrop.harvestDate} onChange={handleChange}/>
              <input type="text" name="location" placeholder="Location" value={newCrop.location} onChange={handleChange}/>
              <input type="file" accept="image/*" onChange={handleImageChange}/>
              {isImageLoading && <div>Loading image preview…</div>}
              {imageError && <div style={{color:"red"}}>{imageError}</div>}
              {!isImageLoading && newCrop.image && <img src={newCrop.image} alt="Preview" className="image-preview"/>}
              <div className="modal-buttons">
                <button type="submit" className="add-btn">{formMode==="add" ? "Add Crop" : "Update Crop"}</button>
                <button type="button" className="delete-btn" onClick={()=>{
                  setShowForm(false); setNewCrop(emptyCrop); setFormMode("add"); setEditingId(null); setImageError("");
                }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
