import React, { useRef, useState } from 'react';
import emailjs from "emailjs-com";

const ContactSection = () => {
  const [sent, setSent] = useState(false);
  const formRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    setSent(true);
    // Reset form after successful submission
    setTimeout(() => {
      setSent(false);
      formRef.current?.reset();
    }, 3000);
  };

  return (
    <section className="contact-section">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Form Section */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Contact Us</h2>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              <input 
                name="name" 
                required 
                placeholder="Full name" 
                className="border rounded p-2 w-full" 
              />
              <input 
                name="email" 
                type="email" 
                required 
                placeholder="Enter your email" 
                className="border rounded p-2 w-full" 
              />
              <select 
                name="service" 
                className="border rounded p-2 w-full"
              >
                <option>Academic Writing</option>
                <option>Consulting</option>
                <option>Research Proposal</option>
                <option>Other</option>
              </select>
              <textarea 
                name="message" 
                rows="5" 
                placeholder="Tell us how we may assist you or WhatsApp us on +254798521882" 
                className="border rounded p-2 w-full" 
              />
              <button 
                type="submit" 
                className="btn-primary w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition duration-200"
              >
                Send Message
              </button>
            </form>

            {sent && (
              <div className="mt-4 text-green-600">
                Thanks — your message was sent!
              </div>
            )}

            <div className="mt-6 text-sm text-gray-600">
              <div>Email: codevaraeduconsulting@gmail.com</div>
              <div>WhatsApp: +254798521882</div>
            </div>
          </div>

          {/* Booking & Location Section */}
          <div>
            <div className="card p-6 border rounded-lg shadow-sm">
              <h3 className="font-semibold mb-2">Booking</h3>
              <p className="text-gray-600 mb-4">
                Use the contact form above to request a booking. We will reply with available slots and a confirmation link.
              </p>

              <h3 className="font-semibold mt-4">Our Location</h3>
              <div className="mt-2">
                <iframe 
                  title="office-map" 
                  src="https://maps.google.com/maps?q=Nairobi&t=&z=13&ie=UTF8&iwloc=&output=embed" 
                  className="w-full h-48 border-0 rounded" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tawk.to chat widget */}
      <script 
        dangerouslySetInnerHTML={{
          __html: `
            var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
            (function(){
              var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
              s1.async=true;
              s1.src='https://embed.tawk.to/YOUR_TAWK_ID/default';
              s1.charset='UTF-8';
              s1.setAttribute('crossorigin','*');
              s0.parentNode.insertBefore(s1,s0);
            })();
          `
        }} 
      />
    </section>
  );
};

export default ContactSection;