import React, { useEffect, useState } from "react";
import "./menuItems.css";
import localData from "../../../../Api/db.json"; // fallback data

export default function MenuItems() {
  const [menu, setMenu] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [expandedItems, setExpandedItems] = useState([]);
  const [formData, setFormData] = useState({
    id: Date.now(),
    food_name: "",
    description: "",
    price: "",
    veg: true,
    category: "",
    subCategory: "",
    image: "",
    tax_rate: 0,
    discount: 0,
    rating: null,
  });

  // Load menu from localStorage or API
  useEffect(() => {
    const storedMenu = localStorage.getItem("menu");
    if (storedMenu) {
      setMenu(JSON.parse(storedMenu));
    } else {
      fetch("http://localhost:5000/menu")
        .then((response) => {
          if (!response.ok) throw new Error("Network response was not ok");
          return response.json();
        })
        .then((data) => {
          const initialMenu = data.menu || data;
          setMenu(initialMenu);
          localStorage.setItem("menu", JSON.stringify(initialMenu));
        })
        .catch((error) => {
          console.error("Error loading menu:", error);
          setMenu(localData.menu);
          localStorage.setItem("menu", JSON.stringify(localData.menu));
        });
    }
  }, []);

  if (!menu) return <div className="loading">Loading menu...</div>;

  const updateMenuState = (newMenu) => {
    setMenu(newMenu);
    localStorage.setItem("menu", JSON.stringify(newMenu));
  };

  const filteredMenu = {};
  Object.entries(menu).forEach(([category, products]) => {
    if (Array.isArray(products)) {
      const filtered = products.filter((item) =>
        item.food_name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      if (filtered.length) filteredMenu[category] = filtered;
    } else if (typeof products === "object") {
      const subCategories = {};
      Object.entries(products).forEach(([subCat, items]) => {
        const filtered = items.filter((item) =>
          item.food_name.toLowerCase().includes(searchTerm.toLowerCase())
        );
        if (filtered.length) subCategories[subCat] = filtered;
      });
      if (Object.keys(subCategories).length) filteredMenu[category] = subCategories;
    }
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleAddItem = () => {
    if (!formData.category) return alert("Please select a category");
    const newItem = { ...formData, id: Date.now() };

    const updatedMenu = { ...menu };
    const cat = newItem.category;
    const subCat = newItem.subCategory;

    if (!updatedMenu[cat]) updatedMenu[cat] = [];
    if (Array.isArray(updatedMenu[cat])) {
      updatedMenu[cat].push(newItem);
    } else {
      if (!updatedMenu[cat][subCat]) updatedMenu[cat][subCat] = [];
      updatedMenu[cat][subCat].push(newItem);
    }

    updateMenuState(updatedMenu);
    resetForm();
  };

  const handleEditItem = (item) => {
    setEditingItem(item);
    setFormData(item);
    setShowAddForm(true);
  };

  const handleUpdateItem = () => {
    const updatedMenu = { ...menu };
    const cat = formData.category;
    const subCat = formData.subCategory;

    Object.entries(updatedMenu).forEach(([c, products]) => {
      if (Array.isArray(products)) {
        updatedMenu[c] = products.filter((i) => i.id !== formData.id);
      } else {
        Object.entries(products).forEach(([sub, items]) => {
          updatedMenu[c][sub] = items.filter((i) => i.id !== formData.id);
        });
      }
    });

    if (Array.isArray(updatedMenu[cat])) {
      updatedMenu[cat].push(formData);
    } else {
      if (!updatedMenu[cat][subCat]) updatedMenu[cat][subCat] = [];
      updatedMenu[cat][subCat].push(formData);
    }

    updateMenuState(updatedMenu);
    resetForm();
  };

  const handleDeleteItem = (itemId) => {
    const updatedMenu = { ...menu };
    Object.entries(updatedMenu).forEach(([category, products]) => {
      if (Array.isArray(products)) {
        updatedMenu[category] = products.filter((i) => i.id !== itemId);
      } else {
        Object.entries(products).forEach(([subCat, items]) => {
          updatedMenu[category][subCat] = items.filter((i) => i.id !== itemId);
        });
      }
    });
    updateMenuState(updatedMenu);
  };

  const resetForm = () => {
    setFormData({
      id: Date.now(),
      food_name: "",
      description: "",
      price: "",
      veg: true,
      category: "",
      subCategory: "",
      image: "",
      tax_rate: 0,
      discount: 0,
      rating: null,
    });
    setShowAddForm(false);
    setEditingItem(null);
  };

  const toggleDetails = (id) => {
    setExpandedItems((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  return (
    <div className="menu-wrapper">
      <h1 className="menu-title">Restaurant Menu</h1>

      <div className="menu-actions">
        <input
          type="text"
          placeholder="Search menu..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button
          onClick={() => {
            setShowAddForm((prev) => !prev);
            setEditingItem(null);
          }}
        >
          {showAddForm ? "Cancel" : "Add Menu Item"}
        </button>
      </div>

      {showAddForm && (
        <div className="add-menu-form">
          <input
            type="text"
            name="food_name"
            placeholder="Food Name"
            value={formData.food_name}
            onChange={handleInputChange}
          />
          <input
            type="text"
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleInputChange}
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleInputChange}
          />
          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleInputChange}
          />
          <input
            type="number"
            name="tax_rate"
            placeholder="Tax Rate"
            value={formData.tax_rate}
            onChange={handleInputChange}
          />
          <input
            type="number"
            name="discount"
            placeholder="Discount"
            value={formData.discount}
            onChange={handleInputChange}
          />
          <input
            type="number"
            step="0.1"
            name="rating"
            placeholder="Rating"
            value={formData.rating || ""}
            onChange={handleInputChange}
          />
          <select name="category" value={formData.category} onChange={handleInputChange}>
            <option value="">Select Category</option>
            {Object.keys(menu).map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {formData.category &&
            typeof menu[formData.category] === "object" &&
            !Array.isArray(menu[formData.category]) && (
              <select name="subCategory" value={formData.subCategory} onChange={handleInputChange}>
                <option value="">Select SubCategory</option>
                {Object.keys(menu[formData.category]).map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            )}
          <label>
            <input type="checkbox" name="veg" checked={formData.veg} onChange={handleInputChange} />
            Veg
          </label>
          {editingItem ? (
            <button onClick={handleUpdateItem}>Update Item</button>
          ) : (
            <button onClick={handleAddItem}>Add Item</button>
          )}
        </div>
      )}

      {Object.entries(filteredMenu).map(([category, products]) => (
        <section key={category} className="menu-section">
          <h2 className="menu-category">{category.replace(/([A-Z])/g, " $1")}</h2>
          <div className="menu-grid">
            {Array.isArray(products) ? (
              products.map((item) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  onEdit={() => handleEditItem(item)}
                  onDelete={() => handleDeleteItem(item.id)}
                  expandedItems={expandedItems}
                  toggleDetails={toggleDetails}
                />
              ))
            ) : (
              Object.entries(products).map(([subCategory, items]) => (
                <div key={subCategory} className="subcategory-block">
                  <h3 className="subcategory-title">{subCategory}</h3>
                  <div className="menu-grid inner-grid">
                    {items.map((item) => (
                      <MenuCard
                        key={item.id}
                        item={item}
                        onEdit={() => handleEditItem(item)}
                        onDelete={() => handleDeleteItem(item.id)}
                        expandedItems={expandedItems}
                        toggleDetails={toggleDetails}
                      />
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      ))}
    </div>
  );
}

function MenuCard({ item, onEdit, onDelete, expandedItems, toggleDetails }) {
  return (
    <div className="menu-card">
      <img src={item.image} alt={item.food_name} className="menu-img" />
      <div className="menu-info">
        <h3>{item.food_name}</h3>
        <p className="menu-desc">{item.description}</p>
        <div className="menu-footer">
          <span className="price">₹{item.price}</span>
          <span className={item.veg ? "veg-dot" : "non-veg-dot"}></span>
        </div>
        <div className="menu-actions-buttons">
          <button onClick={onEdit}>Edit</button>
          <button onClick={onDelete}>Delete</button>
          <button onClick={() => toggleDetails(item.id)}>
            {expandedItems.includes(item.id) ? "Hide Details" : "View More"}
          </button>
        </div>
        {expandedItems.includes(item.id) && (
          <div className="p-2 border-top">
            <p>💰 Tax Rate: {item.tax_rate}%</p>
            <p>🏷️ Discount: {item.discount}%</p>
            <p>⭐ Rating: {item.rating ? item.rating.toFixed(1) : "N/A"} / 10</p>
          </div>
        )}
      </div>
    </div>
  );
}
