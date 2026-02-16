import { useEffect, useState } from "react";
import "../Css/Shared.css";

const API_BASE = "http://localhost:5000";

const Address = () => {
  const [addresses, setAddresses] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const token = localStorage.getItem("authToken");
        const res = await fetch(`${API_BASE}/api/contacts`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) return;
        const contacts = await res.json();

        const all = [];
        for (const c of contacts) {
          const r = await fetch(
            `${API_BASE}/api/contacts/${c.id}/addresses`,
            {
              headers: { Authorization: `Bearer ${token}` }
            }
          );
          if (r.ok) {
            const list = await r.json();
            list.forEach((a) => all.push({ ...a, contact_id: c.id }));
          }
        }
        setAddresses(all);
      } catch (err) {
        console.error(err);
      }
    }

    load();
  }, []);

  return (
    <main className="address-page">
      <div className="address-header">
        <h2>Address List</h2>
      </div>

      <table className="contacts-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Contact ID</th>
            <th>Address Line 1</th>
            <th>Address Line 2</th>
            <th>City</th>
            <th>State</th>
            <th>Country</th>
            <th>Pincode</th>
          </tr>
        </thead>
        <tbody>
          {addresses.length === 0 ? (
            <tr>
              <td colSpan="8">No addresses found</td>
            </tr>
          ) : (
            addresses.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.contact_id}</td>
                <td>{a.address_line1}</td>
                <td>{a.address_line2}</td>
                <td>{a.city}</td>
                <td>{a.state}</td>
                <td>{a.country}</td>
                <td>{a.pincode}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </main>
  );
};

export default Address;
