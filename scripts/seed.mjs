import mongoose from "mongoose";

// Seeds the Selva catalogue. This DELETES every existing service and product
// before inserting, so only run it against a database you mean to reset.
//   MONGODB_URI="mongodb+srv://..." node scripts/seed.mjs
const uri = process.env.MONGODB_URI || process.env.MONGO_URI;

if (!uri) {
  throw new Error("Set MONGODB_URI (or MONGO_URI) before running this seed");
}

const Service = mongoose.model(
  "Service",
  new mongoose.Schema(
    {
      name: { type: String, required: true },
      description: { type: String, required: true },
      price: { type: Number, required: true },
      duration: { type: Number, required: true },
      image: { type: String, required: true },
      category: { type: String, required: true },
      features: [String],
      isPopular: { type: Boolean, default: false },
    },
    { timestamps: true }
  )
);

const Product = mongoose.model(
  "Product",
  new mongoose.Schema(
    {
      name: { type: String, required: true },
      description: { type: String, required: true },
      price: { type: Number, required: true },
      discountPrice: { type: Number },
      image: { type: String, required: true },
      category: { type: String, required: true },
      brand: { type: String, required: true },
      inStock: { type: Boolean, default: true },
      stockQuantity: { type: Number, required: true },
      rating: { type: Number, default: 0 },
      reviews: { type: Number, default: 0 },
      tags: [String],
      isNew: { type: Boolean, default: false },
      isFeatured: { type: Boolean, default: false },
    },
    { timestamps: true }
  )
);

const services = [
  {
    "name": "Gel Manicure",
    "description": "Long-lasting gel colour with a high-shine finish that lasts up to three weeks.",
    "price": 320,
    "duration": 60,
    "image": "https://images.pexels.com/photos/7990113/pexels-photo-7990113.jpeg?auto=compress&cs=tinysrgb&w=900",
    "category": "Manicure",
    "features": [
      "Gel colour",
      "Up to 3 weeks wear",
      "Free removal next visit"
    ],
    "isPopular": true
  },
  {
    "name": "Classic Manicure",
    "description": "Shaping, cuticle care and a classic polish finish for natural nails.",
    "price": 180,
    "duration": 45,
    "image": "https://images.pexels.com/photos/3997390/pexels-photo-3997390.jpeg?auto=compress&cs=tinysrgb&w=900",
    "category": "Manicure",
    "features": [
      "Nail shaping",
      "Cuticle care",
      "Classic polish"
    ],
    "isPopular": true
  },
  {
    "name": "Acrylic Extensions",
    "description": "Sculpted acrylic extensions shaped to your preferred length and finish.",
    "price": 650,
    "duration": 120,
    "image": "https://images.pexels.com/photos/34930141/pexels-photo-34930141.jpeg?auto=compress&cs=tinysrgb&w=900",
    "category": "Extensions",
    "features": [
      "Custom length",
      "Sculpted shape",
      "Two colour options"
    ],
    "isPopular": true
  },
  {
    "name": "Hand-Painted Nail Art",
    "description": "Freehand designs painted by our nail artists, from minimal lines to full sets.",
    "price": 240,
    "duration": 45,
    "image": "https://images.pexels.com/photos/14267564/pexels-photo-14267564.jpeg?auto=compress&cs=tinysrgb&w=900",
    "category": "Nail Art",
    "features": [
      "Freehand design",
      "Per set of 10",
      "Gloss or matte top coat"
    ],
    "isPopular": true
  },
  {
    "name": "Chrome & Foil Finish",
    "description": "Mirror chrome or metallic foil finish applied over gel colour.",
    "price": 300,
    "duration": 50,
    "image": "https://images.pexels.com/photos/37033371/pexels-photo-37033371.jpeg?auto=compress&cs=tinysrgb&w=900",
    "category": "Nail Art",
    "features": [
      "Chrome powder",
      "Foil accents",
      "Sealed with top coat"
    ],
    "isPopular": false
  },
  {
    "name": "Hard Gel Overlay",
    "description": "A strengthening hard gel layer over your natural nail for extra durability.",
    "price": 520,
    "duration": 90,
    "image": "https://images.pexels.com/photos/19239100/pexels-photo-19239100.jpeg?auto=compress&cs=tinysrgb&w=900",
    "category": "Extensions",
    "features": [
      "Strengthens natural nail",
      "Natural look",
      "No tips used"
    ],
    "isPopular": false
  },
  {
    "name": "Nail Repair (per nail)",
    "description": "Repair for a cracked, split or broken nail, matched to your existing set.",
    "price": 60,
    "duration": 15,
    "image": "https://images.pexels.com/photos/7446914/pexels-photo-7446914.jpeg?auto=compress&cs=tinysrgb&w=900",
    "category": "Repair",
    "features": [
      "Per nail",
      "Colour matched",
      "Same-day appointment"
    ],
    "isPopular": false
  },
  {
    "name": "Full Set Removal & Reset",
    "description": "Gentle soak-off removal of extensions or gel, with a nourishing treatment.",
    "price": 150,
    "duration": 40,
    "image": "https://images.pexels.com/photos/29877719/pexels-photo-29877719.jpeg?auto=compress&cs=tinysrgb&w=900",
    "category": "Repair",
    "features": [
      "Gentle soak-off",
      "Cuticle oil treatment",
      "Nail buffing"
    ],
    "isPopular": false
  },
  {
    "name": "Spa Pedicure",
    "description": "Warm soak, scrub, massage and polish for tired feet.",
    "price": 280,
    "duration": 60,
    "image": "https://images.pexels.com/photos/17056221/pexels-photo-17056221.jpeg?auto=compress&cs=tinysrgb&w=900",
    "category": "Pedicure",
    "features": [
      "Foot soak",
      "Sugar scrub",
      "Relaxing massage"
    ],
    "isPopular": true
  },
  {
    "name": "Gel Pedicure",
    "description": "Full pedicure finished with a chip-resistant gel colour.",
    "price": 380,
    "duration": 75,
    "image": "https://images.pexels.com/photos/9789207/pexels-photo-9789207.jpeg?auto=compress&cs=tinysrgb&w=900",
    "category": "Pedicure",
    "features": [
      "Full pedicure",
      "Gel colour",
      "Callus removal"
    ],
    "isPopular": false
  }
];

const products = [
  {
    "name": "Selva Signature Gel Polish - Deep Burgundy",
    "description": "Rich burgundy gel polish with full opacity in two coats.",
    "price": 220,
    "image": "https://res.cloudinary.com/dhz0pkov6/image/upload/v1796933327/helana/gcwfnd2mkv3oqpg8bsga.jpg",
    "category": "Gel Polish",
    "brand": "Selva",
    "inStock": true,
    "stockQuantity": 27,
    "rating": 4.6,
    "reviews": 54,
    "tags": [
      "gel",
      "burgundy"
    ],
    "isNew": true,
    "isFeatured": false
  },
  {
    "name": "Selva Signature Gel Polish - Nude Sand",
    "description": "Our best-selling long-wear gel polish in a warm nude shade.",
    "price": 220,
    "discountPrice": 180,
    "image": "https://res.cloudinary.com/dhz0pkov6/image/upload/v1796933330/helana/mcgqtmbkepo83swdj9rr.jpg",
    "category": "Gel Polish",
    "brand": "Selva",
    "inStock": true,
    "stockQuantity": 42,
    "rating": 4.7,
    "reviews": 86,
    "tags": [
      "gel",
      "nude",
      "bestseller"
    ],
    "isNew": false,
    "isFeatured": true
  },
  {
    "name": "Glass Nail File Set",
    "description": "Set of three tempered glass files for gentle shaping at home.",
    "price": 140,
    "image": "https://res.cloudinary.com/dhz0pkov6/image/upload/v1796933333/helana/a79wn9jpppb5a4dsgexu.jpg",
    "category": "Tools",
    "brand": "Studio Basics",
    "inStock": true,
    "stockQuantity": 65,
    "rating": 4.4,
    "reviews": 39,
    "tags": [
      "tools",
      "file"
    ],
    "isNew": false,
    "isFeatured": false
  },
  {
    "name": "Cuticle Oil Pen - Jojoba & Vitamin E",
    "description": "Pocket cuticle oil that softens and nourishes dry cuticles.",
    "price": 95,
    "image": "https://res.cloudinary.com/dhz0pkov6/image/upload/v1796933336/helana/yi3an8gq1jn1ppgd7btm.jpg",
    "category": "Nail Care",
    "brand": "Selva Care",
    "inStock": true,
    "stockQuantity": 130,
    "rating": 4.8,
    "reviews": 212,
    "tags": [
      "cuticle",
      "care"
    ],
    "isNew": false,
    "isFeatured": true
  },
  {
    "name": "Acrylic Powder - Clear 60g",
    "description": "Professional clear acrylic powder for extensions and overlays.",
    "price": 480,
    "image": "https://res.cloudinary.com/dhz0pkov6/image/upload/v1796933339/helana/u1ufwgbqlhb9fajlx4uy.jpg",
    "category": "Acrylic",
    "brand": "Studio Pro",
    "inStock": true,
    "stockQuantity": 18,
    "rating": 4.5,
    "reviews": 23,
    "tags": [
      "acrylic",
      "pro"
    ],
    "isNew": false,
    "isFeatured": false
  },
  {
    "name": "Nail Strengthener Base Coat",
    "description": "Protein base coat that helps strengthen thin or peeling nails.",
    "price": 175,
    "image": "https://res.cloudinary.com/dhz0pkov6/image/upload/v1796933342/helana/tcotn4owhcllt6ewuzl8.jpg",
    "category": "Nail Care",
    "brand": "Selva Care",
    "inStock": false,
    "stockQuantity": 0,
    "rating": 4.5,
    "reviews": 64,
    "tags": [
      "base coat",
      "care"
    ],
    "isNew": false,
    "isFeatured": false
  },
  {
    "name": "Chrome Powder Kit - Silver Mirror",
    "description": "Mirror chrome powder with applicator for a metallic finish.",
    "price": 360,
    "discountPrice": 300,
    "image": "https://res.cloudinary.com/dhz0pkov6/image/upload/v1796933344/helana/eyitc39vchlkf8tjo9ak.jpg",
    "category": "Nail Art",
    "brand": "Studio Pro",
    "inStock": true,
    "stockQuantity": 12,
    "rating": 4.3,
    "reviews": 17,
    "tags": [
      "chrome",
      "metallic"
    ],
    "isNew": true,
    "isFeatured": false
  },
  {
    "name": "Nail Art Brush Set (5 pieces)",
    "description": "Fine liner, striper and detail brushes for freehand nail art.",
    "price": 310,
    "image": "https://res.cloudinary.com/dhz0pkov6/image/upload/v1796933347/helana/woxdu1crlafo8kqywcnv.jpg",
    "category": "Tools",
    "brand": "Studio Basics",
    "inStock": true,
    "stockQuantity": 24,
    "rating": 4.6,
    "reviews": 31,
    "tags": [
      "art",
      "brush"
    ],
    "isNew": false,
    "isFeatured": false
  }
];

(async () => {
  await mongoose.connect(uri);
  await Promise.all([Service.deleteMany({}), Product.deleteMany({})]);

  await Service.create(services);
  await Product.create(products);

  console.log(
    JSON.stringify({
      services: await Service.countDocuments(),
      products: await Product.countDocuments(),
    })
  );
  await mongoose.disconnect();
})().catch((e) => {
  console.error("SEED FAILED", e.message);
  process.exit(1);
});
