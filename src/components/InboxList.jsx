import React from "react";

function preview(text, length = 60) {
  if (!text) return "";
  return text.length > length
    ? text.substring(0, length) + "..."
    : text;
}

function formatDate(dateString) {
  if (!dateString) return "";

  const date = new Date(dateString);
  const today = new Date();

  if (date.toDateString() === today.toDateString()) {
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  return date.toLocaleDateString([], {
    day: "2-digit",
    month: "short"
  });
}

export default function InboxList({ email, onClick }) {
  return (
    <div
      className={`emailItem ${email.read ? "" : "unread"}`}
      onClick={onClick}
    >
      <div className="email-header">
        <strong className="email-sender">{email.sender}</strong>
        <span className="email-date">
          {formatDate(email.created_at)}
        </span>
      </div>

      <div className="email-subject">{email.subject}</div>

      <div className="email-preview">
        {preview(email.body)}
      </div>
    </div>
  );
}
