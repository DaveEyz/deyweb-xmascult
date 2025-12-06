import { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

// --- CONFIGURATION ---
const CONFIG = {
  name: "XMAS CULT",
  symbol: "$XMAS",
  address: "9BYVxhYF4tWSRVyJUBSVC8PaAhuuiCiAbmfy4hUApump",
  supply: "1,000,000,000",
  telegram: "https://t.me/XMAS_SOL_CTO",
  twitter: "https://x.com/i/communities/1997196713358954743",
  website: "https://yourwebsite.com",
  dexScreener: "https://dexscreener.com/solana/H6uxY1HgGXUQ82qKbiD6ozAnZA2ot3g6r9k71GuVaqdY",
  pump: "https://pump.fun/coin/9BYVxhYF4tWSRVyJUBSVC8PaAhuuiCiAbmfy4hUApump"
};

function App() {
  const [copied, setCopied] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });
  }, []);

  const copyAddress = () => {
    const textarea = document.createElement('textarea');
    textarea.value = CONFIG.address;
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
    document.body.removeChild(textarea);
  };

  const videos = [
    {
      id: 'buy',
      title: 'BUY NOW',
      file: '/buy.mp4',
      description: 'Join the cult'
    },
    {
      id: 'chill',
      title: 'CHILL VIBES',
      file: '/chill.mp4',
      description: 'Relax and hold'
    },
    {
      id: 'diamond',
      title: 'DIAMOND HANDS',
      file: '/diamond-hands.mp4',
      description: 'Never sell'
    }
  ];

  return (
    <div className="min-h-screen bg-xmas-green text-white relative overflow-x-hidden">
      {/* Snowflakes */}
      <div className="fixed inset-0 pointer-events-none z-30">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="snowflake">❄</div>
        ))}
      </div>

      {/* Vignette & Noise */}
      <div className="vignette"></div>
      <div className="noise"></div>

      {/* Navigation */}
      <nav className="fixed w-full z-50 px-4 py-4 top-0 left-0">
        <div className="max-w-6xl mx-auto bg-white border-4 border-black shadow-brutal rounded-full px-4 md:px-6 py-3 flex justify-between items-center transform transition-all hover:scale-[1.01]">
          <div className="flex items-center gap-3">
            <img 
              src="/xmas-cult-logo.jpg" 
              alt="Xmas Cult Logo"
              className="w-12 h-12 md:w-16 md:h-16 object-cover rounded-full border-2 border-black"
            />
            <span className="font-display text-2xl md:text-3xl leading-none pt-1 text-black">XMAS CULT</span>
          </div>
          
          <div className="hidden md:flex gap-6 font-display text-xl text-black">
            <a href="#hero" className="hover:text-xmas-red transition-colors">Home</a>
            <a href="#about" className="hover:text-xmas-red transition-colors">About</a>
            <a href="#vault" className="hover:text-xmas-red transition-colors">Vault</a>
            <a href="#tokenomics" className="hover:text-xmas-red transition-colors">Tokenomics</a>
          </div>

          <a 
            href={CONFIG.pump} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="bg-xmas-red hover:bg-red-600 text-white font-display text-xl px-6 py-2 rounded-full border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
          >
            Buy {CONFIG.symbol}
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="hero" className="min-h-screen flex items-center justify-center relative pt-32 md:pt-20 pb-20">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-center gap-12">
            
            {/* Text Content */}
            <div className="w-full md:w-1/2 text-center md:text-left space-y-8" data-aos="fade-right">
              <div className="inline-block bg-xmas-red px-6 py-2 border-4 border-black shadow-brutal transform -rotate-2">
                <span className="font-display text-xl md:text-2xl font-bold text-white">🎄 OFFICIAL SOLANA TOKEN</span>
              </div>

              <h1 className="font-display text-7xl md:text-9xl leading-[0.9] text-white drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                XMAS <br />
                <span className="text-xmas-red text-stroke-black">CULT</span>
                <br />
                <span className="text-4xl md:text-6xl text-white">{CONFIG.symbol}</span>
              </h1>
              
              <p className="text-2xl font-bold max-w-lg mx-auto md:mx-0 bg-white/90 text-black p-4 rounded-xl border-4 border-black shadow-brutal">
                The most festive meme coin on Solana. Join the cult. Spread the cheer. HODL forever.
              </p>
              
              {/* Contract Address Box */}
              <div 
                className="bg-white p-4 border-4 border-black shadow-brutal-lg rounded-xl max-w-md mx-auto md:mx-0 group cursor-pointer hover:bg-gray-50 transition-colors relative overflow-hidden" 
                onClick={copyAddress}
              >
                <div className="absolute top-0 right-0 bg-xmas-red text-xs font-bold px-2 py-1 border-l-2 border-b-2 border-black text-white">
                  {copied ? 'COPIED!' : 'CLICK TO COPY'}
                </div>
                <p className="text-sm font-bold opacity-60 mb-1 text-black">CONTRACT ADDRESS (SOL)</p>
                <div className="font-mono text-sm md:text-base font-black break-all text-black">{CONFIG.address}</div>
                <i className="fa-regular fa-copy absolute right-4 bottom-4 text-2xl group-hover:scale-110 transition-transform text-black"></i>
              </div>

              <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
                <a 
                  href={CONFIG.telegram} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-telegram text-white font-display text-2xl px-8 py-4 rounded-xl border-4 border-black shadow-brutal hover:translate-y-1 hover:shadow-none transition-all flex items-center gap-2"
                >
                  <i className="fa-brands fa-telegram"></i> Telegram
                </a>
                <a 
                  href={CONFIG.twitter} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-black text-white font-display text-2xl px-8 py-4 rounded-xl border-4 border-black shadow-brutal hover:translate-y-1 hover:shadow-none transition-all flex items-center gap-2"
                >
                  <i className="fa-brands fa-twitter"></i> Twitter
                </a>
              </div>
            </div>

            {/* Hero Image */}
            <div className="w-full md:w-1/2 relative" data-aos="zoom-in">
              <div className="relative w-full max-w-lg mx-auto">
                <img 
                  src="/xmas-cult.jpg" 
                  alt="Xmas Cult"
                  className="w-full h-auto object-contain border-4 border-black shadow-brutal-xl rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Infinite Marquee */}
      <div className="bg-black py-4 border-y-4 border-white z-20 relative overflow-hidden">
        <div className="marquee-container font-display text-4xl text-xmas-red">
          <div className="marquee-content gap-8 px-4">
            <span>🎄 {CONFIG.symbol}</span> <span>★</span> <span>XMAS CULT</span> <span>★</span> <span>JOIN THE CULT</span> <span>★</span> <span>SPREAD THE CHEER</span> <span>★</span> <span>HODL FOREVER</span> <span>★</span>
            <span>🎄 {CONFIG.symbol}</span> <span>★</span> <span>XMAS CULT</span> <span>★</span> <span>JOIN THE CULT</span> <span>★</span> <span>SPREAD THE CHEER</span> <span>★</span> <span>HODL FOREVER</span> <span>★</span>
          </div>
          <div className="marquee-content gap-8 px-4" aria-hidden="true">
            <span>🎄 {CONFIG.symbol}</span> <span>★</span> <span>XMAS CULT</span> <span>★</span> <span>JOIN THE CULT</span> <span>★</span> <span>SPREAD THE CHEER</span> <span>★</span> <span>HODL FOREVER</span> <span>★</span>
            <span>🎄 {CONFIG.symbol}</span> <span>★</span> <span>XMAS CULT</span> <span>★</span> <span>JOIN THE CULT</span> <span>★</span> <span>SPREAD THE CHEER</span> <span>★</span> <span>HODL FOREVER</span> <span>★</span>
          </div>
        </div>
      </div>

      {/* About Section */}
      <section id="about" className="py-24 bg-white text-black border-t-4 border-black relative">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-xmas-green/10 border-4 border-black shadow-brutal-xl rounded-3xl p-8 md:p-12 relative">
            {/* Decorative Elements */}
            <i className="fa-solid fa-star text-6xl text-xmas-red absolute -top-8 -right-8 animate-spin-slow"></i>
            <i className="fa-solid fa-snowflake text-6xl text-xmas-green absolute -bottom-8 -left-8 animate-spin-slow" style={{animationDirection: 'reverse'}}></i>

            <h2 className="font-display text-5xl md:text-6xl mb-8 text-xmas-red text-stroke-black drop-shadow-[4px_4px_0_#000] transform -rotate-1">
              ABOUT XMAS
            </h2>
            
            <div className="space-y-6 text-xl font-bold leading-relaxed text-black">
              <p>
                The <span className="text-xmas-red font-black bg-black px-2 py-1 transform skew-x-12 inline-block text-white">XMAS</span> token is inspired by holiday celebrations, representing Christmas culture, with its logo featuring Santa Claus and a snowman to embody a joyful festive atmosphere.
              </p>
              <p>
                The token is promoted through listings on <span className="underline decoration-wavy decoration-xmas-red">MoontokOfficial</span> and <span className="underline decoration-wavy decoration-xmas-red">fourtislisting</span>, payment of Dextools Nitro fees, updating Mobyscreener and Dextools information, and submitting listing requests to JupiterExchange, CoinMarketCap, and GeckoTerminal, while fostering the holiday spirit through community activities.
              </p>
            </div>

            {/* Status Badges */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border-4 border-black shadow-brutal rounded-xl p-6 text-center">
                <div className="text-4xl mb-2">⚡️</div>
                <div className="font-display text-3xl text-xmas-red mb-1">30</div>
                <div className="font-bold text-sm uppercase tracking-widest text-black">Active Boosts</div>
              </div>

              <div className="bg-white border-4 border-black shadow-brutal rounded-xl p-6 text-center">
                <div className="text-4xl mb-2">✅</div>
                <div className="font-display text-2xl text-xmas-green mb-1">Dex Paid</div>
                <div className="font-bold text-sm uppercase tracking-widest text-black">4d ago 🟢</div>
              </div>

              <div className="bg-white border-4 border-black shadow-brutal rounded-xl p-6 text-center">
                <div className="text-4xl mb-2">🤝</div>
                <div className="font-display text-2xl text-xmas-red mb-1">CTO</div>
                <div className="font-bold text-sm uppercase tracking-widest text-black">4h ago 🟢</div>
              </div>
            </div>

            {/* Community Takeover Badge */}
            <div className="mt-8 bg-xmas-red text-white p-6 border-4 border-black shadow-brutal-lg rounded-xl text-center">
              <div className="font-display text-3xl mb-2">🎄 COMMUNITY TAKEOVER 🎄</div>
              <p className="text-lg font-bold">
                Original team rugged, this cult deserves a better Christmas! The community has taken over and is building something special.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Vault Section */}
      <section id="vault" className="py-24 bg-white text-black relative">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-6xl text-center mb-16 text-xmas-red text-stroke-black drop-shadow-[4px_4px_0_#000]">
            🎬 CULT VAULT
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {videos.map((video, index) => (
              <div 
                key={video.id}
                className="bg-white border-4 border-black shadow-brutal-lg rounded-xl overflow-hidden hover:-translate-y-2 transition-transform duration-300 cursor-pointer"
                data-aos="fade-up"
                data-aos-delay={index * 100}
                onClick={() => setSelectedVideo(video)}
              >
                <div className="aspect-video bg-black relative overflow-hidden">
                  <video 
                    src={video.file}
                    className="w-full h-full object-cover"
                    muted
                    loop
                    playsInline
                    autoPlay
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                    <div className="text-white">
                      <h3 className="font-display text-2xl mb-1">{video.title}</h3>
                      <p className="text-sm opacity-80">{video.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tokenomics Section */}
      <section id="tokenomics" className="py-24 bg-xmas-green text-white border-t-4 border-black relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="font-display text-6xl text-center mb-16 text-xmas-red text-stroke-black drop-shadow-[4px_4px_0_#000]">
            TOKENOMICS
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 text-center max-w-5xl mx-auto">
            <div className="bg-white text-black p-8 rounded-2xl border-4 border-black shadow-[8px_8px_0_#D42424] hover:scale-105 transition-transform">
              <div className="font-display text-6xl mb-2 text-xmas-red">1B</div>
              <div className="font-bold text-xl uppercase tracking-widest">Total Supply</div>
            </div>
            
            <div className="bg-white text-black p-8 rounded-2xl border-4 border-black shadow-[8px_8px_0_#14532D] hover:scale-105 transition-transform">
              <div className="font-display text-6xl mb-2 text-xmas-green">0%</div>
              <div className="font-bold text-xl uppercase tracking-widest">Buy/Sell Tax</div>
            </div>

            <div className="bg-white text-black p-8 rounded-2xl border-4 border-black shadow-[8px_8px_0_#000] hover:scale-105 transition-transform">
              <div className="font-display text-6xl mb-2 text-black">LP</div>
              <div className="font-bold text-xl uppercase tracking-widest">Burned 100%</div>
            </div>
          </div>
          
          <div className="mt-20 text-center">
            <a 
              href={CONFIG.pump} 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-xmas-red text-white font-display text-4xl px-12 py-6 rounded-full border-4 border-black shadow-brutal-xl hover:shadow-none hover:translate-y-2 transition-all animate-bounce"
            >
              🎄 BUY ON PUMP.FUN 🎄
            </a>
          </div>
        </div>
      </section>

      {/* Live Chart Section */}
      <section className="py-24 bg-white text-black border-t-4 border-black relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <h2 className="font-display text-5xl md:text-6xl text-xmas-red text-stroke-black drop-shadow-[4px_4px_0_#000] mb-4 md:mb-0">
              📊 LIVE CHART
            </h2>
            <div className="flex gap-4">
              <a 
                href={CONFIG.dexScreener}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-xmas-red text-white font-display text-xl px-6 py-3 rounded-full border-4 border-black shadow-brutal hover:translate-y-1 hover:shadow-none transition-all"
              >
                View on DexScreener
              </a>
              <a 
                href={CONFIG.pump}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-xmas-green text-white font-display text-xl px-6 py-3 rounded-full border-4 border-black shadow-brutal hover:translate-y-1 hover:shadow-none transition-all"
              >
                View on Pump.fun
              </a>
            </div>
          </div>
          
          <div className="bg-white border-4 border-black shadow-brutal-xl rounded-xl overflow-hidden">
            <div className="bg-xmas-red text-white p-4 border-b-4 border-black flex justify-between items-center">
              <span className="font-display text-2xl font-bold">Real-Time Price Chart</span>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-white"></div>
                <div className="w-3 h-3 rounded-full bg-white"></div>
              </div>
            </div>
            <div className="h-[600px] md:h-[700px] bg-black">
              <iframe
                src={`${CONFIG.dexScreener}?embed=1&theme=dark&trades=0&info=0`}
                className="w-full h-full border-0"
                title="DexScreener Chart"
                allow="clipboard-read; clipboard-write"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 border-t-8 border-xmas-red">
        <div className="container mx-auto px-4 flex flex-col items-center">
          <div className="flex gap-8 mb-8">
            <a href={CONFIG.twitter} target="_blank" rel="noopener noreferrer" className="text-4xl hover:text-xmas-red transition-colors">
              <i className="fa-brands fa-twitter"></i>
            </a>
            <a href={CONFIG.telegram} target="_blank" rel="noopener noreferrer" className="text-4xl hover:text-telegram transition-colors">
              <i className="fa-brands fa-telegram"></i>
            </a>
            <a href={CONFIG.website} target="_blank" rel="noopener noreferrer" className="text-4xl hover:text-xmas-red transition-colors">
              <i className="fa-solid fa-globe"></i>
            </a>
          </div>
          <p className="font-display text-2xl mb-4">XMAS CULT © 2025</p>
          <p className="text-center opacity-50 max-w-lg text-sm">
            {CONFIG.symbol} is a meme coin with no intrinsic value or expectation of financial return. There is no formal team or roadmap.
          </p>
        </div>
      </footer>

      {/* Video Modal */}
      {selectedVideo && (
        <div 
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <div className="max-w-4xl w-full relative" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setSelectedVideo(null)}
              className="absolute -top-12 right-0 text-white text-4xl hover:text-xmas-red transition-colors"
            >
              <i className="fa-solid fa-times"></i>
            </button>
            <div className="bg-black border-4 border-white rounded-xl overflow-hidden">
              <video 
                src={selectedVideo.file}
                className="w-full h-auto"
                controls
                autoPlay
                loop
              />
              <div className="p-4 bg-white text-black">
                <h3 className="font-display text-3xl mb-2">{selectedVideo.title}</h3>
                <p className="text-lg">{selectedVideo.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
