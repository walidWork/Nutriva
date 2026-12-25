# Nutriva 💊🌿

**Nutriva** is a full-stack web application for managing and showcasing nutritional supplements. It includes a public storefront where visitors can browse products and read testimonials, plus an admin dashboard to manage products, team members, social media links, testimonials, and contact messages.

---

## ✨ Features

- 🛍️ **Product Catalog** — Browse supplements with images, categories, details, and per-product feature highlights.
- 📝 **Product Management** — Create, update, and delete products with image uploads (main image, secondary image, and feature images).
- 🔐 **Admin Authentication** — Register and login for administrators (passwords hashed with `bcrypt`).
- 💬 **Contact Messages** — Visitors can send messages; admins can view them in the dashboard.
- ⭐ **Testimonials** — Manage customer testimonials.
- 👥 **Team Members** — Manage team/group members.
- 🔗 **Social Media Links** — Manage social media profiles displayed on the site.
- 🌐 **Localization** — English/Arabic language support (`web/en.json`).
- 📊 **Admin Dashboard** — Central place to manage all site content.

---

## 🛠️ Tech Stack

| Layer        | Technology |
|--------------|------------|
| **Backend**  | Node.js, Express.js |
| **Database** | MongoDB (Mongoose) |
| **File Uploads** | Multer |
| **Auth**     | bcrypt / bcryptjs |
| **Frontend** | HTML, CSS, JavaScript, Bootstrap |
| **Other**    | CORS, Axios, EJS, Nodemon |

---

## 📁 Project Structure

```
Nutriva/
├── app.js                     # Express server entry point
├── package.json
├── models/                    # Mongoose schemas
│   ├── adminSchema.js         # Admin user
│   ├── supplementShema.js     # Product (supplement)
│   ├── contact.js             # Contact message
│   ├── Testimonial.js         # Testimonial
│   ├── GroupMember.js         # Team member
│   └── SocialMedia.js         # Social media link
├── routes/                    # API routes
│   ├── admin.js               # /api/users
│   ├── supplementRoutes.js    # /api/products
│   ├── contact.js             # /api/contact
│   ├── Testimonial.js         # /api/testimonials
│   ├── groupMembers.js        # /team-members
│   └── socialMedia.js         # /social-media
├── web/                       # Frontend pages & assets
│   ├── main.html              # Public landing page
│   ├── login.html             # Admin login
│   ├── register.html          # Admin registration
│   ├── dashboard.html         # Admin dashboard
│   ├── addProduct.html        # Add product page
│   ├── addTestimonials.html   # Add testimonial page
│   ├── addSocialMedia.html    # Add social media page
│   ├── Group Members.html     # Team members page
│   ├── viewMessages.html      # Contact messages page
│   ├── css/ js/ font/         # Static assets
│   └── en.json                # Translation strings
├── uploads/                   # Uploaded images / files
├── images/                    # Static images
└── delete.js                  # Utility script
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or newer recommended)
- [MongoDB](https://www.mongodb.com/) (local or MongoDB Atlas)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/walidWork/Nutriva.git
   cd Nutriva
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure the database**
   Open `app.js` and update the MongoDB connection string if needed:
   ```js
   mongoose.connect('mongodb+srv://<user>:<password>@<cluster>.mongodb.net/');
   ```
   > ⚠️ **Security note:** Never commit real database credentials to the repository. Use environment variables (e.g. with `dotenv`) instead.

4. **Run the server**
   ```bash
   npm start
   ```
   The server runs at `http://localhost:3000` by default.

5. **Open the app**
   Open `web/main.html` (or serve the `web/` folder) in your browser.

---

## 🔌 API Endpoints

### Products — `/api/products`
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET`    | `/api/products` | Get all products |
| `POST`   | `/api/products` | Create a new product (multipart/form-data with images) |
| `PUT`    | `/api/products/products/:id` | Update product by MongoDB `_id` |
| `DELETE` | `/api/products/:name` | Delete a product by name |

### Users (Admin) — `/api/users`
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/users/register` | Register a new admin |
| `POST` | `/api/users/login` | Login as admin |

### Contact — `/api/contact`
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/contact` | Send a contact message |
| `GET`  | `/api/contact` | Get all contact messages |

### Testimonials — `/api/testimonials`
| Method | Description |
|--------|-------------|
| `GET` / `POST` / `DELETE` | Manage testimonials |

### Team Members — `/team-members`
| Method | Description |
|--------|-------------|
| `GET` / `POST` / `DELETE` | Manage team members |

### Social Media — `/social-media`
| Method | Description |
|--------|-------------|
| `GET` / `POST` / `DELETE` | Manage social media links |

---

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start the server with Nodemon |
| `npm run watch` | Watch all file types with Nodemon |
| `npm run build` | Run the `codebuild` script |
| `npm run codebuild` | Git add, commit, and push (automated build) |

---

## 🗄️ Database Models

- **Product** (`supplementShema.js`): `id` (unique number), `name`, `details`, `category`, `mainImage`, `secondaryImage`, `price`, `features[]` (title, text, image), timestamps.
- **Admin** (`adminSchema.js`): `email`, `password` (hashed).
- **Contact** (`contact.js`): `name`, `email`, `message`.
- **Testimonial** (`Testimonial.js`): customer feedback data.
- **GroupMember** (`GroupMember.js`): team member info.
- **SocialMedia** (`SocialMedia.js`): social platform link data.

---

## 🤝 Contributing

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/your-feature`).
3. Commit your changes (`git commit -m "Add your feature"`).
4. Push to the branch (`git push origin feature/your-feature`).
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the **ISC License**.

---

## 👤 Author

**Walid** — [github.com/walidWork](https://github.com/walidWork)

🔗 **Repository:** [https://github.com/walidWork/Nutriva](https://github.com/walidWork/Nutriva)
