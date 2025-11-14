import ItemCategorie from "./item-categorie";

export default function Directory({ categories, add }) {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4 animate-float">
            <span style={{
              background: 'linear-gradient(to right, #FFE6EA, #FFB3C1, #E6B3C0)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Discover Amazing Products
            </span>
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Explore our curated collection of premium products with stunning glassmorphism design
          </p>
        </div>
        
        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
          {categories.map((product, index) => (
            <div 
              key={product.id}
              className="animate-float"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ItemCategorie add={add} product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
