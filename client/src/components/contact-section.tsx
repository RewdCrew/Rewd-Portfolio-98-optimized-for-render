import { Mail, Phone } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-rewd-black">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-5xl font-black text-rewd-white mb-4 text-center" data-testid="contact-title">
          Get In <span className="text-rewd-red">Touch</span>
        </h2>
        <p className="text-xl text-gray-300 text-center mb-12" data-testid="contact-subtitle">Ready to book me for your next event?</p>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-bold text-rewd-white mb-8" data-testid="contact-work-together-title">Let's Work Together</h3>
            
            <div className="space-y-6">
              <div className="flex items-center justify-center md:justify-start space-x-4" data-testid="contact-email">
                <div className="bg-rewd-red p-3 rounded-full">
                  <Mail className="w-6 h-6 text-rewd-white" />
                </div>
                <div>
                  <p className="text-gray-300">Email</p>
                  <a 
                    href="mailto:Vincent_willhans@hotmail.com" 
                    className="text-rewd-white font-bold text-lg hover:text-rewd-red transition-all duration-300"
                    data-testid="link-email"
                  >
                    Vincent_willhans@hotmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-center justify-center md:justify-start space-x-4" data-testid="contact-phone">
                <div className="bg-rewd-red p-3 rounded-full">
                  <Phone className="w-6 h-6 text-rewd-white" />
                </div>
                <div>
                  <p className="text-gray-300">Phone</p>
                  <a 
                    href="tel:070-225 90 61" 
                    className="text-rewd-white font-bold text-lg hover:text-rewd-red transition-all duration-300"
                    data-testid="link-phone"
                  >
                    070-225 90 61
                  </a>
                </div>
              </div>
            </div>
            
            <div className="mt-8" data-testid="contact-services">
              <h4 className="text-rewd-red font-bold mb-4">Available For:</h4>
              <ul className="text-gray-300 space-y-2">
                <li data-testid="service-live-performances">• Live Performances</li>
                <li data-testid="service-corporate-events">• Corporate Events</li>
                <li data-testid="service-music-collaborations">• Music Collaborations</li>
                <li data-testid="service-competition-judging">• Competition Judging</li>
                <li data-testid="service-workshop-sessions">• Workshop Sessions</li>
              </ul>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Contact Rewd for bookings" 
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="contact-image"
            />
            <div className="absolute inset-0 bg-rewd-red/20 rounded-2xl"></div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
