# XMAS CULT - The Festive Meme Coin

A brutalist, Christmas-themed Solana token landing page with video vault and live chart integration.

## Features

- 🎄 **Christmas Theme** - Festive red and green colors with snowflake animations
- 🎬 **Video Vault** - Three promotional videos (buy, chill, diamond-hands)
- 📊 **Live Chart** - Real-time DexScreener chart embedded
- 🎨 **Brutalist Design** - Bold borders, chunky shadows, cartoon fonts
- 📱 **Fully Responsive** - Works on all devices
- 🤝 **Community Takeover** - Highlights the community-led project

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling with custom Christmas colors
- **AOS** - Scroll animations
- **Font Awesome** - Icons
- **Google Fonts** - Chewy & Patrick Hand

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:5173` (or the port shown in terminal)

### Build

```bash
npm run build
```

## Configuration

All settings are in the `CONFIG` object at the top of `src/App.jsx`:

```javascript
const CONFIG = {
  name: "XMAS CULT",
  symbol: "$XMAS",
  address: "9BYVxhYF4tWSRVyJUBSVC8PaAhuuiCiAbmfy4hUApump",
  supply: "1,000,000,000",
  telegram: "https://t.me/XMAS_SOL_CTO",
  twitter: "https://x.com/i/communities/1997196713358954743",
  dexScreener: "https://dexscreener.com/solana/H6uxY1HgGXUQ82qKbiD6ozAnZA2ot3g6r9k71GuVaqdY",
  pump: "https://pump.fun/coin/9BYVxhYF4tWSRVyJUBSVC8PaAhuuiCiAbmfy4hUApump"
};
```

## Assets

Required assets in `public/` folder:
- `xmas-cult-logo.jpg` - Logo for header
- `xmas-cult.jpg` - Main hero image
- `buy.mp4` - Buy video
- `chill.mp4` - Chill video
- `diamond-hands.mp4` - Diamond hands video

## Customization

### Colors

Edit `tailwind.config.js`:
- `xmas-red`: `#D42424`
- `xmas-green`: `#14532D`
- `snow`: `#FDFBF7`
- `coal`: `#1a1a1a`
- `telegram`: `#0088cc`

## Deployment

This project is configured for easy deployment on Vercel:

1. Push to GitHub
2. Import project in Vercel
3. Vercel will auto-detect Vite settings
4. Deploy!

## License

MIT
