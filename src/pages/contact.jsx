import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api";

function Contact() {
  // "Get this plan" sends the plan name in the link: /contact?plan=Health%20Shield
  const [searchParams] = useSearchParams();
  const planFromLink = searchParams.get("plan") || "";

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await api.post("/enquiries", payload);
      setMessageType("success");
      setMessage(response.data?.message || "Thank you! An advisor will contact you soon.");
      form.reset();
    } catch (error) {
      setMessageType("error");
      setMessage(
        error.response?.data?.message ||
          error.message ||
          "Could not send your message. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <section className="banner contact-banner">
        <h1 className="contact-title">Contact us</h1>
        <p className="contact-description">Questions about a plan or a claim? We are happy to help.</p>
      </section>

      <section className="contact-content">
        <div className="contact-info">
          <h2>Talk to us</h2>
          <p>📞 1800-000-0000 (toll free)</p>
          <p>✉️ help@securelife.example</p>
          <p>📍 FC Road, Pune, Maharashtra</p>
          <p>🕘 Monday to Saturday, 9 AM to 7 PM</p>
        </div>

        <div className="contact-form">
          <form onSubmit={handleSubmit}>
            <label htmlFor="subject">What do you need help with?</label>
            <select
              id="subject"
              name="subject"
              className="subject-dropdown"
              defaultValue={planFromLink ? "Buy a plan" : "General question"}
            >
              <option>General question</option>
              <option>Buy a plan</option>
              <option>Claim help</option>
              <option>Complaint</option>
            </select>

            <label htmlFor="name">Your name</label>
            <input id="name" type="text" name="name" placeholder="Enter your name" required />

            <label htmlFor="email">Email address</label>
            <input id="email" type="email" name="email" placeholder="you@example.com" required />

            <label htmlFor="plan">Plan (optional)</label>
            <input id="plan" type="text" name="plan" defaultValue={planFromLink} placeholder="Example: Health Shield" />

            <label htmlFor="text">Your message</label>
            <textarea id="text" name="message" rows="4" placeholder="Write your question here" required />

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send message"}
            </button>
          </form>

          {message && (
            <p className={`auth-message auth-message-${messageType}`} role="status">{message}</p>
          )}
        </div>
      </section>
    </>
  );
}

export default Contact;
