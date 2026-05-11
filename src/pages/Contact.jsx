function Contact() {
  return (
    <section className="pt-32 px-10 min-h-screen">
      <h1 className="text-6xl text-amber-400 mb-8">
        Contact Us
      </h1>

      <form className="max-w-xl space-y-6">
        <input
          type="text"
          placeholder="Name"
          className="w-full p-4 bg-zinc-900 rounded"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-4 bg-zinc-900 rounded"
        />

        <textarea
          placeholder="Message"
          rows="6"
          className="w-full p-4 bg-zinc-900 rounded"
        />

        <button className="bg-amber-400 text-black px-8 py-4 rounded-full">
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;