import { EnvelopeIcon, PhoneIcon, MapPinIcon } from "@heroicons/react/24/outline";

export default function Contact() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-16 px-4">
      <div className="glass max-w-4xl w-full p-8 animate-float">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Get In Touch
          </h1>
          <p className="text-white/80 text-lg">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="glass-pink p-6 rounded-2xl hover-pink">
              <div className="flex items-center space-x-4">
                <EnvelopeIcon className="w-8 h-8 text-pink-400" />
                <div>
                  <h3 className="text-white font-semibold">Email</h3>
                  <p className="text-white/80">hello@shopglass.com</p>
                </div>
              </div>
            </div>

            <div className="glass-pink p-6 rounded-2xl hover-pink">
              <div className="flex items-center space-x-4">
                <PhoneIcon className="w-8 h-8 text-pink-400" />
                <div>
                  <h3 className="text-white font-semibold">Phone</h3>
                  <p className="text-white/80">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>

            <div className="glass-pink p-6 rounded-2xl hover-pink">
              <div className="flex items-center space-x-4">
                <MapPinIcon className="w-8 h-8 text-pink-400" />
                <div>
                  <h3 className="text-white font-semibold">Address</h3>
                  <p className="text-white/80">123 Glass Street, Design City, DC 12345</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-pink p-6 rounded-2xl">
            <form className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="glass w-full px-4 py-3 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-300"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="glass w-full px-4 py-3 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-300"
                />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Subject"
                  className="glass w-full px-4 py-3 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-300"
                />
              </div>
              <div>
                <textarea
                  rows="4"
                  placeholder="Your Message"
                  className="glass w-full px-4 py-3 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all duration-300 resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full glass hover-glass py-3 px-6 rounded-2xl text-white font-medium transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
