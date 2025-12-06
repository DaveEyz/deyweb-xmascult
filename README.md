# XMAS CULT - Community Takeover

A festive, brutalist-style Solana token landing page with Christmas theme and real-time stats.

## Features

- 🎄 **Festive Design** - Christmas-themed brutalist UI
- ❄️ **Snowflake Animation** - Animated snowflakes falling
- 📊 **Real-time Stats** - Live market cap, price, and liquidity from DexScreener API
- 📈 **Live Chart** - Embedded DexScreener chart
- 🎨 **Brutalist Aesthetic** - Bold borders and shadows
- 📱 **Fully Responsive** - Works on all devices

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

### Build

```bash
npm run build
```

## Configuration

### Images Required

Add these images to the `public/` folder:
- `image_5e77db.jpg` - Main logo/hero image
- `image_60a258.png` - Franklin turtle image
- `image_609fac.jpg` - Franklin banner image

### Contract Address

Update the contract address in `src/App.jsx`:
- Find `copyToClipboard('9BYVxhYF4tWSRVyJUBSVC8PaAhuuiCiAbmfy4hUApump')`
- Replace with your actual contract address

### DexScreener Pair

Update the pair address in `src/App.jsx`:
- Find `const pairAddress = 'H6uxY1HgGXUQ82qKbiD6ozAnZA2ot3g6r9k71GuVaqdY'`
- Replace with your actual pair address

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
