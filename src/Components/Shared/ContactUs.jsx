// real contact details come from .env.local; nothing is shown until they are set
const EMAIL = import.meta.env.VITE_CONTACT_EMAIL;
const PHONE = import.meta.env.VITE_CONTACT_PHONE;
const ADDRESS = import.meta.env.VITE_CONTACT_ADDRESS;

const ContactUs = () => {
  // there is no mail service yet, so the message opens in the visitor's email app
  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = Object.fromEntries(new FormData(e.target));
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:${EMAIL}?subject=Job%20Finder%20message&body=${body}`;
  };

  const field = (name, label, type, placeholder) => (
    <label className="block">
      <span className="font-semibold">{label}</span>
      <input type={type} name={name} placeholder={placeholder} className="input w-full" required />
    </label>
  );

  return (
    <div className="min-h-screen bg-base-100 flex flex-col items-center justify-center p-8">
      <div className="max-w-3xl w-full card shadow-xl bg-base-200 p-8">
        <h1 className="text-4xl font-bold text-center mb-6">Contact Us</h1>
        {EMAIL ? (
          <>
            <p className="text-lg text-center mb-6">
              Have questions or feedback? Get in touch with us using the form below.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              {field('name', 'Full Name', 'text', 'Enter your name')}
              {field('email', 'Email', 'email', 'Enter your email')}
              <label className="block">
                <span className="font-semibold">Message</span>
                <textarea name="message" className="textarea w-full" placeholder="Write your message here..." rows="5" required></textarea>
              </label>
              <button type="submit" className="btn btn-primary w-full">Send Message</button>
            </form>
          </>
        ) : (
          <p className="text-lg text-center">Our contact details will be added here soon.</p>
        )}
        {(EMAIL || PHONE || ADDRESS) && (
          <>
            <div className="divider">OR</div>
            <div className="text-center font-semibold">
              {EMAIL && <p>Email: {EMAIL}</p>}
              {PHONE && <p>Phone: {PHONE}</p>}
              {ADDRESS && <p>Address: {ADDRESS}</p>}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ContactUs;
