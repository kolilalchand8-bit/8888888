import { useState } from 'react';
import { Phone, MessageCircle, ShoppingBag, MapPin, Clock, Star, CheckCircle, Truck, RefreshCw, Award, X } from 'lucide-react';

const WHATSAPP_NUMBER = '919876543210';
const CALL_NUMBER = '+919876543210';

const products = [
  {
    id: 1,
    name: 'Decorative Cushion Cover Set',
    description: '5 pcs premium cotton cushion covers with artistic prints',
    originalPrice: 899,
    salePrice: 449,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80&auto=format',
  },
  {
    id: 2,
    name: 'Ceramic Flower Vase',
    description: 'Hand-painted ceramic vase for living room decoration',
    originalPrice: 750,
    salePrice: 375,
    image: 'https://images.unsplash.com/photo-1602166756636-d5c4fb65a4b9?w=400&q=80&auto=format',
  },
  {
    id: 3,
    name: 'Wooden Wall Clock',
    description: 'Elegant wooden wall clock with silent quartz movement',
    originalPrice: 1299,
    salePrice: 649,
    image: 'https://images.unsplash.com/photo-1564429097439-e400644ee6d5?w=400&q=80&auto=format',
  },
  {
    id: 4,
    name: 'Photo Frame Set',
    description: '6 pcs decorative photo frames in assorted sizes',
    originalPrice: 1100,
    salePrice: 550,
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=400&q=80&auto=format',
  },
  {
    id: 5,
    name: 'Glass Candle Holder Set',
    description: '3 pcs elegant glass candle holders for home decor',
    originalPrice: 699,
    salePrice: 349,
    image: 'https://images.unsplash.com/photo-1602872030099-1ec2e6c96de3?w=400&q=80&auto=format',
  },
  {
    id: 6,
    name: 'Embroidered Table Runner',
    description: 'Beautiful hand-embroidered table runner, 72 inch',
    originalPrice: 599,
    salePrice: 299,
    image: 'https://images.unsplash.com/photo-1565183928294-7063f23ce0f8?w=400&q=80&auto=format',
  },
  {
    id: 7,
    name: 'Designer Curtain Set',
    description: '2 pcs premium designer curtains, 9 ft length',
    originalPrice: 2199,
    salePrice: 1099,
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&q=80&auto=format',
  },
  {
    id: 8,
    name: 'Round Decorative Mirror',
    description: 'Ornate round mirror with golden frame for walls',
    originalPrice: 1800,
    salePrice: 899,
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=400&q=80&auto=format',
  },
  {
    id: 9,
    name: 'LED Fairy Lights',
    description: '10 meter warm white LED string lights for decoration',
    originalPrice: 499,
    salePrice: 249,
    image: 'https://images.unsplash.com/photo-1511702771955-42b52e1cd168?w=400&q=80&auto=format',
  },
  {
    id: 10,
    name: 'Handcrafted Showpiece',
    description: 'Artisanal handcrafted showpiece for shelf decoration',
    originalPrice: 1499,
    salePrice: 749,
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=400&q=80&auto=format',
  },
  {
    id: 11,
    name: 'Artificial Flower Basket',
    description: 'Lifelike artificial flower arrangement in wicker basket',
    originalPrice: 850,
    salePrice: 425,
    image: 'https://images.unsplash.com/photo-1487530811015-780ae38d0e06?w=400&q=80&auto=format',
  },
  {
    id: 12,
    name: 'Decorative Wall Hanging',
    description: 'Boho macrame wall hanging with feather and bead details',
    originalPrice: 999,
    salePrice: 499,
    image: 'https://images.unsplash.com/photo-1601628828688-632f38a5a7d0?w=400&q=80&auto=format',
  },
];

const features = [
  { icon: <Award size={32} />, title: 'Premium Quality', desc: 'Handpicked products that meet highest quality standards' },
  { icon: <CheckCircle size={32} />, title: 'Best Prices', desc: 'Unbeatable deals with up to 50% off on all items' },
  { icon: <Truck size={32} />, title: 'Fast Delivery', desc: 'Quick and safe delivery right to your doorstep' },
  { icon: <RefreshCw size={32} />, title: 'Easy Returns', desc: '7-day hassle-free return and exchange policy' },
];

const testimonials = [
  { name: 'Priya Sharma', location: 'Delhi', rating: 5, review: 'Bahut achhe products hain! Ghar ki decoration ekdum badal gayi. WhatsApp se order karna bahut aasaan tha.' },
  { name: 'Rajesh Kumar', location: 'Noida', rating: 5, review: 'Quality is excellent and price is very reasonable. Cushion covers are beautiful. Will order again!' },
  { name: 'Meena Gupta', location: 'Gurgaon', rating: 5, review: 'Flower vase aur candle holders liye, dono hi bohot sundar hain. Packaging bhi achhi thi. Highly recommended!' },
];

function OrderModal({ product, onClose }: { product: typeof products[0]; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={onClose}>
      <div
        className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-8 text-center relative"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={24} />
        </button>
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={36} className="text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Order Request Sent!</h3>
        <p className="text-gray-600 mb-1">
          <span className="font-semibold text-orange-600">{product.name}</span>
        </p>
        <p className="text-gray-500 text-sm mb-6">
          Hamari team aapko jald hi <span className="font-semibold text-green-600">WhatsApp</span> ya <span className="font-semibold text-blue-600">Call</span> karegi. Shukriya!
        </p>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi, I want to order: ${product.name} at ₹${product.salePrice}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-3 rounded-full font-bold text-white text-lg mb-3 transition-transform hover:scale-105 active:scale-95"
          style={{ backgroundColor: '#25D366' }}
        >
          Confirm on WhatsApp
        </a>
        <button
          onClick={onClose}
          className="block w-full py-3 rounded-full font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
}

function ProductCard({ product }: { product: typeof products[0] }) {
  const [showModal, setShowModal] = useState(false);
  const discount = Math.round(((product.originalPrice - product.salePrice) / product.originalPrice) * 100);

  return (
    <>
      {showModal && <OrderModal product={product} onClose={() => setShowModal(false)} />}
      <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col">
        {/* Product Image */}
        <div className="relative overflow-hidden rounded-t-3xl" style={{ aspectRatio: '1/1' }}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
          {/* Discount Badge */}
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1.5 rounded-full text-white text-xs font-bold shadow-md" style={{ backgroundColor: '#e53e3e' }}>
              {discount}% CHOOT
            </span>
          </div>
          <div className="absolute top-3 right-3">
            <span className="px-3 py-1.5 rounded-full text-white text-xs font-bold shadow-md" style={{ backgroundColor: '#FF6B00' }}>
              SALE
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-bold text-gray-800 text-base mb-1 leading-tight">{product.name}</h3>
          <p className="text-gray-500 text-xs mb-4 leading-relaxed">{product.description}</p>

          {/* Prices */}
          <div className="flex items-baseline gap-3 mb-5">
            <span className="text-2xl font-extrabold" style={{ color: '#2d7a2d' }}>
              ₹{product.salePrice.toLocaleString('en-IN')}
            </span>
            <span className="text-base text-gray-400 line-through font-medium">
              ₹{product.originalPrice.toLocaleString('en-IN')}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 mt-auto">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi, I'm interested in: ${product.name} (₹${product.salePrice})`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-full text-white text-xs font-bold transition-transform hover:scale-105 active:scale-95 shadow-md"
              style={{ backgroundColor: '#25D366' }}
            >
              <MessageCircle size={14} />
              WhatsApp
            </a>
            <a
              href={`tel:${CALL_NUMBER}`}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-full text-white text-xs font-bold transition-transform hover:scale-105 active:scale-95 shadow-md"
              style={{ backgroundColor: '#2196F3' }}
            >
              <Phone size={14} />
              Call
            </a>
            <button
              onClick={() => setShowModal(true)}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-full text-white text-xs font-bold transition-transform hover:scale-105 active:scale-95 shadow-md"
              style={{ backgroundColor: '#FF6B00' }}
            >
              <ShoppingBag size={14} />
              Order
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={16} fill="#f59e0b" className="text-yellow-400" />
      ))}
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#fdf6ee', fontFamily: "'Segoe UI', sans-serif" }}>

      {/* HERO BANNER */}
      <section
        className="relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #7b2d00 0%, #c0392b 30%, #e67e22 65%, #f39c12 100%)',
          minHeight: '420px',
        }}
      >
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-10 bg-white" />
        <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full opacity-10 bg-white" />
        <div className="absolute top-1/2 right-1/4 w-32 h-32 rounded-full opacity-5 bg-white" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-16 flex flex-col items-center text-center">
          {/* Sale Badge */}
          <div className="mb-6 inline-block">
            <span
              className="px-6 py-2 rounded-full text-white text-sm font-extrabold tracking-widest uppercase shadow-lg animate-pulse"
              style={{ backgroundColor: 'rgba(255,255,255,0.25)', border: '2px solid rgba(255,255,255,0.6)' }}
            >
              MEGA SALE — UP TO 50% OFF
            </span>
          </div>

          {/* Store Name */}
          <h1
            className="text-5xl md:text-7xl font-extrabold text-white mb-3 leading-tight drop-shadow-lg"
            style={{ textShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
          >
            Unique Home Decor
          </h1>

          {/* Hindi Tagline */}
          <p className="text-xl md:text-2xl text-orange-100 font-semibold mb-2">
            Ghar Ko Banao Khubsurat — Behtareen Deals Har Din!
          </p>
          <p className="text-base md:text-lg text-orange-200 mb-8">
            Premium Home Décor at Unbeatable Prices
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#products"
              className="px-8 py-4 rounded-full text-white font-bold text-lg shadow-xl transition-transform hover:scale-105 active:scale-95"
              style={{ backgroundColor: '#FF6B00' }}
            >
              Abhi Kharido
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi, I want to browse your products`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full font-bold text-white text-lg shadow-xl transition-transform hover:scale-105 active:scale-95"
              style={{ backgroundColor: '#25D366' }}
            >
              <span className="flex items-center gap-2"><MessageCircle size={20} /> WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* INFO BAR */}
      <div className="bg-white border-b border-orange-100 py-3 px-4">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-6 text-sm text-gray-600">
          <span className="flex items-center gap-1.5"><MapPin size={14} className="text-orange-500" /> Shop No. 12, Main Market, Sadar Bazar, New Delhi - 110006</span>
          <span className="flex items-center gap-1.5"><Phone size={14} className="text-blue-500" /> +91 98765 43210</span>
          <span className="flex items-center gap-1.5"><Clock size={14} className="text-green-500" /> Mon–Sat: 10:00 AM – 8:00 PM</span>
        </div>
      </div>

      {/* PRODUCTS SECTION */}
      <section id="products" className="max-w-6xl mx-auto px-4 py-14">
        <div className="text-center mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-bold text-white mb-3" style={{ backgroundColor: '#e53e3e' }}>
            SABSE BADE OFFERS
          </span>
          <h2 className="text-4xl font-extrabold text-gray-800 mb-3">Hamare Products</h2>
          <p className="text-gray-500 max-w-lg mx-auto">Sabhi products par bhari choot — original rate ke sath sale rate dekhen</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-14 px-4" style={{ background: 'linear-gradient(135deg, #fff3e0 0%, #fce4d6 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-extrabold text-gray-800 mb-3">Hamen Kyun Chunen?</h2>
            <p className="text-gray-500">Hamare saath shopping ka anubhav allag hai</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-7 text-center shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white"
                  style={{ background: 'linear-gradient(135deg, #e67e22, #c0392b)' }}
                >
                  {f.icon}
                </div>
                <h3 className="font-bold text-gray-800 text-lg mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-gray-800 mb-3">Hamare Khush Grahak</h2>
          <p className="text-gray-500">Log kya kehte hain hamare products ke bare mein</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-3xl p-7 shadow-md hover:shadow-xl transition-all duration-300">
              <StarRating count={t.rating} />
              <p className="text-gray-600 mt-4 mb-5 leading-relaxed italic">"{t.review}"</p>
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-lg"
                  style={{ background: 'linear-gradient(135deg, #e67e22, #c0392b)' }}
                >
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-bold text-gray-800 text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="py-14 px-4"
        style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold text-white mb-2">Humse Sampark Karen</h2>
          <p className="text-blue-200 mb-10">Kisi bhi product ke liye WhatsApp, Call ya visit karen</p>

          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 mb-8 border border-white/20">
            <h3 className="text-3xl font-extrabold text-orange-400 mb-6">Unique Home Decor</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-white mb-8">
              <div className="bg-white/10 rounded-2xl p-5">
                <MapPin size={28} className="text-orange-400 mx-auto mb-3" />
                <p className="font-semibold text-sm leading-relaxed">Shop No. 12, Main Market,<br />Sadar Bazar, New Delhi - 110006</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-5">
                <Phone size={28} className="text-blue-300 mx-auto mb-3" />
                <p className="font-semibold text-sm">+91 98765 43210</p>
                <p className="text-blue-200 text-xs mt-1">Call Ya WhatsApp Karen</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-5">
                <Clock size={28} className="text-green-300 mx-auto mb-3" />
                <p className="font-semibold text-sm">Mon – Sat</p>
                <p className="text-green-200 text-sm">10:00 AM – 8:00 PM</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi, main Unique Home Decor se products dekhna chahta hoon`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-8 py-4 rounded-full text-white font-bold text-lg shadow-xl transition-transform hover:scale-105 active:scale-95"
                style={{ backgroundColor: '#25D366' }}
              >
                <MessageCircle size={22} />
                WhatsApp Karen
              </a>
              <a
                href={`tel:${CALL_NUMBER}`}
                className="flex items-center justify-center gap-3 px-8 py-4 rounded-full text-white font-bold text-lg shadow-xl transition-transform hover:scale-105 active:scale-95"
                style={{ backgroundColor: '#2196F3' }}
              >
                <Phone size={22} />
                Abhi Call Karen
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 text-center py-7 px-4">
        <p className="text-lg font-bold text-white mb-1">Unique Home Decor</p>
        <p className="text-sm mb-1">Shop No. 12, Main Market, Sadar Bazar, New Delhi - 110006</p>
        <p className="text-sm mb-4">Phone: +91 98765 43210</p>
        <p className="text-xs text-gray-600">© 2024 Unique Home Decor. All rights reserved. | Sabhi products par 50% tak ki choot.</p>
      </footer>

      {/* FLOATING BUTTONS */}
      <div className="fixed bottom-6 right-4 flex flex-col gap-3 z-40">
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi, I'm interested in your products`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl transition-transform hover:scale-110 active:scale-95"
          style={{ backgroundColor: '#25D366' }}
          title="WhatsApp"
        >
          <MessageCircle size={26} />
        </a>
        <a
          href={`tel:${CALL_NUMBER}`}
          className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl transition-transform hover:scale-110 active:scale-95"
          style={{ backgroundColor: '#2196F3' }}
          title="Call"
        >
          <Phone size={26} />
        </a>
      </div>
    </div>
  );
}
