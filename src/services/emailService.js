const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

export async function fetchEmails(q=''){
  const url = new URL(API + '/emails');
  if (q) url.searchParams.append('q', q);
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error('Failed');
  return res.json();
}

export async function fetchEmailById(id){
  const res = await fetch(API + '/emails/' + id);
  if (!res.ok) throw new Error('Failed');
  return res.json();
}

export async function sendEmail(payload){
  // For demo, call backend store endpoint
  const res = await fetch(API + '/emails', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Failed to send');
  }
  return res.json();
}
