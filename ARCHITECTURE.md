# Qwipo Master Catalog — System Architecture

---

## 1. UX FLOWS

### 1.1 Authentication Flow
```
Guest
 ├── / (Login)
 │    ├── Enter email + password → POST /api/auth/login
 │    │    ├── SUCCESS → Redirect to /dashboard
 │    │    └── FAIL    → Show inline error
 │    └── "New user?" → /register
 │
 └── /register (2-step form)
      Step 1: First name, Last name, Company, Email
      Step 2: Password, Purpose, Agree to terms
           └── Submit → POST /api/auth/register
                └── Admin receives notification → Pending queue
```

### 1.2 Admin Approval Flow
```
Admin
 └── /admin/approvals
      ├── See pending user list
      ├── Click "Approve →"
      │    ├── Select company access (multi-select)
      │    ├── Assign permissions (read/view/edit/delete)
      │    └── Confirm → POST /api/admin/users/:id/approve
      └── Click "Reject"
           └── Confirm → POST /api/admin/users/:id/reject
```

### 1.3 SKU Lifecycle Flow
```
User
 └── /products/skus
      ├── [Browse existing SKUs with filters]
      │
      ├── "+ New SKU" → /products/skus/new
      │    ├── Fill 12 form sections
      │    ├── "Save Draft" → POST /api/skus (status: draft)
      │    └── "Publish" → POST /api/skus + PATCH /api/skus/:id/publish
      │                        └── Enters MASTER CATALOG
      │
      └── Click SKU → /products/skus/:id
           ├── View all sections
           ├── Edit (if permitted)
           ├── Save Draft → PATCH /api/skus/:id
           └── Publish → PATCH /api/skus/:id/publish
```

---

## 2. INFORMATION ARCHITECTURE

```
Qwipo Master Catalog
│
├── 🔐 Auth
│    ├── Login
│    └── Register (requires admin approval)
│
├── 📊 Dashboard
│    ├── Stats overview
│    ├── Recent SKUs
│    ├── Activity feed
│    ├── Companies overview
│    └── Catalog health
│
├── 📦 Products
│    ├── My SKU List          (filterable table)
│    ├── SKU Detail / Form    (12-section form)
│    ├── SKU Categories       (tree + table)
│    ├── Companies            (cards + CRUD)
│    ├── Brands               (table + CRUD)
│    ├── Variants             (table + CRUD)
│    └── Packaging Units      (card grid + CRUD)
│
└── ⚙️ Administration (Admin only)
     ├── User Approvals       (pending queue)
     └── User Management      (users + permissions)
```

---

## 3. DATABASE SCHEMA

### users
```sql
CREATE TABLE users (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email       VARCHAR(255) UNIQUE NOT NULL,
  password    VARCHAR(255) NOT NULL,  -- bcrypt hashed
  first_name  VARCHAR(100) NOT NULL,
  last_name   VARCHAR(100) NOT NULL,
  role        ENUM('admin','user') DEFAULT 'user',
  status      ENUM('pending','active','inactive','rejected') DEFAULT 'pending',
  purpose     TEXT,
  last_login  TIMESTAMP,
  created_at  TIMESTAMP DEFAULT NOW(),
  updated_at  TIMESTAMP DEFAULT NOW()
);
```

### companies
```sql
CREATE TABLE companies (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name       VARCHAR(255) NOT NULL,
  code       VARCHAR(20) UNIQUE NOT NULL,
  logo_url   TEXT,
  active     BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### user_company_access
```sql
CREATE TABLE user_company_access (
  user_id    UUID REFERENCES users(id) ON DELETE CASCADE,
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  granted_by UUID REFERENCES users(id),
  granted_at TIMESTAMP DEFAULT NOW(),
  PRIMARY KEY (user_id, company_id)
);
```

### user_permissions
```sql
CREATE TABLE user_permissions (
  user_id    UUID REFERENCES users(id) ON DELETE CASCADE,
  permission ENUM('read','view','edit','delete','admin'),
  granted_by UUID REFERENCES users(id),
  granted_at TIMESTAMP DEFAULT NOW(),
  PRIMARY KEY (user_id, permission)
);
```

### brands
```sql
CREATE TABLE brands (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  name       VARCHAR(255) NOT NULL,
  logo_url   TEXT,
  active     BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE (company_id, name)
);
```

### categories
```sql
CREATE TABLE categories (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        VARCHAR(255) NOT NULL,
  parent_id   UUID REFERENCES categories(id) ON DELETE SET NULL,
  level       INTEGER DEFAULT 0,
  created_at  TIMESTAMP DEFAULT NOW()
);
```

### skus
```sql
CREATE TABLE skus (
  id                  VARCHAR(20) PRIMARY KEY,  -- e.g. SKU001
  name                VARCHAR(500) NOT NULL,
  company_id          UUID REFERENCES companies(id),
  brand_id            UUID REFERENCES brands(id),
  category_id         UUID REFERENCES categories(id),
  sub_category_id     UUID REFERENCES categories(id),
  status              ENUM('draft','published','archived') DEFAULT 'draft',
  version             INTEGER DEFAULT 1,
  short_description   TEXT,
  long_description    TEXT,
  quantity            VARCHAR(50),
  package_type        VARCHAR(100),
  product_dimensions  VARCHAR(200),
  manufactured_date   DATE,
  expiry_date         DATE,
  mrp                 DECIMAL(10,2),
  selling_price       DECIMAL(10,2),
  offers              TEXT,
  fssai               VARCHAR(50),
  hsn_code            VARCHAR(20),
  ingredients         TEXT,
  nutrition_facts     TEXT,
  manufactured_by     VARCHAR(255),
  marketed_by         VARCHAR(255),
  returnable          BOOLEAN DEFAULT false,
  cancellable         BOOLEAN DEFAULT true,
  delivery_time       VARCHAR(100),
  uom                 VARCHAR(50),
  upc                 VARCHAR(50),
  weight              VARCHAR(50),
  created_by          UUID REFERENCES users(id),
  updated_by          UUID REFERENCES users(id),
  published_at        TIMESTAMP,
  created_at          TIMESTAMP DEFAULT NOW(),
  updated_at          TIMESTAMP DEFAULT NOW()
);
```

### sku_keywords
```sql
CREATE TABLE sku_keywords (
  sku_id  VARCHAR(20) REFERENCES skus(id) ON DELETE CASCADE,
  keyword VARCHAR(100),
  PRIMARY KEY (sku_id, keyword)
);
```

### sku_images
```sql
CREATE TABLE sku_images (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sku_id     VARCHAR(20) REFERENCES skus(id) ON DELETE CASCADE,
  url        TEXT NOT NULL,
  alt_text   VARCHAR(255),
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### sku_custom_fields
```sql
CREATE TABLE sku_custom_fields (
  id      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sku_id  VARCHAR(20) REFERENCES skus(id) ON DELETE CASCADE,
  key     VARCHAR(255) NOT NULL,
  value   TEXT,
  sort_order INTEGER DEFAULT 0
);
```

### sku_versions (audit trail)
```sql
CREATE TABLE sku_versions (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sku_id     VARCHAR(20) REFERENCES skus(id),
  version    INTEGER,
  snapshot   JSONB,  -- full SKU state at this version
  changed_by UUID REFERENCES users(id),
  changed_at TIMESTAMP DEFAULT NOW()
);
```

### variants
```sql
CREATE TABLE variants (
  id      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sku_id  VARCHAR(20) REFERENCES skus(id) ON DELETE CASCADE,
  name    VARCHAR(100) NOT NULL,
  type    VARCHAR(50),   -- weight, volume, pack, size, color
  active  BOOLEAN DEFAULT true
);
```

### packaging_units
```sql
CREATE TABLE packaging_units (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        VARCHAR(100) UNIQUE NOT NULL,
  description TEXT
);
```

---

## 4. API ENDPOINTS

### Authentication
```
POST   /api/auth/register          Register new user (status: pending)
POST   /api/auth/login             Login → returns JWT
POST   /api/auth/logout            Invalidate token
GET    /api/auth/me                Get current user profile
```

### Admin – Users
```
GET    /api/admin/users            List all users (paginated, filterable)
GET    /api/admin/users/pending    List pending approval requests
GET    /api/admin/users/:id        Get user details
PATCH  /api/admin/users/:id/approve  Approve with companies + permissions
PATCH  /api/admin/users/:id/reject   Reject request
PATCH  /api/admin/users/:id        Update user (permissions, status)
DELETE /api/admin/users/:id        Deactivate user
```

### Companies
```
GET    /api/companies              List companies (user sees only their access)
POST   /api/companies              Create company (admin only)
GET    /api/companies/:id          Get company details
PATCH  /api/companies/:id          Update company (admin only)
```

### Brands
```
GET    /api/brands                 List brands (query: ?companyId=)
POST   /api/brands                 Create brand (admin only)
GET    /api/brands/:id             Get brand
PATCH  /api/brands/:id             Update brand (admin only)
```

### Categories
```
GET    /api/categories             List all categories (tree structure)
POST   /api/categories             Create category (admin only)
PATCH  /api/categories/:id         Update category (admin only)
DELETE /api/categories/:id         Delete category (admin only)
```

### SKUs
```
GET    /api/skus                   List SKUs (filterable: status, company, brand, category)
POST   /api/skus                   Create new SKU (draft)
GET    /api/skus/:id               Get SKU detail
PATCH  /api/skus/:id               Update SKU
DELETE /api/skus/:id               Delete SKU (requires delete permission)
PATCH  /api/skus/:id/publish       Publish SKU to Master Catalog
PATCH  /api/skus/:id/unpublish     Revert to draft
GET    /api/skus/:id/versions      Get version history
GET    /api/skus/:id/versions/:v   Get specific version snapshot
```

### SKU Media
```
POST   /api/skus/:id/images        Upload product images (multipart)
DELETE /api/skus/:id/images/:imgId Remove image
PATCH  /api/skus/:id/images/reorder Reorder images
```

### Variants
```
GET    /api/variants               List variants (query: ?skuId=)
POST   /api/variants               Create variant
PATCH  /api/variants/:id           Update variant
DELETE /api/variants/:id           Delete variant
```

### Master Catalog (read-only aggregate)
```
GET    /api/catalog                Get all published SKUs (paginated)
GET    /api/catalog/:id            Get published SKU
GET    /api/catalog/export         Export as CSV/JSON
```

---

## 5. ROLE-BASED ACCESS CONTROL

```
Permission Matrix:
                    Admin  | User (edit) | User (view) | User (read)
───────────────────────────────────────────────────────────────────
View dashboard        ✓   |      ✓      |      ✓      |      ✓
View SKU list         ✓   |      ✓      |      ✓      |      ✓
View SKU detail       ✓   |      ✓      |      ✓      |      ✓
Create SKU            ✓   |      ✓      |      ✗      |      ✗
Edit SKU              ✓   |      ✓      |      ✗      |      ✗
Publish SKU           ✓   |      ✓      |      ✗      |      ✗
Delete SKU            ✓   |    (delete) |      ✗      |      ✗
View categories       ✓   |      ✓      |      ✓      |      ✓
Add/edit categories   ✓   |      ✗      |      ✗      |      ✗
View brands           ✓   |      ✓      |      ✓      |      ✓
Add/edit brands       ✓   |      ✗      |      ✗      |      ✗
User management       ✓   |      ✗      |      ✗      |      ✗
Approve users         ✓   |      ✗      |      ✗      |      ✗
```

### Data Scoping
- Users only see SKUs from companies they have access to
- Admins see all companies and all SKUs
- JWT claims include: userId, role, companyIds[], permissions[]

---

## 6. TECH STACK

### Frontend
| Layer | Tech | Reason |
|---|---|---|
| Framework | React 18 | Component model, large ecosystem |
| Routing | React Router v6 | Industry standard SPA routing |
| State | Context API + useState | Sufficient for this scale; swap to Zustand for growth |
| Styling | CSS Custom Properties | Zero-runtime, design tokens, no build overhead |
| Build | Vite | Fastest dev server, ESM native |
| Forms | Controlled components | Full validation control |
| HTTP | Axios / Fetch | REST API calls |

### Backend (Recommended)
| Layer | Tech | Reason |
|---|---|---|
| Runtime | Node.js + Express / Fastify | JS ecosystem consistency |
| Auth | JWT + Refresh Tokens | Stateless, scalable |
| ORM | Prisma | Type-safe, great migrations |
| Database | PostgreSQL | ACID, JSON columns, full text search |
| File Storage | AWS S3 / Cloudflare R2 | Scalable image hosting |
| Cache | Redis | Session cache, rate limiting |
| Search | Elasticsearch (optional) | Full text SKU search at scale |
| Queue | BullMQ + Redis | Async jobs (export, email) |

### Infrastructure
| Component | Tech |
|---|---|
| Hosting | AWS ECS / Fly.io / Railway |
| CDN | Cloudflare |
| CI/CD | GitHub Actions |
| Monitoring | Sentry + Datadog |
| Container | Docker + Docker Compose |

---

## 7. SCALABILITY CONSIDERATIONS

### Multi-tenant SaaS
- Row-level security in PostgreSQL per company
- Separate Redis namespaces per tenant
- Rate limiting per tenant
- Usage quotas (SKU count, API calls, storage)

### Performance
- Paginated SKU queries (limit/offset or cursor)
- DB indexes on: company_id, brand_id, category_id, status
- Full-text search index on name, keywords
- Redis cache for category/brand lookup tables
- CDN for product images

### Version Control
- Snapshot entire SKU on each edit to sku_versions
- JSONB storage for flexibility
- Diff endpoint to compare versions

### Export / Bulk Operations
- Background job queue for CSV/Excel export
- Webhook support for downstream systems
- REST API for ERP/WMS integration

### Future Modules
1. Master Catalog API (public read-only for downstream)
2. Bulk import via Excel/CSV upload
3. Approval workflow for SKU publish (4-eye principle)
4. Audit log viewer
5. Catalog analytics (views, edits, publish rate)
6. Multi-language/locale support
7. AI-assisted description generation
8. Barcode scanner integration (mobile)
9. Third-party sync (Shopify, Amazon, Flipkart)
10. Webhook events (SKU published, deleted, etc.)
