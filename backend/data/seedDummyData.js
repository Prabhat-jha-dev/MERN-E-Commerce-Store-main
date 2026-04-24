import bcrypt from "bcryptjs";
import Category from "../models/categoryModel.js";
import Product from "../models/productModel.js";
import User from "../models/userModel.js";
import Order from "../models/orderModel.js";

const ensureDummyData = async () => {
  const [userCount, categoryCount, productCount, orderCount] = await Promise.all([
    User.countDocuments(),
    Category.countDocuments(),
    Product.countDocuments(),
    Order.countDocuments(),
  ]);

  const passwordHash = await bcrypt.hash("demo123", 10);

  let adminUser = await User.findOne({ email: "admin@demo.com" });
  if (!adminUser) {
    adminUser = await User.create({
      username: "Admin User",
      email: "admin@demo.com",
      password: passwordHash,
      isAdmin: true,
    });
  } else {
    adminUser.username = "Admin User";
    adminUser.isAdmin = true;
    adminUser.password = passwordHash;
    await adminUser.save();
  }

  let shopperUser = await User.findOne({ email: "user@demo.com" });
  if (!shopperUser) {
    shopperUser = await User.create({
      username: "Customer User",
      email: "user@demo.com",
      password: passwordHash,
      isAdmin: false,
    });
  } else {
    shopperUser.username = "Customer User";
    shopperUser.isAdmin = false;
    shopperUser.password = passwordHash;
    await shopperUser.save();
  }

  const categoryNames = ["Electronics", "Fashion", "Home", "Sports"];
  const existingCategories = await Category.find({ name: { $in: categoryNames } });
  const existingCategoryNames = new Set(existingCategories.map((category) => category.name));
  const missingCategories = categoryNames
    .filter((name) => !existingCategoryNames.has(name))
    .map((name) => ({ name }));

  if (missingCategories.length > 0) {
    await Category.insertMany(missingCategories);
  }

  const categories = await Category.find({ name: { $in: categoryNames } });
  const categoryMap = Object.fromEntries(
    categories.map((category) => [category.name, category._id])
  );

  const productCatalog = [
    // Electronics - Headphones
    {
      name: "NovaSound Wireless Headphones",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80",
      brand: "NovaSound",
      quantity: 30,
      category: categoryMap.Electronics,
      description: "Comfortable over-ear headphones with deep bass and all-day battery life.",
      price: 79.99,
      countInStock: 30,
      rating: 4.5,
      numReviews: 2,
      reviews: [
        {
          name: "Customer User",
          rating: 5,
          comment: "Great sound quality for the price",
          user: shopperUser._id,
        },
      ],
    },
    // Sports - Running Shoes
    {
      name: "TrailBlaze Running Shoes",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80",
      brand: "TrailBlaze",
      quantity: 22,
      category: categoryMap.Sports,
      description: "Lightweight running shoes designed for daily training.",
      price: 99.0,
      countInStock: 22,
      rating: 4.3,
      numReviews: 1,
      reviews: [],
    },
    // Home - Desk Lamp
    {
      name: "Luma Desk Lamp",
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=500&q=80",
      brand: "Luma",
      quantity: 18,
      category: categoryMap.Home,
      description: "Modern LED desk lamp with adjustable brightness levels.",
      price: 39.5,
      countInStock: 18,
      rating: 4.7,
      numReviews: 3,
      reviews: [],
    },
    // Electronics - Smartwatch
    {
      name: "Orbit Smartwatch",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
      brand: "Orbit",
      quantity: 15,
      category: categoryMap.Electronics,
      description: "Fitness-first smartwatch with heart-rate tracking and notifications.",
      price: 149.99,
      countInStock: 15,
      rating: 4.1,
      numReviews: 1,
      reviews: [],
    },
    // Fashion - Jacket
    {
      name: "Urban Classic Jacket",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80",
      brand: "Urban Classic",
      quantity: 12,
      category: categoryMap.Fashion,
      description: "Everyday jacket with a clean fit and durable fabric.",
      price: 89.0,
      countInStock: 12,
      rating: 4.6,
      numReviews: 4,
      reviews: [],
    },
    // Fashion - Backpack
    {
      name: "Aero Travel Backpack",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80",
      brand: "Aero",
      quantity: 25,
      category: categoryMap.Fashion,
      description: "Water-resistant backpack with laptop sleeve and quick-access pockets.",
      price: 59.99,
      countInStock: 25,
      rating: 4.4,
      numReviews: 2,
      reviews: [],
    },
    // Electronics - Camera
    {
      name: "ProShot Digital Camera",
      image: "https://images.unsplash.com/photo-1552168324-d612d77725e3?q=80&w=736&auto=format&fit=crop",
      brand: "ProShot",
      quantity: 8,
      category: categoryMap.Electronics,
      description: "Professional-grade digital camera with 4K video recording.",
      price: 599.99,
      countInStock: 8,
      rating: 4.8,
      numReviews: 5,
      reviews: [],
    },
    // Electronics - Keyboard
    {
      name: "MechKey Gaming Keyboard",
      image: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=600&auto=format&fit=crop&q=60",
      brand: "MechKey",
      quantity: 20,
      category: categoryMap.Electronics,
      description: "Mechanical gaming keyboard with RGB backlighting.",
      price: 129.99,
      countInStock: 20,
      rating: 4.6,
      numReviews: 8,
      reviews: [],
    },
    // Home - Coffee Maker
    {
      name: "BrewMaster Coffee Machine",
      image: "https://images.unsplash.com/photo-1620807773206-49c1f2957417?q=80&w=1470&auto=format&fit=crop",
      brand: "BrewMaster",
      quantity: 14,
      category: categoryMap.Home,
      description: "Automatic coffee maker with programmable brewing schedules.",
      price: 89.99,
      countInStock: 14,
      rating: 4.7,
      numReviews: 12,
      reviews: [],
    },
    // Sports - Yoga Mat
    {
      name: "ZenFlow Yoga Mat",
      image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=500&q=80",
      brand: "ZenFlow",
      quantity: 35,
      category: categoryMap.Sports,
      description: "Non-slip yoga mat with extra thick cushioning.",
      price: 49.99,
      countInStock: 35,
      rating: 4.5,
      numReviews: 15,
      reviews: [],
    },
    // Fashion - Sunglasses
    {
      name: "TrendVision Sunglasses",
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=500&q=80",
      brand: "TrendVision",
      quantity: 28,
      category: categoryMap.Fashion,
      description: "UV-protected sunglasses with polarized lenses.",
      price: 79.99,
      countInStock: 28,
      rating: 4.4,
      numReviews: 6,
      reviews: [],
    },
    // Home - Plant Pot
    {
      name: "Garden Verde Plant Pot",
      image: "https://plus.unsplash.com/premium_photo-1674237276501-595398f90f87?w=600&auto=format&fit=crop&q=60",
      brand: "Garden Verde",
      quantity: 40,
      category: categoryMap.Home,
      description: "Ceramic plant pot with modern design.",
      price: 24.99,
      countInStock: 40,
      rating: 4.3,
      numReviews: 7,
      reviews: [],
    },
    // Electronics - Portable Speaker
    {
      name: "SoundWave Portable Speaker",
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=500&q=80",
      brand: "SoundWave",
      quantity: 19,
      category: categoryMap.Electronics,
      description: "Waterproof Bluetooth speaker with 12-hour battery life.",
      price: 69.99,
      countInStock: 19,
      rating: 4.6,
      numReviews: 9,
      reviews: [],
    },
    // Fashion - Watch
    {
      name: "ClassicTime Wristwatch",
      image: "https://images.unsplash.com/photo-1620625515032-6ed0c1790c75?q=80&w=764&auto=format&fit=crop",
      brand: "ClassicTime",
      quantity: 17,
      category: categoryMap.Fashion,
      description: "Elegant analog wristwatch with leather strap.",
      price: 119.99,
      countInStock: 17,
      rating: 4.7,
      numReviews: 11,
      reviews: [],
    },
    // Sports - Dumbbells
    {
      name: "PowerFit Adjustable Dumbbells",
      image: "https://images.unsplash.com/photo-1672344048213-76b6e77304bd?w=600&auto=format&fit=crop&q=60",
      brand: "PowerFit",
      quantity: 23,
      category: categoryMap.Sports,
      description: "Adjustable dumbbells set with ergonomic grip.",
      price: 159.99,
      countInStock: 23,
      rating: 4.8,
      numReviews: 18,
      reviews: [],
    },
    // Home - Bed Sheets
    {
      name: "ComfortLux Bed Sheet Set",
      image: "https://plus.unsplash.com/premium_photo-1670869816731-97a307d1c7ab?q=80&w=880&auto=format&fit=crop",
      brand: "ComfortLux",
      quantity: 45,
      category: categoryMap.Home,
      description: "100% cotton luxury bed sheets with deep pockets.",
      price: 79.99,
      countInStock: 45,
      rating: 4.9,
      numReviews: 22,
      reviews: [],
    },
    // Electronics - Mouse
    {
      name: "PrecisionClick Wireless Mouse",
      image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=500&q=80",
      brand: "PrecisionClick",
      quantity: 31,
      category: categoryMap.Electronics,
      description: "Ergonomic wireless mouse with precision tracking.",
      price: 39.99,
      countInStock: 31,
      rating: 4.5,
      numReviews: 10,
      reviews: [],
    },
    // Fashion - T-Shirt
    {
      name: "BasicWear Cotton T-Shirt",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80",
      brand: "BasicWear",
      quantity: 50,
      category: categoryMap.Fashion,
      description: "Premium quality cotton t-shirt in multiple colors.",
      price: 29.99,
      countInStock: 50,
      rating: 4.4,
      numReviews: 13,
      reviews: [],
    },
    // Home - Wall Clock
    {
      name: "TimeMoment Wall Clock",
      image: "https://images.unsplash.com/photo-1606674556490-c2bbb4ee05e5?w=600&auto=format&fit=crop&q=60",
      brand: "TimeMoment",
      quantity: 26,
      category: categoryMap.Home,
      description: "Modern wall clock with silent mechanism.",
      price: 44.99,
      countInStock: 26,
      rating: 4.6,
      numReviews: 8,
      reviews: [],
    },
    // Sports - Basketball
    {
      name: "ProBall Basketball",
      image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=600&auto=format&fit=crop&q=60",
      brand: "ProBall",
      quantity: 32,
      category: categoryMap.Sports,
      description: "Official size basketball with grip texture.",
      price: 34.99,
      countInStock: 32,
      rating: 4.5,
      numReviews: 6,
      reviews: [],
    },
    // Electronics - Phone Case
    {
      name: "ShieldGuard Phone Case",
      image: "https://images.unsplash.com/photo-1593055454503-531d165c2ed8?w=600&auto=format&fit=crop&q=60",
      brand: "ShieldGuard",
      quantity: 60,
      category: categoryMap.Electronics,
      description: "Durable phone case with shock absorption.",
      price: 19.99,
      countInStock: 60,
      rating: 4.3,
      numReviews: 4,
      reviews: [],
    },
    // Fashion - Jeans
    {
      name: "DenimPro Slim Fit Jeans",
      image: "https://images.unsplash.com/photo-1714143136367-7bb68f3f0669?q=80&w=880&auto=format&fit=crop",
      brand: "DenimPro",
      quantity: 37,
      category: categoryMap.Fashion,
      description: "Comfortable slim fit jeans with stretch fabric.",
      price: 69.99,
      countInStock: 37,
      rating: 4.7,
      numReviews: 14,
      reviews: [],
    },
    // Home - Table Lamp
    {
      name: "WarmGlow Table Lamp",
      image: "https://images.unsplash.com/photo-1580130281320-0ef0754f2bf7?w=600&auto=format&fit=crop&q=60",
      brand: "WarmGlow",
      quantity: 21,
      category: categoryMap.Home,
      description: "Dimmable LED table lamp with warm light.",
      price: 54.99,
      countInStock: 21,
      rating: 4.5,
      numReviews: 9,
      reviews: [],
    },
    // Fashion - Winter Beanie
    {
      name: "CozyKnit Winter Beanie",
      image: "https://images.unsplash.com/photo-1636378169530-151266360413?w=600&auto=format&fit=crop&q=60",
      brand: "CozyKnit",
      quantity: 50,
      category: categoryMap.Fashion,
      description: "Warm and stylish knitted beanie available in multiple colors.",
      price: 19.99,
      countInStock: 50,
      rating: 4.8,
      numReviews: 14,
      reviews: [],
    },
    // Electronics - Gaming Monitor
    {
      name: "Aura LED Gaming Monitor",
      image: "https://images.unsplash.com/photo-1696710257827-75e2e5954059?w=600&auto=format&fit=crop&q=60",
      brand: "Aura",
      quantity: 15,
      category: categoryMap.Electronics,
      description: "27-inch 144Hz gaming monitor with ultra-low latency.",
      price: 299.99,
      countInStock: 15,
      rating: 4.9,
      numReviews: 32,
      reviews: [],
    },
    // Home - Aroma Diffuser
    {
      name: "ZenAura Oil Diffuser",
      image: "https://images.unsplash.com/photo-1608571702346-bf078a741b19?w=600&auto=format&fit=crop&q=60",
      brand: "ZenAura",
      quantity: 40,
      category: categoryMap.Home,
      description: "Ultrasonic humidifier and essential oil diffuser with changing LED colors.",
      price: 29.99,
      countInStock: 40,
      rating: 4.6,
      numReviews: 21,
      reviews: [],
    },
    // Sports - Resistance Bands
    {
      name: "FlexCore Resistance Bands",
      image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600&auto=format&fit=crop&q=60",
      brand: "FlexCore",
      quantity: 60,
      category: categoryMap.Sports,
      description: "Set of 5 heavy-duty resistance bands for home workouts.",
      price: 24.99,
      countInStock: 60,
      rating: 4.7,
      numReviews: 45,
      reviews: [],
    },
  ];

  const existingProducts = await Product.find(
    { name: { $in: productCatalog.map((product) => product.name) } },
    "name"
  );
  const existingProductNames = new Set(
    existingProducts.map((product) => product.name)
  );
  const missingProducts = productCatalog.filter(
    (product) => !existingProductNames.has(product.name)
  );

  if (missingProducts.length > 0) {
    await Product.insertMany(missingProducts);
    console.log(`✓ Inserted ${missingProducts.length} new products`);
  }

  const allProducts = await Product.find({});
  console.log(`✓ Total products in DB: ${allProducts.length}`);

  const products = await Product.find({}).sort({ createdAt: -1 }).limit(5);

  const extraUsersData = [
    { username: "Alice Smith", email: "alice@demo.com", password: passwordHash, isAdmin: false },
    { username: "Bob Johnson", email: "bob@demo.com", password: passwordHash, isAdmin: false },
    { username: "Charlie Brown", email: "charlie@demo.com", password: passwordHash, isAdmin: false },
    { username: "Diana Prince", email: "diana@demo.com", password: passwordHash, isAdmin: false },
    { username: "Evan Wright", email: "evan@demo.com", password: passwordHash, isAdmin: false }
  ];

  let extraUsers = [];
  if (userCount <= 2) {
    for (const u of extraUsersData) {
      const exists = await User.findOne({ email: u.email });
      if (!exists) {
        extraUsers.push(await User.create(u));
      } else {
        extraUsers.push(exists);
      }
    }
  } else {
    extraUsers = await User.find({ email: { $in: extraUsersData.map(u => u.email) } });
  }

  // Create varied dummy orders for valid charts & list views
  if (orderCount === 0 && products.length >= 3 && extraUsers.length >= 3) {
    const orders = extraUsers.map((user, index) => {
      const productObj = products[index % products.length];
      const productObj2 = products[(index + 1) % products.length];
      const qty1 = (index % 3) + 1;
      const qty2 = (index % 2) + 1;
      
      const itemsPrice = (productObj.price * qty1) + (productObj2.price * qty2);
      const taxPrice = Number((itemsPrice * 0.1).toFixed(2));
      const totalPrice = Number((itemsPrice + taxPrice).toFixed(2));
      
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - (extraUsers.length - index)); // Spread over last 5 days

      return {
        user: user._id,
        orderItems: [
          { name: productObj.name, qty: qty1, image: productObj.image, price: productObj.price, product: productObj._id },
          { name: productObj2.name, qty: qty2, image: productObj2.image, price: productObj2.price, product: productObj2._id },
        ],
        shippingAddress: {
          address: `${100 + index} Market Street`,
          city: ["New York", "London", "Tokyo", "Paris", "Berlin"][index % 5],
          postalCode: `1000${index}`,
          country: "SampleLand",
        },
        paymentMethod: ["PayPal", "Stripe", "UPI"][index % 3],
        itemsPrice,
        taxPrice,
        shippingPrice: 0,
        totalPrice,
        isPaid: true,
        paidAt: pastDate,
        isDelivered: index % 2 === 0,
        deliveredAt: index % 2 === 0 ? pastDate : null,
      };
    });

    await Order.insertMany(orders);
    await Order.create({
      user: shopperUser._id,
      orderItems: [
        { name: products[0].name, qty: 1, image: products[0].image, price: products[0].price, product: products[0]._id },
      ],
      shippingAddress: { address: "101 Market Street", city: "Sample City", postalCode: "10001", country: "SampleLand" },
      paymentMethod: "PayPal",
      itemsPrice: products[0].price,
      taxPrice: 12.0,
      shippingPrice: 0,
      totalPrice: Number((products[0].price + 12.0).toFixed(2)),
      isPaid: true,
      paidAt: new Date(),
      isDelivered: true,
      deliveredAt: new Date(),
    });
  }

  console.log("Dummy data ensured");
  console.log("Admin: admin@demo.com / demo123");
  console.log("User: user@demo.com / demo123");
};

export default ensureDummyData;
