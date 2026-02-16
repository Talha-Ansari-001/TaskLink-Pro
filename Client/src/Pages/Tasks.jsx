import { useEffect, useState } from "react";
import "../Css/Shared.css";

const API_BASE = "http://localhost:5000";

const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [contacts, setContacts] = useState([]);
    const [form, setForm] = useState({
        contact_id: "",
        title: "",
        description: "",
        status: "pending",
        due_date: ""
    });
    const [error, setError] = useState("");

    const token = localStorage.getItem("authToken");

    async function fetchTasks() {
        try {
            const res = await fetch(`${API_BASE}/api/tasks`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setTasks(data);
            }
        } catch (err) {
            console.error(err);
        }
    }

    // async function fetchContacts() {
    //     try {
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
    // }

    useEffect(() => {
        async function loadData() {
            try {
                const token = localStorage.getItem("authToken");

                const [tasksRes, contactsRes] = await Promise.all([
                    fetch(`${API_BASE}/api/tasks`, {
                        headers: { Authorization: `Bearer ${token}` }
                    }),
                    fetch(`${API_BASE}/api/contacts`, {
                        headers: { Authorization: `Bearer ${token}` }
                    })
                ]);

                if (tasksRes.ok) {
                    const tasksData = await tasksRes.json();
                    setTasks(tasksData);
                }

                if (contactsRes.ok) {
                    const contactsData = await contactsRes.json();
                    setContacts(contactsData);
                }

            } catch (err) {
                console.error(err);
            }
        }

        loadData();
    }, []);


    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        if (!form.contact_id || !form.title) {
            setError("Contact and title are required");
            return;
        }

        try {
            const res = await fetch(`${API_BASE}/api/tasks`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(form)
            });

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                setError(data.message || "Failed to create task");
                return;
            }

            setForm({
                contact_id: "",
                title: "",
                description: "",
                status: "pending",
                due_date: ""
            });
            fetchTasks();
        } catch (err) {
            console.error(err);
            setError("Server error");
        }
    }

    return (
        <main className="tasks-page">
            <div className="tasks-header">
                <h2>Tasks</h2>
            </div>

            <table className="contacts-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Contact ID</th>
                        <th>Title</th>
                        <th>Status</th>
                        <th>Due Date</th>
                    </tr>
                </thead>
                <tbody>
                    {tasks.length === 0 ? (
                        <tr>
                            <td colSpan="5">No tasks found</td>
                        </tr>
                    ) : (
                        tasks.map((t) => (
                            <tr key={t.id}>
                                <td>{t.id}</td>
                                <td>{t.contact_id}</td>
                                <td>{t.title}</td>
                                <td>{t.status}</td>
                                <td>{t.due_date}</td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>

            <section className="task-form-wrapper">
                <h3>Create Task</h3>
                <form className="task-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="taskContact">Contact</label>
                        <select
                            id="taskContact"
                            value={form.contact_id}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, contact_id: e.target.value }))
                            }
                        >
                            <option value="">Select contact</option>
                            {contacts.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.contact_number} ({c.contact_email})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="taskTitle">Title</label>
                        <input
                            id="taskTitle"
                            value={form.title}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, title: e.target.value }))
                            }
                            placeholder="Task title"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="taskDesc">Description</label>
                        <textarea
                            id="taskDesc"
                            value={form.description}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, description: e.target.value }))
                            }
                            placeholder="Optional description"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="taskStatus">Status</label>
                        <select
                            id="taskStatus"
                            value={form.status}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, status: e.target.value }))
                            }
                        >
                            <option value="pending">Pending</option>
                            <option value="in_progress">In Progress</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="taskDue">Due Date</label>
                        <input
                            type="date"
                            id="taskDue"
                            value={form.due_date}
                            onChange={(e) =>
                                setForm((f) => ({ ...f, due_date: e.target.value }))
                            }
                        />
                    </div>

                    {error && <p className="error">{error}</p>}

                    <button type="submit" className="primary-btn">
                        Create Task
                    </button>
                </form>
            </section>
        </main>
    );
};

export default Tasks;
