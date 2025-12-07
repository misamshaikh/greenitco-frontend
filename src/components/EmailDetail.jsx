import React from "react";

export default function EmailDetail({ email, onBack }) {
  if (!email) {
    return (
      <div className="email-empty">
        Select an email to read
      </div>
    );
  }

  return (
    <div className="email-detail">
      {onBack && (
        <div className="mobile-back" onClick={onBack}>
          ← Back to Inbox
        </div>
      )}

      <div className="email-card">
        <h2 className="email-subject">{email.subject}</h2>

        <div className="email-meta">
          <div>
            <strong>From:</strong> {email.sender}
          </div>
          <div>
            <strong>To:</strong> {email.recipient}
          </div>
        </div>

        <div className="email-body">
          {email.body}
        </div>

        
      </div>
    </div>
  );
}
