// API base URL - change this to your backend URL
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// --- Summarize transcript ---
export const summarizeTranscript = async (transcript, prompt) => {
  try {
    const response = await fetch(`${API_BASE}/summarize`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ transcript, prompt })
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const data = await response.json();
    return data; // { summary: "..." }
  } catch (error) {
    console.error('Error summarizing transcript:', error);
    throw new Error('Failed to generate summary. Please try again.');
  }
};

// --- Send summary via email ---
export const sendSummaryEmail = async (recipients, summary) => {
  try {
    const response = await fetch(`${API_BASE}/share`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ summary, recipients })
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const data = await response.json();
    return data; // { status: "sent" }
  } catch (error) {
    console.error('Error sending email:', error);
    throw new Error('Failed to send email. Please try again.');
  }
};

// --- Download PDF of summary ---
export const downloadSummaryPDF = async (summary) => {
  try {
    const response = await fetch(`${API_BASE}/share/pdf`, { // endpoint for PDF generation
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ summary })
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const blob = await response.blob(); // get PDF as blob
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Meeting_Summary_${new Date().toLocaleDateString()}.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error downloading PDF:', error);
    throw new Error('Failed to download PDF. Please try again.');
  }
};
