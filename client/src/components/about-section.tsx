export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-rewd-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-black mb-8" data-testid="about-title">
              About <span className="text-rewd-red">REWD</span>
            </h2>
            <div className="text-lg leading-relaxed space-y-6" data-testid="about-content">
              <p>Hi, my name is <strong>Vincent Söder Willhans</strong>, better known as <strong className="text-rewd-red">Rewd</strong>, one of Sweden's top beatboxers. I've gathered millions of views across social media, especially on TikTok.</p>
              
              <p>For the past 7 years, I've been performing live on stage, sharing the spotlight as a support act for <strong>Dogge Doggelito</strong> and performing with <strong>Trainspotters</strong>.</p>
              
              <p>In 2024, I earned the <strong className="text-rewd-red">Vice-Champion title</strong> at the Swedish Beatbox Championships. Over the past 5 years alone, I've taken part in about <strong>50 events</strong>, including a special performance for <strong>Tyler1 at DreamHack</strong>.</p>
            </div>
            
            <div className="grid grid-cols-3 gap-6 mt-8" data-testid="about-stats">
              <div className="text-center">
                <div className="text-3xl font-black text-rewd-red mb-2" data-testid="stat-years">7+</div>
                <div className="text-sm font-medium">Years Performing</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black text-rewd-red mb-2" data-testid="stat-events">50+</div>
                <div className="text-sm font-medium">Events</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-black text-rewd-red mb-2" data-testid="stat-ranking">#2</div>
                <div className="text-sm font-medium">Sweden 2024</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=1000" 
              alt="Vincent Söder Willhans (Rewd) portrait" 
              className="rounded-2xl shadow-2xl w-full h-auto hover-scale transition-all duration-300"
              data-testid="about-portrait"
            />
            <div className="absolute -bottom-6 -right-6 bg-rewd-red text-rewd-white p-6 rounded-2xl shadow-xl" data-testid="about-achievement-badge">
              <div className="text-2xl font-black">Vice-Champion</div>
              <div className="text-sm">Sweden 2024</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
