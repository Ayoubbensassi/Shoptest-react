export default function About() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-16 px-4">
      <div className="glass max-w-4xl w-full p-8 animate-float">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-4">
            About ShopGlass
          </h1>
          <p className="text-white/80 text-lg">
            Discover the future of online shopping with our glassmorphism design
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass-pink p-6 rounded-2xl hover-pink">
            <h3 className="text-xl font-semibold text-white mb-4">Our Mission</h3>
            <p className="text-white/80">
              We're revolutionizing the e-commerce experience with cutting-edge design and 
              seamless user interactions. Our glassmorphism interface creates an immersive 
              shopping environment that's both beautiful and functional.
            </p>
          </div>

          <div className="glass-pink p-6 rounded-2xl hover-pink">
            <h3 className="text-xl font-semibold text-white mb-4">Innovation</h3>
            <p className="text-white/80">
              Using the latest web technologies including React, Tailwind CSS, and 
              interactive particles, we deliver a shopping experience that's not just 
              about products, but about the journey of discovery.
            </p>
          </div>

          <div className="glass-pink p-6 rounded-2xl hover-pink">
            <h3 className="text-xl font-semibold text-white mb-4">Quality</h3>
            <p className="text-white/80">
              Every product in our catalog is carefully curated to ensure the highest 
              quality standards. We believe in providing value that goes beyond just 
              the purchase.
            </p>
          </div>

          <div className="glass-pink p-6 rounded-2xl hover-pink">
            <h3 className="text-xl font-semibold text-white mb-4">Community</h3>
            <p className="text-white/80">
              Join our growing community of satisfied customers who appreciate both 
              quality products and exceptional design. Your feedback drives our 
              continuous improvement.
            </p>
          </div>
        </div>

        <div className="text-center mt-12">
          <button className="glass-pink hover-pink py-3 px-8 rounded-full text-white font-medium transition-all duration-300 transform hover:scale-105">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}
