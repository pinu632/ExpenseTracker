// iconMapping.js
export const getExpenseIcon = (title:string) => {
  const text = title.toLowerCase();
  
  
  // 🍔 Food & Drinks
  if (text.includes("dinner") || text.includes("lunch") || text.includes("meal") || text.includes("food") || text.includes("restaurant")) {
    return "https://img.icons8.com/?size=100&id=24555&format=png&color=000000";
  }
  if (text.includes("coffee") || text.includes("tea") || text.includes("drink") || text.includes("juice") || text.includes("beverage")) {
    return "https://img.icons8.com/?size=100&id=NuBDCGin3uJY&format=png&color=000000";
  }
  if (text.includes("grocery") || text.includes("groceries") ||text.includes("supermarket") || text.includes("market")) {
    return "https://img.icons8.com/?size=100&id=Ot2P5D5MPltM&format=png&color=000000";
  }

  // 👕 Shopping
  if (text.includes("shirt") || text.includes("clothes") || text.includes("apparel") || text.includes("shopping") || text.includes("fashion") || text.includes("mall") || text.includes("buy")) {
    return "https://img.icons8.com/?size=100&id=TTpVm8tPePng&format=png&color=000000";
  }
  if (text.includes("electronics") || text.includes("phone") || text.includes("laptop") || text.includes("gadget")) {
    return "https://img.icons8.com/?size=100&id=53444&format=png&color=000000";
  }
  if (text.includes("furniture") || text.includes("sofa") || text.includes("table") || text.includes("chair") || text.includes("home decor")) {
    return "home";
  }

  // 🚗 Transport & Vehicle
  if (text.includes("petrol") || text.includes("gas") || text.includes("fuel") || text.includes("car") || text.includes("vehicle") || text.includes("bike")) {
    
    return "https://img.icons8.com/?size=100&id=EupTeg5aRHVy&format=png&color=000000";
  }
  if (text.includes("uber") || text.includes("taxi") || text.includes("ride") || text.includes("cab")) {
    return "https://img.icons8.com/?size=100&id=undefined&format=png&color=000000";
  }
  if (text.includes("flight") || text.includes("air") || text.includes("plane") || text.includes("travel")) {
    return "https://img.icons8.com/?size=100&id=3683&format=png&color=000000"; // paper plane
  }
  if (text.includes("bus") || text.includes("train") || text.includes("metro")) {
    return "https://img.icons8.com/?size=100&id=2924&format=png&color=000000";
  }

  // 🏠 Home & Utilities
  if (text.includes("rent") || text.includes("house") || text.includes("apartment") || text.includes("mortgage")) {
    return "home";
  }
  if (text.includes("electricity") || text.includes("power") || text.includes("utility")) {
    return "zap"; // electricity
  }
  if (text.includes("water") || text.includes("plumbing")) {
    return "droplet";
  }
  if (text.includes("internet") || text.includes("wifi") || text.includes("broadband")) {
     
    return "https://img.icons8.com/?size=100&id=tdxestS0pkSh&format=png&color=000000";
  }
  if (text.includes("phone bill") || text.includes("mobile recharge")) {
    return "smartphone";
  }

  // ❤️ Health & Fitness
  if (text.includes("hospital") || text.includes("doctor") || text.includes("medicine") || text.includes("pharmacy")) {
    return "activity"; // health
  }
  if (text.includes("gym") || text.includes("fitness") || text.includes("workout")) {
    return "heart";
  }

  // 🎭 Entertainment & Subscriptions
  if (text.includes("movie") || text.includes("cinema") || text.includes("theatre")) {
    return "https://img.icons8.com/?size=100&id=undefined&format=png&color=000000";
  }
  if (text.includes("netflix") || text.includes("spotify") || text.includes("subscription") || text.includes("prime") || text.includes("disney")) {
    return "https://img.icons8.com/?size=100&id=25603&format=png&color=000000";
  }
  if (text.includes("game") || text.includes("xbox") || text.includes("ps") || text.includes("gaming")) {
    return "headphones";
  }

  // 🎁 Misc
  if (text.includes("gift") || text.includes("present") || text.includes("donation")) {
    return "gift";
  }
  if (text.includes("education") || text.includes("school") || text.includes("college") || text.includes("fees") || text.includes("books") || text.includes("course")) {
    return "book-open";
  }
  if (text.includes("insurance") || text.includes("policy")) {
    return "shield";
  }
  if (text.includes("tax") || text.includes("govt") || text.includes("government")) {
    return "file-text";
  }
  if (text.includes("salary") || text.includes("income") || text.includes("bonus")) {
    return "briefcase";
  }

  return "dollar-sign"; // fallback
};
