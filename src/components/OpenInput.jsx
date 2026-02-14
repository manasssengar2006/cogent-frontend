export default function ContactForm() {
  return (
    <div className="max-w-md mx-auto p-6 bg-[#2C2E3A] rounded-2xl shadow-md text-[#B3B4BD]">
      <h2 className="text-3xl font-semibold mb-6 text-white text-center">Contact Us</h2>
      <form
        action="YOUR_GOOGLE_SCRIPT_URL"
        method="POST"
        className="space-y-5"
      >
        <input
          type="text"
          name="name"
          placeholder="Name"
          required
          className="w-full bg-[#141619] text-white border border-[#444] rounded-xl px-4 py-2"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          className="w-full bg-[#141619] text-white border border-[#444] rounded-xl px-4 py-2"
        />
        <textarea
          name="message"
          placeholder="Message"
          rows={4}
          required
          className="w-full bg-[#141619] text-white border border-[#444] rounded-xl px-4 py-2"
        />
        <button
          type="submit"
          className="w-full bg-[#0A21C0] hover:bg-blue-800 text-white font-medium py-2 px-4 rounded-xl"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
