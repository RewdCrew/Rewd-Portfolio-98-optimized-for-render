export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-rewd-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-overlay"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')"
        }}
      ></div>
      
      <div className="relative z-10 text-center text-rewd-white px-4">
        <h1 className="text-6xl md:text-8xl font-black mb-6 text-shadow" data-testid="hero-title">
          <span className="text-rewd-red">REWD</span>
        </h1>
        <h2 className="text-2xl md:text-4xl font-bold mb-4 text-shadow" data-testid="hero-subtitle">Vincent Söder Willhans</h2>
        <p className="text-xl md:text-2xl mb-8 text-shadow" data-testid="hero-description">Sweden's Top Beatboxer | Vice-Champion 2024</p>
        <a 
          href="#about" 
          className="inline-block bg-rewd-red text-rewd-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-all duration-300 hover-scale shadow-lg"
          data-testid="button-discover-journey"
        >
          Discover My Journey
        </a>
      </div>
    </section>
  );
}
