import { useEffect, useState } from "react";
import "./MenuList.css";
import { useDispatch, useSelector } from "react-redux";
import {
  addFood,
  getFood,
  updateFood,
  deleteFood,
} from "../../redux/Slice/foodSlice";
import toast from "react-hot-toast";

function MenuList() {
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [imagePreview, setImagePreview] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    type: "veg",
    category: "",
    available: true,
    image: null,
  });

  const { allmenus, isLoading } = useSelector((state) => state.food);

  useEffect(() => {
    dispatch(getFood());
  }, [dispatch]);

  const categories = [
    "All",
    "Starter",
    "Main Course",
    "Dessert",
    "Beverages",
    "Snacks",
    "Other",
  ];

  const handleinput = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === "file") {
      const file = files[0];
      setForm({ ...form, image: file });
      if (file) {
        setImagePreview(URL.createObjectURL(file));
      } else {
        setImagePreview(null);
      }
    } else if (type === "checkbox") {
      setForm({ ...form, [name]: checked });
    } else {
      setForm({ ...form, [name]: value });
    }
  };
    
  const handleEdit = (item) => {
    setEditId(item._id || item.id);
    setForm({
      title: item.title || "",
      description: item.description || "",
      price: item.price || "",
      type: item.type || "veg",
      category: item.category || "",
      available: item.available !== false,
      image: null,
    });
    setImagePreview(
      item.image ? `https://zomato-clone-api-5e4m.onrender.com${item.image}` : null
    );
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      const res = await dispatch(deleteFood(id));
      if (res.meta.requestStatus === "fulfilled") {
        toast.success("Item deleted successfully! 🗑️");
        dispatch(getFood());
      } else {
        toast.error("Failed to delete item");
      }
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditId(null);
    setImagePreview(null);
    setForm({
      title: "",
      description: "",
      price: "",
      type: "veg",
      category: "",
      available: true,
      image: null,
    });
  };

  const handleAdd = async () => {
    if (!form.title || !form.price || !form.category || form.category === "-1") {
      toast.error("Title, Price and Category are required");
      return;
    }
    if (form.price <= 0) {
      toast.error("Price must be greater than 0");
      return;
    }

    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("price", form.price);
    formData.append("category", form.category);
    formData.append("description", form.description);
    formData.append("type", form.type);
    formData.append("available", form.available);
    if (form.image) {
      formData.append("image", form.image);
    }

    let res;
    if (editId) {
      res = await dispatch(updateFood({ id: editId, data: formData }));
    } else {
      res = await dispatch(addFood(formData));
    }

    if (res.meta.requestStatus === "fulfilled") {
      toast.success(
        editId
          ? "Item updated successfully! 📝"
          : "Item added successfully! 🍔"
      );
      handleCloseModal();
      dispatch(getFood());
    } else {
      const errorMsg =
        typeof res.payload === "string"
          ? res.payload
          : res.payload?.message || res.error?.message || "Failed to save item.";
      toast.error(errorMsg);
    }
  };

  const filteredMenus = Array.isArray(allmenus)
    ? allmenus.filter((item) => {
        const matchesSearch =
          (item.title || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
          (item.description || "").toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory =
          selectedCategory === "All" || item.category === selectedCategory;
        return matchesSearch && matchesCategory;
      })
    : [];

  return (
    <div className="menu-list-container">
      <div className="menu-list-header">
        <div className="header-title-section">
          <h2>Menu Management</h2>
          <p className="header-subtitle">Create, update, and manage your restaurant menu items</p>
        </div>
        <button
          className="add-item-btn"
          onClick={() => {
            handleCloseModal();
            setShowModal(true);
          }}
        >
          <span className="btn-icon">＋</span> Add New Item
        </button>
      </div>

      <div className="menu-controls">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search items by name or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button className="clear-search-btn" onClick={() => setSearchQuery("")}>
              ✕
            </button>
          )}
        </div>

        <div className="category-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-pill ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="menu-loading">
          <div className="spinner"></div>
          <p>Loading menu items...</p>
        </div>
      ) : filteredMenus.length > 0 ? (
        <div className="menu-grid">
          {filteredMenus.map((item) => (
            <div key={item._id || item.id} className="menu-item-card">
              <div className="menu-item-image-wrapper">
                {item.image ? (
                  <img
                    src={`https://zomato-clone-api-5e4m.onrender.com${item.image}`}
                    alt={item.title}
                    className="menu-item-image"
                  />
                ) : (
                  <div className="menu-item-fallback-img">🍽️</div>
                )}
                <div className="menu-item-badges">
                  <span
                    className={`type-badge ${
                      item.type?.toLowerCase() === "veg" ? "veg" : "non-veg"
                    }`}
                  >
                    <span className="type-badge-dot"></span>
                    {item.type}
                  </span>
                  {item.category && (
                    <span className="category-badge">{item.category}</span>
                  )}
                </div>
              </div>
              <div className="menu-item-content">
                <div className="menu-item-header">
                  <h3 className="menu-item-title">{item.title}</h3>
                  <span className="menu-item-price">₹{item.price}</span>
                </div>
                <p className="menu-item-description">{item.description}</p>

                <div className="menu-item-footer">
                  <span
                    className={`availability-status ${
                      item.available !== false ? "available" : "unavailable"
                    }`}
                  >
                    {item.available !== false ? "● Available" : "○ Out of Stock"}
                  </span>

                  <div className="menu-item-actions">
                    <button className="edit-btn" onClick={() => handleEdit(item)} title="Edit Item">
                      📝 Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(item._id || item.id)}
                      title="Delete Item"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="menu-empty-state">
          <div className="empty-state-icon">🍽️</div>
          <h3>No Menu Items Found</h3>
          <p>Try resetting filters or adding new items to the menu.</p>
          {(searchQuery || selectedCategory !== "All") && (
            <button
              className="reset-filters-btn"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
            >
              Reset Filters
            </button>
          )}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editId ? "📝 Edit Menu Item" : "🍽️ Add New Menu Item"}</h3>
              <button className="modal-close-btn" onClick={handleCloseModal}>
                ✕
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-form-group">
                <label className="modal-label">Item Image</label>
                <label className="modal-image-upload">
                  <input
                    type="file"
                    accept="image/*"
                    className="modal-file-input"
                    name="image"
                    onChange={handleinput}
                  />
                  {imagePreview ? (
                    <div className="image-preview-wrapper">
                      <img src={imagePreview} alt="Preview" className="image-preview" />
                      <div className="image-preview-overlay">
                        <span>Change Image</span>
                      </div>
                    </div>
                  ) : (
                    <div className="image-preview-box">
                      <span className="image-placeholder-icon">📷</span>
                      <span className="image-placeholder-text">Click to upload photo</span>
                    </div>
                  )}
                </label>
              </div>

              <div className="modal-form-group">
                <label className="modal-label">Item Title</label>
                <input
                  type="text"
                  name="title"
                  className="modal-input"
                  placeholder="e.g. Butter Chicken"
                  value={form.title}
                  onChange={handleinput}
                  required
                />
              </div>

              <div className="modal-form-group">
                <label className="modal-label">Description</label>
                <textarea
                  name="description"
                  className="modal-textarea"
                  rows={3}
                  placeholder="Describe the taste, ingredients, portion size..."
                  value={form.description}
                  onChange={handleinput}
                />
              </div>

              <div className="modal-row-grid">
                <div className="modal-form-group">
                  <label className="modal-label">Price (₹)</label>
                  <input
                    type="number"
                    name="price"
                    className="modal-input"
                    placeholder="e.g. 299"
                    value={form.price}
                    onChange={handleinput}
                    required
                    min="1"
                  />
                </div>

                <div className="modal-form-group">
                  <label className="modal-label">Category</label>
                  <select
                    name="category"
                    className="modal-select"
                    value={form.category}
                    onChange={handleinput}
                    required
                  >
                    <option value="-1">Select Category</option>
                    {categories
                      .filter((c) => c !== "All")
                      .map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div className="modal-form-group">
                <label className="modal-label">Food Type</label>
                <div className="modal-food-type-row">
                  <label className={`food-type-option ${form.type === "veg" ? "selected" : ""}`}>
                    <input
                      type="radio"
                      name="type"
                      value="veg"
                      checked={form.type === "veg"}
                      onChange={handleinput}
                    />
                    <span className="food-type-dot veg-dot"></span>
                    Veg
                  </label>
                  <label
                    className={`food-type-option ${form.type === "non-veg" ? "selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name="type"
                      value="non-veg"
                      checked={form.type === "non-veg"}
                      onChange={handleinput}
                    />
                    <span className="food-type-dot non-veg-dot"></span>
                    Non-Veg
                  </label>
                </div>
              </div>

              <div className="modal-form-group modal-toggle-row">
                <div>
                  <label className="modal-label">Availability Status</label>
                  <p className="modal-toggle-hint">Disable to show item as out of stock</p>
                </div>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    name="available"
                    checked={form.available}
                    onChange={handleinput}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>

            <div className="modal-footer">
              <button className="modal-cancel-btn" onClick={handleCloseModal}>
                Cancel
              </button>
              <button className="modal-add-btn" onClick={handleAdd} disabled={isLoading}>
                {isLoading ? "Saving..." : editId ? "Update Item" : "Add Item"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MenuList;
