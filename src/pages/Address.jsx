import React, { useState, useEffect } from "react";

export default function Address() {
  const [addresses, setAddresses] = useState([]);
  const [newAddress, setNewAddress] = useState({
    name: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    zip: "",
  });

  // Load saved addresses from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("addresses")) || [];
    setAddresses(saved);
  }, []);

  // Save all addresses to localStorage
  const saveToLocal = (updated) => {
    setAddresses(updated);
    localStorage.setItem("addresses", JSON.stringify(updated));
  };

  // Handle input change for new address
  const handleChange = (e) => {
    setNewAddress({ ...newAddress, [e.target.name]: e.target.value });
  };

  // Add new address
  const handleAddAddress = () => {
    if (!newAddress.name || !newAddress.phone || !newAddress.street) {
      alert("Please fill in all required fields!");
      return;
    }

    const updated = [
      ...addresses,
      { ...newAddress, id: Date.now(), isActive: addresses.length === 0 },
    ];
    saveToLocal(updated);

    // Reset form
    setNewAddress({
      name: "",
      phone: "",
      street: "",
      city: "",
      state: "",
      zip: "",
    });

    alert("Address added successfully!");
  };

  // Delete an address
  const handleDelete = (id) => {
    const updated = addresses.filter((addr) => addr.id !== id);
    saveToLocal(updated);
  };

  // Set one address as active
  const handleSetActive = (id) => {
    const updated = addresses.map((addr) =>
      addr.id === id ? { ...addr, isActive: true } : { ...addr, isActive: false }
    );
    saveToLocal(updated);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <div className="bg-white shadow-lg rounded-lg p-6 w-96 mb-8">
        <h2 className="text-2xl font-bold mb-4 text-center text-blue-600">
          Add New Address
        </h2>

        <div className="space-y-3">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={newAddress.name}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={newAddress.phone}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          <input
            type="text"
            name="street"
            placeholder="Street Address"
            value={newAddress.street}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={newAddress.city}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          <input
            type="text"
            name="state"
            placeholder="State"
            value={newAddress.state}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
          <input
            type="text"
            name="zip"
            placeholder="Zip Code"
            value={newAddress.zip}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />

          <button
            onClick={handleAddAddress}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Add Address
          </button>
        </div>
      </div>

      {/* List of Saved Addresses */}
      <div className="w-full max-w-2xl px-4">
        <h2 className="text-xl font-semibold mb-4">Saved Addresses</h2>

        {addresses.length === 0 ? (
          <p className="text-gray-500 text-center">No addresses added yet.</p>
        ) : (
          <div className="space-y-4">
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className={`p-4 rounded border shadow-sm flex justify-between items-start ${
                  addr.isActive ? "border-green-500 bg-green-50" : "border-gray-300 bg-white"
                }`}
              >
                <div>
                  <p className="font-semibold">{addr.name}</p>
                  <p className="text-sm text-gray-700">{addr.phone}</p>
                  <p className="text-sm text-gray-700">
                    {addr.street}, {addr.city}, {addr.state} - {addr.zip}
                  </p>
                  {addr.isActive && (
                    <span className="text-green-600 text-sm font-semibold">
                      Active Address
                    </span>
                  )}
                </div>

                <div className="flex flex-col items-end space-y-2">
                  {!addr.isActive && (
                    <button
                      onClick={() => handleSetActive(addr.id)}
                      className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 text-sm"
                    >
                      Set Active
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(addr.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
