const LoadingSpinner = () => {
  return (
    <div className="min-h-screen flex items-center justify-center pt-24">
      <div className="glass p-8 rounded-3xl text-center animate-float">
        <div className="relative">
          <div className="w-16 h-16 mx-auto mb-4">
            <div className="absolute inset-0 rounded-full border-4 border-pink-400/30"></div>
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-pink-400 animate-spin"></div>
          </div>
          <p className="text-white/80 text-lg">Loading amazing products...</p>
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;