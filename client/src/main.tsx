import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { registerServiceWorker } from "./utils/registerSW";

const REWD_ASCII = `
%c
██████╗ ███████╗██╗    ██╗██████╗ 
██╔══██╗██╔════╝██║    ██║██╔══██╗
██████╔╝█████╗  ██║ █╗ ██║██║  ██║
██╔══██╗██╔══╝  ██║███╗██║██║  ██║
██║  ██║███████╗╚███╔███╔╝██████╔╝
╚═╝  ╚═╝╚══════╝ ╚══╝╚══╝ ╚═════╝ 
                                  
    🎤 Swedish Beatbox Champion 🏆
    
%c🔊 Dropping beats since day one
📍 Sweden → World
🌐 rewd.se

%c👀 You found the secret console!
`;

console.log(
  REWD_ASCII,
  'color: #dc2626; font-weight: bold; font-size: 12px; text-shadow: 2px 2px 0 #000;',
  'color: #888; font-size: 11px;',
  'color: #22c55e; font-style: italic;'
);

createRoot(document.getElementById("root")!).render(<App />);

// Register service worker for PWA functionality
if (import.meta.env.PROD) {
  registerServiceWorker();
}
