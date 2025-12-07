import React, { useEffect, useMemo, useState } from "react";
import "./Emailer.css";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import EmailComposer from "./components/EmailComposer";
import InboxList from "./components/InboxList";
import EmailDetail from "./components/EmailDetail";

import {
  fetchEmails,
  fetchEmailById,
  sendEmail,
} from "./services/emailService";

export default function App() {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState("");
  const [error, setError] = useState(null);
  const [activeFolder, setActiveFolder] = useState("Compose");

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchEmails(query);
      setEmails(data);
    } catch (e) {
      setError("Failed to fetch emails");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [query]);

  const openEmail = async (id) => {
    try {
      const e = await fetchEmailById(id);
      setSelected(e);
      setActiveFolder("Inbox");

      // mark email as read locally
      setEmails((prev) =>
        prev.map((x) =>
          x.id === e.id ? { ...x, read: true } : x
        )
      );
    } catch {
      setError("Failed to load email");
    }
  };

  const handleSend = async (payload) => {
    await sendEmail(payload);
    await load();//this will automatically display data no reload required
    alert("Email has been sent successfully.");
    setActiveFolder("Inbox");
    setSelected(null);
  };

  const filtered = useMemo(() => {
  if (!query.trim()) return emails;

  const q = query.toLowerCase();

  return emails.filter(email =>
    email.sender.toLowerCase().includes(q) ||
    email.subject.toLowerCase().includes(q)
  );
}, [emails, query]);

  return (
    <>
      <Header />

      <div className="emailer-grid">
        {/* LEFT SIDEBAR */}
        <Sidebar
          active={activeFolder}
          onChange={(folder) => {
            setActiveFolder(folder);
            setSelected(null);
          }}
        />

        {/* CENTER PANEL */}
        <div className="email-compose">

          {/* COMPOSE */}
          {activeFolder === "Compose" && !selected && (
            <EmailComposer onSend={handleSend} />
          )}

          {/* INBOX LIST */}
          {activeFolder === "Inbox" && !selected && (
            <>
              <input
                className="input"
                placeholder="Search by subject or sender"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />

              {loading ? (
                <p>Loading emails...</p>
              ) : error ? (
                <div>
                  <p>{error}</p>
                  <button onClick={load}>Retry</button>
                </div>
              ) : filtered.length === 0 ? (
                <p>No emails found</p>
              ) : (
                filtered.map((email) => (
                  <InboxList
                    key={email.id}
                    email={email}
                    onClick={() => openEmail(email.id)}
                  />
                ))
              )}
            </>
          )}

          {/* OPENED EMAIL (REPLACES COMPOSE) */}
          {selected && (
            <EmailDetail
              email={selected}
              onBack={() => setSelected(null)}
            />
          )}
        </div>

        {/* RIGHT PANEL */}
        
      </div>
    </>
  );
}