"use client";

const CONTACT_EMAIL = "hello@yourdomain.com";

export default function ContactForm() {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Project enquiry from ${formData.get("name")}`);
    const body = encodeURIComponent(
      `Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\nProject type: ${formData.get("project")}\n\n${formData.get("message")}`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field-row">
        <label>
          Your name
          <input name="name" autoComplete="name" placeholder="Jane Smith" required />
        </label>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" placeholder="jane@company.com" required />
        </label>
      </div>
      <label>
        What can we help with?
        <select name="project" defaultValue="" required>
          <option value="" disabled>Select a service</option>
          <option>Brand strategy</option>
          <option>Website design & development</option>
          <option>Digital marketing</option>
          <option>Something else</option>
        </select>
      </label>
      <label>
        Tell us a little about your project
        <textarea name="message" placeholder="What are you working on?" required />
      </label>
      <button type="submit" className="pill-link">
        Open email to send <span aria-hidden="true">↗</span>
      </button>
      <p className="form-note">
        This opens your email app. Replace hello@yourdomain.com in ContactForm.jsx
        with your real contact email before launch.
      </p>
    </form>
  );
}
