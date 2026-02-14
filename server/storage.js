import { randomUUID } from "crypto";

export class MemStorage {
  constructor() {
    this.users = new Map();
    this.farmersMap = new Map();
    this.produceMap = new Map();
    this.contactsMap = new Map();
    this.seed();
  }

  seed() {
    const adminUser = {
      id: randomUUID(),
      username: "admin",
      password: "admin123",
      role: "admin",
    };
    this.users.set(adminUser.id, adminUser);

    const demoUser = {
      id: randomUUID(),
      username: "demo",
      password: "demo123",
      role: "customer",
    };
    this.users.set(demoUser.id, demoUser);

    const farmerData = [
      {
        name: "Masuna Thrinethra",
        location: "Emerald Valley, Madanpally, Telangana",
        specialty: "Organic Vegetables",
        description:
          "Third-generation farmer specializing in nutrient-rich vegetables grown using traditional organic methods passed down through generations.",
        image: "/images/farmer-1.png",
        rating: 5,
        isActive: true,
      },
      {
        name: "Magani Yashwanth Kumar",
        location: "Sunrise Farm, Chitoor, Andhra Pradesh",
        specialty: "Tomatoes & Peppers",
        description:
          "Award-winning tomato grower known for heirloom varieties and sustainably grown peppers with incredible flavor profiles.",
        image: "/images/farmer-2.png",
        rating: 5,
        isActive: true,
      },
      {
        name: "Rodda Sai Charan",
        location: "Green Pastures, Jaipur, Rajasthan",
        specialty: "Root Vegetables",
        description:
          "Experienced rancher and farmer focusing on hearty root vegetables and free-range livestock, committed to sustainable land management.",
        image: "/images/farmer-3.png",
        rating: 4,
        isActive: true,
      },
      {
        name: "Mohammed Shabir Alam",
        location: "Jade Fields, Dispur, Assam",
        specialty: "Leafy Greens & Herbs",
        description:
          "Expert in hydroponic and traditional farming of delicate leafy greens and medicinal herbs using eco-friendly techniques.",
        image: "/images/farmer-4.png",
        rating: 5,
        isActive: true,
      },
      {
        name: "Rehan Khan",
        location: "Golden Grove, Guntoor, Andhra Pradesh",
        specialty: "Citrus & Stone Fruits",
        description:
          "Family orchard owner cultivating premium citrus fruits and stone fruits using integrated pest management and organic practices.",
        image: "/images/farmer-5.png",
        rating: 4,
        isActive: true,
      },
    ];

    const farmerIds = [];
    for (const f of farmerData) {
      const id = randomUUID();
      farmerIds.push(id);
      this.farmersMap.set(id, { ...f, id });
    }

    const produceData = [
      {
        name: "Organic Tomatoes",
        category: "Vegetables",
        price: "3.99",
        unit: "lb",
        farmerId: farmerIds[1],
        farmerName: "Maria Santos",
        image: "/images/produce-tomatoes.png",
        description:
          "Vine-ripened heirloom tomatoes bursting with flavor. Grown without synthetic pesticides or fertilizers.",
        inStock: true,
      },
      {
        name: "Fresh Lettuce",
        category: "Leafy Greens",
        price: "2.49",
        unit: "head",
        farmerId: farmerIds[3],
        farmerName: "Mei Lin Chen",
        image: "/images/produce-lettuce.png",
        description:
          "Crispy, hydroponic butter lettuce harvested fresh every morning. Perfect for salads and sandwiches.",
        inStock: true,
      },
      {
        name: "Valencia Oranges",
        category: "Fruits",
        price: "4.99",
        unit: "bag",
        farmerId: farmerIds[4],
        farmerName: "Carlos Rivera",
        image: "/images/produce-oranges.png",
        description:
          "Sweet, juicy Valencia oranges from our family orchard. Rich in vitamin C and perfect for fresh juice.",
        inStock: true,
      },
      {
        name: "Organic Carrots",
        category: "Vegetables",
        price: "2.99",
        unit: "bunch",
        farmerId: farmerIds[2],
        farmerName: "Robert Mitchell",
        image: "/images/produce-carrots.png",
        description:
          "Crunchy, sweet organic carrots pulled straight from rich Montana soil. Great raw or roasted.",
        inStock: true,
      },
      {
        name: "Fresh Strawberries",
        category: "Fruits",
        price: "5.99",
        unit: "pint",
        farmerId: farmerIds[1],
        farmerName: "Maria Santos",
        image: "/images/produce-strawberries.png",
        description:
          "Hand-picked strawberries at peak ripeness. Incredibly sweet with no added chemicals.",
        inStock: true,
      },
      {
        name: "Sweet Corn",
        category: "Vegetables",
        price: "1.99",
        unit: "ear",
        farmerId: farmerIds[0],
        farmerName: "James Okafor",
        image: "/images/produce-corn.png",
        description:
          "Fresh sweet corn harvested at dawn for maximum sweetness. Non-GMO and organically grown.",
        inStock: true,
      },
      {
        name: "Yukon Gold Potatoes",
        category: "Root Vegetables",
        price: "3.49",
        unit: "5lb bag",
        farmerId: farmerIds[2],
        farmerName: "Robert Mitchell",
        image: "/images/produce-potatoes.png",
        description:
          "Creamy, golden-fleshed potatoes perfect for mashing, roasting, or baking. Naturally grown.",
        inStock: true,
      },
      {
        name: "Green Apples",
        category: "Fruits",
        price: "4.49",
        unit: "bag",
        farmerId: farmerIds[4],
        farmerName: "Carlos Rivera",
        image: "/images/produce-apples.png",
        description:
          "Crisp, tart Granny Smith apples from our sustainable orchard. Perfect for pies or snacking.",
        inStock: false,
      },
    ];

    for (const p of produceData) {
      const id = randomUUID();
      this.produceMap.set(id, { ...p, id });
    }
  }

  async getUser(id) {
    return this.users.get(id);
  }

  async getUserByUsername(username) {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }

  async createUser(insertUser) {
    const id = randomUUID();
    const user = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getFarmers() {
    return Array.from(this.farmersMap.values());
  }

  async getFarmer(id) {
    return this.farmersMap.get(id);
  }

  async createFarmer(farmer) {
    const id = randomUUID();
    const newFarmer = { ...farmer, id };
    this.farmersMap.set(id, newFarmer);
    return newFarmer;
  }

  async updateFarmer(id, updates) {
    const existing = this.farmersMap.get(id);
    if (!existing) return undefined;

    const updated = {
      ...existing,
      ...Object.fromEntries(
        Object.entries(updates).filter(([, v]) => v !== undefined)
      ),
    };

    this.farmersMap.set(id, updated);
    return updated;
  }

  async deleteFarmer(id) {
    return this.farmersMap.delete(id);
  }

  async getProduce() {
    return Array.from(this.produceMap.values());
  }

  async getProduceItem(id) {
    return this.produceMap.get(id);
  }

  async createProduce(produce) {
    const id = randomUUID();
    const newProduce = { ...produce, id };
    this.produceMap.set(id, newProduce);
    return newProduce;
  }

  async updateProduce(id, updates) {
    const existing = this.produceMap.get(id);
    if (!existing) return undefined;

    const updated = {
      ...existing,
      ...Object.fromEntries(
        Object.entries(updates).filter(([, v]) => v !== undefined)
      ),
    };

    this.produceMap.set(id, updated);
    return updated;
  }

  async deleteProduce(id) {
    return this.produceMap.delete(id);
  }

  async getContacts() {
    return Array.from(this.contactsMap.values());
  }

  async createContact(contact) {
    const id = randomUUID();
    const newContact = { ...contact, id };
    this.contactsMap.set(id, newContact);
    return newContact;
  }

  async deleteContact(id) {
    return this.contactsMap.delete(id);
  }
}


export const storage = new MemStorage();
