export default function ItemCategorie({ product, add }) {
  return (
    <div className="glass hover-glass group cursor-pointer transition-all duration-500 transform hover:scale-105 p-6">
      <div className="relative overflow-hidden rounded-2xl">
        <img
          alt={product.title}
          src={product.images[0]}
          className="aspect-square w-full object-cover transition-all duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      
      <div className="mt-6 space-y-4">
        <div>
          <h3 className="text-white font-semibold text-lg line-clamp-2 group-hover:text-pink-300 transition-colors duration-300">
            {product.title}
          </h3>
          <p className="text-white/70 text-sm mt-2 line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              ${product.price}
            </span>
            {product.discountPercentage && (
              <span className="text-sm text-white/60 line-through">
                ${(product.price * (1 + product.discountPercentage / 100)).toFixed(2)}
              </span>
            )}
          </div>
          
          <div className="flex items-center space-x-1">
            <span className="text-yellow-400">★</span>
            <span className="text-white/80 text-sm">{product.rating}</span>
          </div>
        </div>

        <button
          className="w-full glass-pink hover-pink py-3 px-6 rounded-full text-white font-medium transition-all duration-300 transform hover:scale-105 active:scale-95"
          onClick={() => add(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
