import mongoose from 'mongoose';
const uri = process.env.MONGODB_URI || process.env.MONGO_URI;

if (!uri) {
  throw new Error('Set MONGODB_URI (or MONGO_URI) before running this seed');
}

const Service = mongoose.model('Service', new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  duration: { type: Number, required: true },
  image: { type: String, required: true },
  category: { type: String, required: true },
  features: [String],
  isPopular: { type: Boolean, default: false },
}, { timestamps: true }));

const Product = mongoose.model('Product', new mongoose.Schema({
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
}, { timestamps: true }));

const img = (s) => `https://picsum.photos/seed/${s}/900/900`;

(async () => {
  await mongoose.connect(uri);
  await Promise.all([Service.deleteMany({}), Product.deleteMany({})]);

  await Service.create([
    { name: 'Classic Manicure', description: 'Shaping, cuticle care and a classic polish finish for natural nails.', price: 180, duration: 45, image: img('selva-mani'), category: 'Manicure', features: ['Nail shaping', 'Cuticle care', 'Classic polish'], isPopular: true },
    { name: 'Gel Manicure', description: 'Long-lasting gel colour with a high-shine finish that lasts up to three weeks.', price: 320, duration: 60, image: img('selva-gel'), category: 'Manicure', features: ['Gel colour', 'Up to 3 weeks wear', 'Free removal next visit'], isPopular: true },
    { name: 'Spa Pedicure', description: 'Warm soak, scrub, massage and polish for tired feet.', price: 280, duration: 60, image: img('selva-pedi'), category: 'Pedicure', features: ['Foot soak', 'Sugar scrub', 'Relaxing massage'], isPopular: true },
    { name: 'Gel Pedicure', description: 'Full pedicure finished with a chip-resistant gel colour.', price: 380, duration: 75, image: img('selva-gelpedi'), category: 'Pedicure', features: ['Full pedicure', 'Gel colour', 'Callus removal'] },
    { name: 'Acrylic Extensions', description: 'Sculpted acrylic extensions shaped to your preferred length and finish.', price: 650, duration: 120, image: img('selva-acrylic'), category: 'Extensions', features: ['Custom length', 'Sculpted shape', 'Two colour options'], isPopular: true },
    { name: 'Hard Gel Overlay', description: 'A strengthening hard gel layer over your natural nail for extra durability.', price: 520, duration: 90, image: img('selva-hardgel'), category: 'Extensions', features: ['Strengthens natural nail', 'Natural look', 'No tips used'] },
    { name: 'Hand-Painted Nail Art', description: 'Freehand designs painted by our nail artists, from minimal lines to full sets.', price: 240, duration: 45, image: img('selva-art'), category: 'Nail Art', features: ['Freehand design', 'Per set of 10', 'Gloss or matte top coat'], isPopular: true },
    { name: 'Chrome & Foil Finish', description: 'Mirror chrome or metallic foil finish applied over gel colour.', price: 300, duration: 50, image: img('selva-chrome'), category: 'Nail Art', features: ['Chrome powder', 'Foil accents', 'Sealed with top coat'] },
    { name: 'Nail Repair (per nail)', description: 'Repair for a cracked, split or broken nail, matched to your existing set.', price: 60, duration: 15, image: img('selva-repair'), category: 'Repair', features: ['Per nail', 'Colour matched', 'Same-day appointment'] },
    { name: 'Full Set Removal & Reset', description: 'Gentle soak-off removal of extensions or gel, with a nourishing treatment.', price: 150, duration: 40, image: img('selva-removal'), category: 'Repair', features: ['Gentle soak-off', 'Cuticle oil treatment', 'Nail buffing'] },
  ]);

  await Product.create([
    { name: 'Selva Signature Gel Polish - Nude Sand', description: 'Our best-selling long-wear gel polish in a warm nude shade.', price: 220, discountPrice: 180, image: img('selva-prod-nude'), category: 'Gel Polish', brand: 'Selva', inStock: true, stockQuantity: 42, rating: 4.7, reviews: 86, tags: ['gel', 'nude', 'bestseller'], isFeatured: true },
    { name: 'Selva Signature Gel Polish - Deep Burgundy', description: 'Rich burgundy gel polish with full opacity in two coats.', price: 220, image: img('selva-prod-burgundy'), category: 'Gel Polish', brand: 'Selva', inStock: true, stockQuantity: 27, rating: 4.6, reviews: 54, tags: ['gel', 'burgundy'], isNew: true },
    { name: 'Cuticle Oil Pen - Jojoba & Vitamin E', description: 'Pocket cuticle oil that softens and nourishes dry cuticles.', price: 95, image: img('selva-prod-oil'), category: 'Nail Care', brand: 'Selva Care', inStock: true, stockQuantity: 130, rating: 4.8, reviews: 212, tags: ['cuticle', 'care'], isFeatured: true },
    { name: 'Glass Nail File Set', description: 'Set of three tempered glass files for gentle shaping at home.', price: 140, image: img('selva-prod-file'), category: 'Tools', brand: 'Studio Basics', inStock: true, stockQuantity: 65, rating: 4.4, reviews: 39, tags: ['tools', 'file'] },
    { name: 'Acrylic Powder - Clear 60g', description: 'Professional clear acrylic powder for extensions and overlays.', price: 480, image: img('selva-prod-acrylic'), category: 'Acrylic', brand: 'Studio Pro', inStock: true, stockQuantity: 18, rating: 4.5, reviews: 23, tags: ['acrylic', 'pro'] },
    { name: 'Nail Art Brush Set (5 pieces)', description: 'Fine liner, striper and detail brushes for freehand nail art.', price: 310, image: img('selva-prod-brush'), category: 'Tools', brand: 'Studio Basics', inStock: true, stockQuantity: 24, rating: 4.6, reviews: 31, tags: ['art', 'brush'] },
    { name: 'Chrome Powder Kit - Silver Mirror', description: 'Mirror chrome powder with applicator for a metallic finish.', price: 360, discountPrice: 300, image: img('selva-prod-chrome'), category: 'Nail Art', brand: 'Studio Pro', inStock: true, stockQuantity: 12, rating: 4.3, reviews: 17, tags: ['chrome', 'metallic'], isNew: true },
    { name: 'Nail Strengthener Base Coat', description: 'Protein base coat that helps strengthen thin or peeling nails.', price: 175, image: img('selva-prod-base'), category: 'Nail Care', brand: 'Selva Care', inStock: false, stockQuantity: 0, rating: 4.5, reviews: 64, tags: ['base coat', 'care'] },
  ]);

  console.log(JSON.stringify({ services: await Service.countDocuments(), products: await Product.countDocuments() }));
  await mongoose.disconnect();
})().catch((e) => { console.error('SEED FAILED', e.message); process.exit(1); });
