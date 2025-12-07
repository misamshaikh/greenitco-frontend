import { useState } from "react";
import "../Emailer.css";

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const EmailComposer = ({ onSend }) => {
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(null);

  const handleSend = () => {
    setError(null);

    if (!isValidEmail(to)) {
      setError("Please enter a valid email address");
      return;
    }

    if (!subject.trim()) {
      setError("Subject is required");
      return;
    }

    onSend({
      sender: "me@example.com",   //  hardcoded for backend laravel purpose
      recipient: to,              
      subject,
      body: message,              
      attachments: []
    });

    // reset form
    setTo("");
    setSubject("");
    setMessage("");
  };

  return (
    <div className="composer">
      <h2 className="composer-title">Compose Email</h2>

      <div className="composer-row">
        <input
          className="composer-input"
          placeholder="To"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />

        <input
          className="composer-input"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
      </div>

      <textarea
        className="composer-textarea"
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      {error && <div className="composer-error">{error}</div>}

      <button className="composer-send" onClick={handleSend}>
        Send
      </button>
    </div>
  );
};

export default EmailComposer;
