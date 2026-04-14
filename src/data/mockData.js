export const COMPANIES = [
  { id: 'c1', name: 'Nestlé India', code: 'NESTLE', active: true },
  { id: 'c2', name: 'HUL (Hindustan Unilever)', code: 'HUL', active: true },
  { id: 'c3', name: 'ITC Limited', code: 'ITC', active: true },
  { id: 'c4', name: 'Dabur India', code: 'DABUR', active: true },
  { id: 'c5', name: 'Britannia Industries', code: 'BRIT', active: true },
];

export const BRANDS = [
  { id: 'b1', companyId: 'c1', name: 'Maggi', active: true },
  { id: 'b2', companyId: 'c1', name: 'KitKat', active: true },
  { id: 'b3', companyId: 'c1', name: 'Munch', active: true },
  { id: 'b4', companyId: 'c2', name: 'Surf Excel', active: true },
  { id: 'b5', companyId: 'c2', name: 'Dove', active: true },
  { id: 'b6', companyId: 'c2', name: 'Lux', active: true },
  { id: 'b7', companyId: 'c3', name: 'Aashirvaad', active: true },
  { id: 'b8', companyId: 'c3', name: 'Sunfeast', active: true },
  { id: 'b9', companyId: 'c4', name: 'Real', active: true },
  { id: 'b10', companyId: 'c5', name: 'Good Day', active: true },
];

export const CATEGORIES = [
  { id: 'cat1', name: 'Food & Beverages', parentId: null, level: 0 },
  { id: 'cat2', name: 'Instant Noodles', parentId: 'cat1', level: 1 },
  { id: 'cat3', name: 'Chocolates & Confectionery', parentId: 'cat1', level: 1 },
  { id: 'cat4', name: 'Biscuits & Cookies', parentId: 'cat1', level: 1 },
  { id: 'cat5', name: 'Fruit Juices', parentId: 'cat1', level: 1 },
  { id: 'cat6', name: 'Personal Care', parentId: null, level: 0 },
  { id: 'cat7', name: 'Soaps', parentId: 'cat6', level: 1 },
  { id: 'cat8', name: 'Shampoo', parentId: 'cat6', level: 1 },
  { id: 'cat9', name: 'Household', parentId: null, level: 0 },
  { id: 'cat10', name: 'Detergents', parentId: 'cat9', level: 1 },
];

export const USERS = [
  {
    id: 'u1', name: 'Arjun Sharma', email: 'arjun@qwipo.com',
    role: 'admin', status: 'active', avatar: 'AS',
    companies: ['c1','c2','c3','c4','c5'],
    permissions: ['read','view','edit','delete','admin'],
    createdAt: '2024-01-10', lastLogin: '2026-04-06',
  },
  {
    id: 'u2', name: 'Priya Menon', email: 'priya@nestle.com',
    role: 'user', status: 'active', avatar: 'PM',
    companies: ['c1'],
    permissions: ['read','view','edit'],
    createdAt: '2024-03-15', lastLogin: '2026-04-05',
  },
  {
    id: 'u3', name: 'Ravi Kumar', email: 'ravi@hul.com',
    role: 'user', status: 'active', avatar: 'RK',
    companies: ['c2'],
    permissions: ['read','view'],
    createdAt: '2024-05-20', lastLogin: '2026-04-03',
  },
  {
    id: 'u4', name: 'Neha Patel', email: 'neha@itc.com',
    role: 'user', status: 'active', avatar: 'NP',
    companies: ['c3'],
    permissions: ['read','view','edit','delete'],
    createdAt: '2024-07-01', lastLogin: '2026-04-04',
  },
  {
    id: 'u5', name: 'Kiran Bose', email: 'kiran@dabur.com',
    role: 'user', status: 'inactive', avatar: 'KB',
    companies: ['c4'],
    permissions: ['read'],
    createdAt: '2024-08-12', lastLogin: '2026-02-14',
  },
];

export const PENDING_USERS = [
  {
    id: 'pu1', name: 'Amit Verma', email: 'amit.verma@britannia.com',
    company: 'Britannia Industries', purpose: 'Product catalog management for biscuits division',
    requestedAt: '2026-04-06', status: 'pending',
  },
  {
    id: 'pu2', name: 'Sunita Rao', email: 'sunita@newfoods.in',
    company: 'New Foods India Pvt Ltd', purpose: 'Need access to manage SKUs for launch of new snack range',
    requestedAt: '2026-04-05', status: 'pending',
  },
  {
    id: 'pu3', name: 'Deepak Nair', email: 'deepak.nair@hul.com',
    company: 'HUL (Hindustan Unilever)', purpose: 'Regional catalog coordinator for South India',
    requestedAt: '2026-04-04', status: 'pending',
  },
];

export const SKUS = [
  {
    id: 'SKU001', name: 'Maggi 2-Minute Noodles Masala 70g',
    companyId: 'c1', brandId: 'b1', categoryId: 'cat2', subCategoryId: null,
    status: 'published', mrp: 14, sellingPrice: 12,
    shortDescription: 'Ready in 2 minutes. The classic masala flavour.',
    longDescription: 'Maggi 2-Minute Noodles is one of the most loved snacks in India. Made with quality wheat, it can be prepared in just 2 minutes.',
    quantity: '70g', packageType: 'Packet',
    manufacturerBy: 'Nestlé India Ltd', marketedBy: 'Nestlé India Ltd',
    fssai: '10013022000018', hsnCode: '1902',
    weight: '72g', uom: 'Pieces', upc: '8901058001803',
    returnable: false, cancellable: true, deliveryTime: '1-2 days',
    keywords: ['noodles', 'maggi', 'instant', 'masala'],
    ingredients: 'Wheat flour, Salt, Noodle seasoning (Iodised Salt, Sugar, Spices & Condiments, Acidity regulators)',
    nutritionFacts: 'Energy: 339kcal, Protein: 9g, Carbs: 63g, Fat: 5g',
    images: [],
    createdAt: '2025-11-01', updatedAt: '2026-03-20', publishedAt: '2025-12-01',
    createdBy: 'u2', version: 3,
  },
  {
    id: 'SKU002', name: 'KitKat 4 Finger Milk Chocolate 41.5g',
    companyId: 'c1', brandId: 'b2', categoryId: 'cat3', subCategoryId: null,
    status: 'published', mrp: 50, sellingPrice: 45,
    shortDescription: 'Have a break, have a KitKat!',
    longDescription: 'KitKat is a chocolate-covered wafer biscuit bar. Each bar contains four fingers that can be snapped apart.',
    quantity: '41.5g', packageType: 'Wrapper',
    manufacturerBy: 'Nestlé India Ltd', marketedBy: 'Nestlé India Ltd',
    fssai: '10013022000018', hsnCode: '1806',
    weight: '43g', uom: 'Pieces', upc: '8901058853047',
    returnable: false, cancellable: false, deliveryTime: '1-2 days',
    keywords: ['kitkat', 'chocolate', 'wafer', 'snack'],
    ingredients: 'Sugar, Cocoa Butter, Cocoa Mass, Vegetable Fat, Milk Solids, Wheat Flour, Emulsifiers',
    nutritionFacts: 'Energy: 516kcal, Protein: 7g, Carbs: 59g, Fat: 27g',
    images: [],
    createdAt: '2025-10-15', updatedAt: '2026-02-10', publishedAt: '2025-11-01',
    createdBy: 'u2', version: 2,
  },
  {
    id: 'SKU003', name: 'Surf Excel Easy Wash Detergent Powder 500g',
    companyId: 'c2', brandId: 'b4', categoryId: 'cat10', subCategoryId: null,
    status: 'published', mrp: 80, sellingPrice: 72,
    shortDescription: 'Daag acche hain! Removes tough stains.',
    longDescription: 'Surf Excel Easy Wash removes tough stains with less water. Its advanced formula targets stains at a molecular level.',
    quantity: '500g', packageType: 'Pouch',
    manufacturerBy: 'Hindustan Unilever Ltd', marketedBy: 'Hindustan Unilever Ltd',
    fssai: null, hsnCode: '3402',
    weight: '505g', uom: 'Pieces', upc: '8901030747501',
    returnable: false, cancellable: true, deliveryTime: '2-3 days',
    keywords: ['surf excel', 'detergent', 'washing powder', 'HUL'],
    ingredients: 'Anionic Surfactants, Builders, Enzymes, Optical Brighteners',
    nutritionFacts: null,
    images: [],
    createdAt: '2025-09-01', updatedAt: '2026-01-15', publishedAt: '2025-10-01',
    createdBy: 'u3', version: 5,
  },
  {
    id: 'SKU004', name: 'Dove Beauty Cream Bar 100g',
    companyId: 'c2', brandId: 'b5', categoryId: 'cat7', subCategoryId: null,
    status: 'draft', mrp: 65, sellingPrice: 55,
    shortDescription: '1/4 moisturising cream. Effectively cleanses your skin.',
    longDescription: 'Dove Beauty Cream Bar with 1/4 moisturising cream is different from ordinary soap. It contains moisturisers to help maintain soft and smooth skin.',
    quantity: '100g', packageType: 'Bar Wrap',
    manufacturerBy: 'Hindustan Unilever Ltd', marketedBy: 'Hindustan Unilever Ltd',
    fssai: null, hsnCode: '3401',
    weight: '102g', uom: 'Pieces', upc: '8901030027700',
    returnable: false, cancellable: true, deliveryTime: '2-3 days',
    keywords: ['dove', 'soap', 'beauty bar', 'moisturising'],
    ingredients: 'Sodium Lauroyl Isethionate, Stearic Acid, Sodium Tallowate, Lauric Acid',
    nutritionFacts: null,
    images: [],
    createdAt: '2026-03-10', updatedAt: '2026-04-01', publishedAt: null,
    createdBy: 'u3', version: 1,
  },
  {
    id: 'SKU005', name: 'Aashirvaad Multigrain Atta 5Kg',
    companyId: 'c3', brandId: 'b7', categoryId: 'cat1', subCategoryId: null,
    status: 'published', mrp: 280, sellingPrice: 260,
    shortDescription: 'Wholesome nutrition from 6 grains.',
    longDescription: 'Aashirvaad Multigrain Atta is enriched with 6 grains — Wheat, Soya, Oats, Maize, Channa and Psyllium Husk.',
    quantity: '5Kg', packageType: 'Bag',
    manufacturerBy: 'ITC Limited', marketedBy: 'ITC Limited',
    fssai: '10013022000145', hsnCode: '1101',
    weight: '5.05Kg', uom: 'Pieces', upc: '8901388043690',
    returnable: false, cancellable: true, deliveryTime: '1-2 days',
    keywords: ['atta', 'flour', 'multigrain', 'ITC', 'aashirvaad'],
    ingredients: 'Whole Wheat Flour, Soya Flour, Oats, Maize, Channa, Psyllium Husk',
    nutritionFacts: 'Energy: 347kcal, Protein: 12g, Carbs: 68g, Fat: 2g',
    images: [],
    createdAt: '2025-08-15', updatedAt: '2026-03-01', publishedAt: '2025-09-01',
    createdBy: 'u4', version: 4,
  },
  {
    id: 'SKU006', name: 'Good Day Butter Cookies 200g',
    companyId: 'c5', brandId: 'b10', categoryId: 'cat4', subCategoryId: null,
    status: 'draft', mrp: 35, sellingPrice: 30,
    shortDescription: 'Packed with buttery goodness.',
    longDescription: 'Good Day Butter Cookies – a pack filled with joy and the rich taste of butter.',
    quantity: '200g', packageType: 'Packet',
    manufacturerBy: 'Britannia Industries Ltd', marketedBy: 'Britannia Industries Ltd',
    fssai: '10013022000234', hsnCode: '1905',
    weight: '205g', uom: 'Pieces', upc: '8901063011077',
    returnable: false, cancellable: true, deliveryTime: '2-3 days',
    keywords: ['good day', 'cookies', 'biscuit', 'butter'],
    ingredients: 'Refined Wheat Flour, Sugar, Edible Vegetable Oil, Butter',
    nutritionFacts: 'Energy: 489kcal, Protein: 7g, Carbs: 66g, Fat: 21g',
    images: [],
    createdAt: '2026-04-01', updatedAt: '2026-04-05', publishedAt: null,
    createdBy: 'u1', version: 1,
  },
];

export const VARIANTS = [
  { id: 'v1', name: '70g', skuId: 'SKU001', type: 'weight' },
  { id: 'v2', name: '140g', skuId: 'SKU001', type: 'weight' },
  { id: 'v3', name: '560g (4 Pack)', skuId: 'SKU001', type: 'pack' },
  { id: 'v4', name: '41.5g', skuId: 'SKU002', type: 'weight' },
  { id: 'v5', name: '300g (6 Pack)', skuId: 'SKU002', type: 'pack' },
];

export const PACKAGING_UNITS = [
  { id: 'pk1', name: 'Packet', description: 'Standard sealed packet' },
  { id: 'pk2', name: 'Pouch', description: 'Stand-up or lay flat pouch' },
  { id: 'pk3', name: 'Wrapper', description: 'Foil or paper wrapper' },
  { id: 'pk4', name: 'Bar Wrap', description: 'Soap or bar type wrap' },
  { id: 'pk5', name: 'Bag', description: 'Large bag packaging' },
  { id: 'pk6', name: 'Bottle', description: 'Plastic or glass bottle' },
  { id: 'pk7', name: 'Box', description: 'Cardboard or paper box' },
  { id: 'pk8', name: 'Carton', description: 'Carton packaging' },
];

export const DASHBOARD_STATS = {
  totalSkus: 1248,
  publishedSkus: 982,
  draftSkus: 266,
  totalCompanies: 5,
  totalBrands: 24,
  totalCategories: 38,
  totalUsers: 18,
  pendingApprovals: 3,
};

export const RECENT_ACTIVITY = [
  { id: 1, user: 'Priya Menon', action: 'Published SKU', target: 'Maggi Masala 70g', time: '2 hours ago', type: 'publish' },
  { id: 2, user: 'Ravi Kumar', action: 'Created Draft', target: 'Dove Beauty Bar 100g', time: '4 hours ago', type: 'create' },
  { id: 3, user: 'Arjun Sharma', action: 'Approved User', target: 'Neha Patel', time: '1 day ago', type: 'user' },
  { id: 4, user: 'Neha Patel', action: 'Updated SKU', target: 'Aashirvaad Multigrain Atta 5Kg', time: '1 day ago', type: 'edit' },
  { id: 5, user: 'Ravi Kumar', action: 'Published SKU', target: 'Surf Excel Easy Wash 500g', time: '2 days ago', type: 'publish' },
];

// ── Enriched aliases used by UI components ───────────────────────────────
export const mockSKUs = SKUS.map(sku => ({
  ...sku,
  skuId:       sku.id,
  brand:       BRANDS.find(b => b.id === sku.brandId)?.name || '',
  company:     COMPANIES.find(c => c.id === sku.companyId)?.name || '',
  category:    CATEGORIES.find(c => c.id === sku.categoryId)?.name || '',
  subCategory: CATEGORIES.find(c => c.id === sku.subCategoryId)?.name || '',
  shortDesc:   sku.shortDescription || '',
  longDesc:    sku.longDescription  || '',
  mfgBy:       sku.manufacturerBy   || '',
}));

// All users: active/inactive (approved) + pending
export const mockUsers = [
  ...USERS.map(u => ({ ...u, status: u.status === 'inactive' ? 'approved' : 'approved', active: u.status !== 'inactive', requestedAt: u.createdAt, purpose: 'Platform user' })),
  ...PENDING_USERS,
];

export const mockActivity = RECENT_ACTIVITY;
