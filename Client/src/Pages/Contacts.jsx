import { useEffect, useState } from "react";
import "../Css/Shared.css";

const API_BASE = "http://localhost:5000";

const Contacts = () => {
    const [contacts, setContacts] = useState([]);
    const [form, setForm] = useState({
        contact_number: "",
        contact_email: "",
        note: ""
    });
    const [error, setError] = useState("");

    async function fetchContacts() {
        try {
            const token = localStorage.getItem("authToken");
            const res = await fetch(`${API_BASE}/api/contacts`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setContacts(data);
            }
        } catch (err) {
            console.error(err);
        }
    }

    // const fetchContacts = useCallback(async () => {
    //     try {
    //         const token = localStorage.getItem("authToken");
    //         const res = await fetch(`${API_BASE}/api/contacts`, {
    //             headers: { Authorization: `Bearer ${token}` }
    //         });
    //         if (res.ok) {
    //             const data = await res.json();
    //             setContacts(data);
    //         }
    //     } catch (err) {
    //         console.error(err);
    //     }
    // }, [])

    useEffect(() => {
        async function loadContacts() {
            try {
                const token = localStorage.getItem("authToken");
                const res = await fetch(`${API_BASE}/api/contacts`, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                if (res.ok) {
                    const data = await res.json();
                    setContacts(data);
                }
            } catch (err) {
                console.error(err);
            }
        }

        loadContacts();
    }, []);


    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        if (!form.contact_number) {
            setError("Contact number is required");
            return;
        }

        try {
            const token = localStorage.getItem("authToken");
            const res = await fetch(`${API_BASE}/api/contacts`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(form)
            });

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                setError(data.message || "Failed to add contact");
                return;
            }

            setForm({ contact_number: "", contact_email: "", note: "" });
            fetchContacts();
        } catch (err) {
            console.error(err);
            setError("Server error");
        }
    }

    return (
        <main className="dashboard">
            <div className="contacts-header">
                <h2>Contacts List</h2>
                <button
                    className="primary-btn"
                    type="button"
                    onClick={() => {
                        const formEl = document.getElementById("add-contact-form");
                        if (formEl) formEl.scrollIntoView({ behavior: "smooth" });
                    }}
                >
                    Add Contact
                </button>
            </div>

            <table className="contacts-table">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Contact Number</th>
                        <th>Contact Email</th>
                        <th>Note</th>
                    </tr>
                </thead>
                <tbody>
                    {contacts.length === 0 ? (
                        <tr>
                            <td colSpan="4">No contacts found</td>
                        </tr>
                    ) : (
                        contacts.map((c) => (
                            <tr key={c.id}>
                                <td>{c.id}</td>
                                <td>{c.contact_number}</td>
                                <td>{c.contact_email}</td>
                                <td>{c.note}</td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>

            <section id="add-contact-form" className="contact-form-wrapper">
                <h3>Add New Contact</h3>
                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="contactNumber">Contact Number</label>
                        <input
                            type="tel"
                            id="contactNumber"
                            value={form.contact_number}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, contact_number: e.target.value }))
                            }
                            placeholder="9881375611"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="contactEmail">Contact Email</label>
                        <input
                            type="email"
                            id="contactEmail"
                            value={form.contact_email}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, contact_email: e.target.value }))
                            }
                            placeholder="name@example.com"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="contactNote">Note</label>
                        <input
                            type="text"
                            id="contactNote"
                            value={form.note}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, note: e.target.value }))
                            }
                            placeholder="Short note about this contact"
                        />
                    </div>

                    {error && <p className="error">{error}</p>}

                    <button type="submit" className="primary-btn">
                        Add Contact
                    </button>
                </form>
            </section>
        </main>
    );
};

export default Contacts;
