export const SEASONS = [
  {
    id: "light-spring",
    family: "Spring",
    name: "Light Spring",
    name_id: "Musim Semi Cerah Lembut",
    tagline: "Cerah, hangat-netral, ringan dan bercahaya seperti sinar matahari pagi.",
    description:
      "Karakter warna Light Spring memancarkan kesegaran alami dengan kontras rendah hingga sedang. Kulitmu paling bersinar dalam warna pastel hangat yang jernih seperti peach, apricot, mint lembut, dan ivory tanpa terlihat pucat.",
    undertone: "Neutral-Warm",
    value_level: "Light",
    chroma_level: "Bright",
    contrast_level: "Low",
    target_l: 76,
    target_a: 11,
    target_b: 18,
    jewelry_metal: "Light Gold, Rose Gold Lembut & Champagne",
    best_colors: [
      { name: "Warm Peach", hex: "#F7B79D", role: "Blush & Top" },
      { name: "Butter Cream", hex: "#F6E3A1", role: "Highlight" },
      { name: "Soft Coral", hex: "#F28B82", role: "Lip & Accent" },
      { name: "Fresh Mint", hex: "#98DEC5", role: "Outer & Dress" },
      { name: "Sky Aqua", hex: "#8FD3E8", role: "Casual Top" },
      { name: "Apricot Glow", hex: "#F5A97F", role: "Signature" },
      { name: "Lilac Blossom", hex: "#D6B7E6", role: "Soft Accent" },
      { name: "Warm Flamingo", hex: "#F497B6", role: "Statement" }
    ],
    neutrals: [
      { name: "Warm Ivory", hex: "#FAF3E8" },
      { name: "Oatmeal Beige", hex: "#DFCBB5" },
      { name: "Soft Camel", hex: "#C8A47E" },
      { name: "Light Warm Taupe", hex: "#A89787" }
    ],
    avoid_colors: [
      { name: "Jet Black", hex: "#141414", reason: "Terlalu berat dan menciptakan bayangan keras di bawah mata." },
      { name: "Dark Burgundy", hex: "#4D1724", reason: "Kontras terlalu gelap sehingga menutupi kecerahan wajah." },
      { name: "Icy Neon Magenta", hex: "#E6007A", reason: "Terlalu dingin dan mendominasi rona kulit lembut." },
      { name: "Charcoal Ash", hex: "#3D4044", reason: "Membuat warna kulit tampak kusam dan keabu-abuan." }
    ],
    hair_colors: [
      { name: "Honey Milk Tea", hex: "#B58D63" },
      { name: "Warm Caramel Brown", hex: "#8F6240" },
      { name: "Soft Golden Chestnut", hex: "#6F4E37" }
    ],
    celebrity_vibe: "Yoona, Bae Suzy, Taylor Swift"
  },
  {
    id: "warm-spring",
    family: "Spring",
    name: "Warm Spring",
    name_id: "Musim Semi Hangat Keemasan",
    tagline: "Hangat, segar, keemasan, dan penuh energi cerah alami.",
    description:
      "Undertone keemasanmu adalah bintang utama. Warna-warna hangat yang bersih dan hidup seperti coral, tangerine lembut, golden yellow, dan warm turquoise langsung membuat wajahmu tampak glowing tanpa perlu makeup tebal.",
    undertone: "Warm",
    value_level: "Medium",
    chroma_level: "Bright",
    contrast_level: "Medium",
    target_l: 70,
    target_a: 13,
    target_b: 22,
    jewelry_metal: "Yellow Gold 18K & Warm Brass",
    best_colors: [
      { name: "Juicy Coral", hex: "#F27457", role: "Signature" },
      { name: "Golden Mango", hex: "#F2B84B", role: "Accent" },
      { name: "Warm Turquoise", hex: "#43B7B8", role: "Statement" },
      { name: "Tangerine Sorbet", hex: "#F28F4B", role: "Blush & Top" },
      { name: "Spring Leaf", hex: "#82B74B", role: "Outerwear" },
      { name: "Salmon Rose", hex: "#EE8C80", role: "Lip Shade" },
      { name: "Sunflower Cream", hex: "#F5D26B", role: "Dress" },
      { name: "Warm Terracotta Light", hex: "#D97252", role: "Eye & Knit" }
    ],
    neutrals: [
      { name: "Creamy Vanilla", hex: "#F8EEDB" },
      { name: "Golden Sand", hex: "#D8B98E" },
      { name: "Warm Caramel", hex: "#B27A4C" },
      { name: "Milk Chocolate", hex: "#6E4B35" }
    ],
    avoid_colors: [
      { name: "Pure Stark White", hex: "#FFFFFF", reason: "Terlalu dingin; pilih ivory atau cream hangat." },
      { name: "Icy Lavender", hex: "#C8C6E8", reason: "Rona biru dingin membuat kulit keemasan terlihat lelah." },
      { name: "Cool Slate Grey", hex: "#6B7480", reason: "Menarik keluar warna kuning pucat pada kulit." },
      { name: "Blue-Based Fuchsia", hex: "#C21875", reason: "Berbenturan dengan kehangatan alami kulit." }
    ],
    hair_colors: [
      { name: "Golden Copper Brown", hex: "#8C5230" },
      { name: "Warm Amber Brunette", hex: "#6B4226" },
      { name: "Honey Bronze", hex: "#A37243" }
    ],
    celebrity_vibe: "Jessica Alba, Song Hye-kyo, Maudy Ayunda"
  },
  {
    id: "bright-spring",
    family: "Spring",
    name: "Bright Spring",
    name_id: "Musim Semi Jernih Bercahaya",
    tagline: "Jernih, vibran, berkontras tinggi dengan sentuhan hangat modern.",
    description:
      "Bright Spring memiliki kejernihan warna yang luar biasa dan kontras fitur wajah yang tajam (seperti rambut gelap dengan mata berbinar). Warna-warna bersih, jenuh, dan berenergi tinggi seperti bright coral, emerald terang, dan warm red membuatmu tampil memukau.",
    undertone: "Neutral-Warm",
    value_level: "Medium",
    chroma_level: "Bright",
    contrast_level: "High",
    target_l: 71,
    target_a: 12,
    target_b: 19,
    jewelry_metal: "Polished Gold, Bright Silver-Gold Mix",
    best_colors: [
      { name: "Electric Coral", hex: "#FF5E5B", role: "Signature" },
      { name: "Poppy Red", hex: "#E63946", role: "Lip Statement" },
      { name: "Bright Turquoise", hex: "#00B4D8", role: "Accent" },
      { name: "Emerald Spring", hex: "#16A36E", role: "Dress" },
      { name: "Vibrant Lemon", hex: "#F7D02C", role: "Pop Color" },
      { name: "Warm Hot Pink", hex: "#F24C8B", role: "Blush Glow" },
      { name: "Cobalt Warm", hex: "#2A6FDB", role: "Outer" },
      { name: "Apricot Punch", hex: "#FF8C5A", role: "Daily Top" }
    ],
    neutrals: [
      { name: "Crisp Ivory", hex: "#FBF8F1" },
      { name: "Warm Taupe Clear", hex: "#B6A391" },
      { name: "Clear Navy", hex: "#1E3050" },
      { name: "Espresso Ink", hex: "#2C221E" }
    ],
    avoid_colors: [
      { name: "Dusty Muddy Beige", hex: "#A89E8E", reason: "Terlalu redup dan meredam aura jernihmu." },
      { name: "Muted Olive Grey", hex: "#6B6E5B", reason: "Membuat complexion tampak kusam." },
      { name: "Washed Out Mauve", hex: "#A38A96", reason: "Kurang kejernihan untuk mengimbangi kontras wajah." },
      { name: "Rusty Brown Dull", hex: "#7A4F3A", reason: "Terlalu earthy dan kurang segar." }
    ],
    hair_colors: [
      { name: "Glossy Espresso Brown", hex: "#2F201A" },
      { name: "Rich Chestnut Shine", hex: "#5A3625" },
      { name: "Clear Dark Chocolate", hex: "#3D261D" }
    ],
    celebrity_vibe: "Lisa BLACKPINK, Emma Stone, Pevita Pearce"
  },
  {
    id: "light-summer",
    family: "Summer",
    name: "Light Summer",
    name_id: "Musim Panas Pastel Sejuk",
    tagline: "Sejuk, lembut, airy, dan elegan bagai embun pagi musim panas.",
    description:
      "Light Summer memiliki harmoni lembut dengan rona sejuk (cool-neutral) dan kecerahan tinggi. Pastel berdasar biru seperti powder blue, rose petal, soft lavender, dan pearl grey menciptakan efek kulit bersih dan bercahaya instan.",
    undertone: "Neutral-Cool",
    value_level: "Light",
    chroma_level: "Soft",
    contrast_level: "Low",
    target_l: 77,
    target_a: 11,
    target_b: 11,
    jewelry_metal: "White Gold, Silver Halus & Pearl",
    best_colors: [
      { name: "Powder Blue", hex: "#A6C8E8", role: "Signature" },
      { name: "Rose Petal", hex: "#E8A6BD", role: "Blush & Lip" },
      { name: "Soft Lavender", hex: "#C4B4DF", role: "Dress" },
      { name: "Cool Mint", hex: "#A3D6CB", role: "Casual Top" },
      { name: "Blush Pink", hex: "#F0C2D1", role: "Daily Knit" },
      { name: "Periwinkle Mist", hex: "#9AB0DF", role: "Outerwear" },
      { name: "Soft Watermelon", hex: "#DF7A96", role: "Accent Lip" },
      { name: "Lemon Sorbet Cool", hex: "#F2ECB6", role: "Soft Pop" }
    ],
    neutrals: [
      { name: "Soft Milk White", hex: "#F7F8FA" },
      { name: "Dove Pearl Grey", hex: "#D5D9E0" },
      { name: "Cool Cocoa Light", hex: "#9E8D90" },
      { name: "Soft Slate Navy", hex: "#4D5F7D" }
    ],
    avoid_colors: [
      { name: "Bright Orange", hex: "#F97316", reason: "Rona oranye hangat langsung kontras tajam dengan undertone sejuk." },
      { name: "Mustard Yellow", hex: "#C9961A", reason: "Membuat kulit sejuk terlihat kekuningan tidak merata." },
      { name: "Heavy Black", hex: "#111111", reason: "Terlalu kontras untuk kelembutan Light Summer." },
      { name: "Warm Rust", hex: "#A34525", reason: "Terlalu pekat dan hangat." }
    ],
    hair_colors: [
      { name: "Ash Milk Brown", hex: "#7A716E" },
      { name: "Soft Cool Espresso", hex: "#4D4548" },
      { name: "Mushroom Ash Brown", hex: "#6B6362" }
    ],
    celebrity_vibe: "Taeyeon, Jang Wonyoung, Elle Fanning"
  },
  {
    id: "cool-summer",
    family: "Summer",
    name: "Cool Summer",
    name_id: "Musim Panas Sejuk Elegan",
    tagline: "Sejuk, tenang, sophisticated dengan palet berry, mauve, dan slate blue.",
    description:
      "Undertone sejuk berbasis biru-pink membuat Cool Summer tampil luar biasa anggun dalam warna berry, cool rose, dusty blue, dan plum lembut. Hindari warna hangat keemasan dan pilih aksen perak yang dingin dan refined.",
    undertone: "Cool",
    value_level: "Medium",
    chroma_level: "Medium",
    contrast_level: "Medium",
    target_l: 69,
    target_a: 12,
    target_b: 9,
    jewelry_metal: "Sterling Silver, Platinum & White Gold",
    best_colors: [
      { name: "Cool Roseberry", hex: "#C95D82", role: "Signature" },
      { name: "Slate Blue", hex: "#5C80A8", role: "Outerwear" },
      { name: "Orchid Mauve", hex: "#B07AA8", role: "Blush & Dress" },
      { name: "Raspberry Mist", hex: "#B9446C", role: "Lip Statement" },
      { name: "Ocean Teal Cool", hex: "#3A8D99", role: "Top" },
      { name: "Wisteria Purple", hex: "#8B78B8", role: "Accent" },
      { name: "Cool Peony", hex: "#DE8CAA", role: "Daily Blush" },
      { name: "Denim Indigo", hex: "#455E8A", role: "Bottom" }
    ],
    neutrals: [
      { name: "Cool Off-White", hex: "#F3F5F8" },
      { name: "Silver Mist", hex: "#C4CAD3" },
      { name: "Rose Taupe", hex: "#8E7E85" },
      { name: "Cool Charcoal Navy", hex: "#2F3A4D" }
    ],
    avoid_colors: [
      { name: "Warm Camel", hex: "#C28B4E", reason: "Kehangatan kuning-cokelat meredupkan rona sejuk kulit." },
      { name: "Tangerine", hex: "#F06A28", reason: "Berlawanan dengan cool undertone." },
      { name: "Warm Olive", hex: "#767D38", reason: "Menonjolkan kemerahan tidak merata." },
      { name: "Gold Metallic", hex: "#D4AF37", reason: "Kurang menyatu dibandingkan perak/platinum." }
    ],
    hair_colors: [
      { name: "Cool Ash Black", hex: "#26282E" },
      { name: "Ash Dark Brown", hex: "#464247" },
      { name: "Blue-Black Soft", hex: "#1F2633" }
    ],
    celebrity_vibe: "Irene Red Velvet, Son Ye-jin, Raisa"
  },
  {
    id: "soft-summer",
    family: "Summer",
    name: "Soft Summer",
    name_id: "Musim Panas Muted Lembut",
    tagline: "Halus, romantis, smoky, dengan harmoni warna dusty yang mewah.",
    description:
      "Soft Summer berada di perbatasan elegan antara sejuk dan lembut (muted). Warna yang memiliki sentuhan abu-abu halus seperti dusty rose, sage blue, mauve taupe, dan muted plum memberi kesan effortlessly chic dan editorial.",
    undertone: "Neutral-Cool",
    value_level: "Medium",
    chroma_level: "Soft",
    contrast_level: "Low",
    target_l: 67,
    target_a: 10,
    target_b: 12,
    jewelry_metal: "Brushed Silver, Pewter & Soft Rose Gold",
    best_colors: [
      { name: "Dusty Rose", hex: "#C48A95", role: "Signature" },
      { name: "Sage Mist", hex: "#8FA89B", role: "Outerwear" },
      { name: "Smoky Mauve", hex: "#9E7E8F", role: "Lip & Blush" },
      { name: "Slate Chambray", hex: "#768DA3", role: "Daily Top" },
      { name: "Muted Berry", hex: "#9D5E74", role: "Accent" },
      { name: "Heather Lavender", hex: "#A396B5", role: "Dress" },
      { name: "Eucalyptus", hex: "#6F8E87", role: "Blazer" },
      { name: "Antique Pink", hex: "#D4A5AD", role: "Soft Knit" }
    ],
    neutrals: [
      { name: "Soft Alabaster", hex: "#F2EFEF" },
      { name: "Greige Mist", hex: "#BEB8B7" },
      { name: "Mushroom Taupe", hex: "#8C8080" },
      { name: "Soft Charcoal", hex: "#4B4D54" }
    ],
    avoid_colors: [
      { name: "Neon Lime", hex: "#A3E635", reason: "Terlalu terang dan menenggelamkan keindahan lembut wajah." },
      { name: "Stark Black & White", hex: "#0A0A0A", reason: "Kontras terlalu tajam untuk karakter muted." },
      { name: "Electric Orange", hex: "#FF5500", reason: "Terlalu hangat dan mencolok." },
      { name: "Bright Royal Blue", hex: "#0047AB", reason: "Terlalu tinggi saturasinya." }
    ],
    hair_colors: [
      { name: "Smoky Ash Brown", hex: "#5C5452" },
      { name: "Soft Truffle Brown", hex: "#4A3F3E" },
      { name: "Muted Greige Brunette", hex: "#6E635F" }
    ],
    celebrity_vibe: "Kim Go-eun, Bella Hadid, Putri Marino"
  },
  {
    id: "soft-autumn",
    family: "Autumn",
    name: "Soft Autumn",
    name_id: "Musim Gugur Hangat Lembut",
    tagline: "Earthy, hangat-netral, lembut seperti sinar sore keemasan.",
    description:
      "Soft Autumn memadukan kehangatan bumi dengan saturasi lembut yang menenangkan. Warna seperti warm sage, muted terracotta, oat latte, dan dusty peach menghasilkan tampilan quiet luxury yang sangat natural di kulit Asia maupun sawo matang.",
    undertone: "Neutral-Warm",
    value_level: "Medium",
    chroma_level: "Soft",
    contrast_level: "Low",
    target_l: 65,
    target_a: 11,
    target_b: 18,
    jewelry_metal: "Brushed Gold, Antique Gold & Champagne",
    best_colors: [
      { name: "Muted Terracotta", hex: "#C67B5C", role: "Signature" },
      { name: "Warm Sage", hex: "#8B9A7B", role: "Outer & Dress" },
      { name: "Dusty Peach", hex: "#DBA086", role: "Blush" },
      { name: "Cinnamon Rose", hex: "#B87A6E", role: "MLBB Lip" },
      { name: "Soft Mustard", hex: "#CCA35B", role: "Accent" },
      { name: "Olive Moss", hex: "#7C8258", role: "Bottom" },
      { name: "Warm Teal Muted", hex: "#5C8984", role: "Top" },
      { name: "Spiced Apricot", hex: "#D18D6B", role: "Knitwear" }
    ],
    neutrals: [
      { name: "Warm Oat Cream", hex: "#F2E9DC" },
      { name: "Latte Sand", hex: "#CDBAA2" },
      { name: "Warm Taupe", hex: "#968270" },
      { name: "Soft Espresso", hex: "#59473B" }
    ],
    avoid_colors: [
      { name: "Icy Baby Pink", hex: "#F7C8E0", reason: "Terlalu dingin dan kontras dengan rona hangat lembut." },
      { name: "Pure Jet Black", hex: "#0F0F0F", reason: "Terlalu keras; ganti dengan espresso atau warm charcoal." },
      { name: "Neon Fuchsia", hex: "#EC1C82", reason: "Saturasi terlalu tinggi." },
      { name: "Stark Electric Blue", hex: "#0055FF", reason: "Terlalu dingin dan tajam." }
    ],
    hair_colors: [
      { name: "Warm Milk Tea Brown", hex: "#7A5E48" },
      { name: "Soft Hazelnut", hex: "#624A38" },
      { name: "Muted Chestnut", hex: "#543E30" }
    ],
    celebrity_vibe: "Jennie (soft glam), Gigi Hadid, Shenina Cinnamon"
  },
  {
    id: "warm-autumn",
    family: "Autumn",
    name: "Warm Autumn",
    name_id: "Musim Gugur Hangat Kaya",
    tagline: "Kaya, keemasan, spicy, dan memancarkan kehangatan eksotis.",
    description:
      "Warm Autumn adalah definisi kehangatan sejati dengan kedalaman warna alami yang kaya. Rona burnt orange, terracotta, mustard gold, olive green, dan bronze membuat kulitmu terlihat sehat, bercahaya, dan berdimensi.",
    undertone: "Warm",
    value_level: "Medium",
    chroma_level: "Medium",
    contrast_level: "Medium",
    target_l: 61,
    target_a: 14,
    target_b: 24,
    jewelry_metal: "Rich Yellow Gold, Bronze & Copper",
    best_colors: [
      { name: "Burnt Terracotta", hex: "#BF5B3B", role: "Signature" },
      { name: "Olive Gold", hex: "#7A8239", role: "Outerwear" },
      { name: "Spiced Pumpkin", hex: "#D17436", role: "Statement" },
      { name: "Honey Mustard", hex: "#CFA036", role: "Top & Scarf" },
      { name: "Warm Brick Red", hex: "#A83F32", role: "Lip Shade" },
      { name: "Forest Moss", hex: "#4D6B45", role: "Dress" },
      { name: "Deep Peacock Teal", hex: "#2A7273", role: "Accent" },
      { name: "Warm Amber", hex: "#C98542", role: "Eyeshadow" }
    ],
    neutrals: [
      { name: "Warm Ecru", hex: "#EFE4D0" },
      { name: "Rich Camel", hex: "#B98A56" },
      { name: "Roasted Chestnut", hex: "#7C4E32" },
      { name: "Dark Chocolate", hex: "#3F2A1E" }
    ],
    avoid_colors: [
      { name: "Icy Silver Blue", hex: "#B8D0EB", reason: "Terlalu dingin dan pucat." },
      { name: "Cool Pastel Lilac", hex: "#D5C6E8", reason: "Membuat kulit hangat tampak abu-abu." },
      { name: "Blue-Red Magenta", hex: "#BA1668", reason: "Kontras suhu warna yang kurang harmonis." },
      { name: "Cool Pewter Grey", hex: "#7B848E", reason: "Meredam kilau keemasan alami." }
    ],
    hair_colors: [
      { name: "Rich Auburn Brown", hex: "#6B3820" },
      { name: "Warm Espresso Bronze", hex: "#452B1D" },
      { name: "Cinnamon Chestnut", hex: "#7D482B" }
    ],
    celebrity_vibe: "Lee Sung-kyung, Beyonce, Tara Basro"
  },
  {
    id: "deep-autumn",
    family: "Autumn",
    name: "Deep Autumn",
    name_id: "Musim Gugur Dalam Mewah",
    tagline: "Dalam, hangat, intens, dan penuh karisma mewah yang berani.",
    description:
      "Deep Autumn memiliki kedalaman dan kekayaan kontras yang memikat, sangat cocok untuk kulit sawo matang hingga medium-deep dengan rona hangat-netral. Warna dark chocolate, burgundy hangat, emerald tua, dan gold menciptakan aura mahal nan memukau.",
    undertone: "Neutral-Warm",
    value_level: "Deep",
    chroma_level: "Medium",
    contrast_level: "High",
    target_l: 52,
    target_a: 13,
    target_b: 20,
    jewelry_metal: "Burnished Gold, Deep Bronze & Warm Rose Gold",
    best_colors: [
      { name: "Spiced Mahogany", hex: "#7A2E2A", role: "Signature" },
      { name: "Deep Forest Green", hex: "#244D3A", role: "Outerwear" },
      { name: "Rust Crimson", hex: "#9E362C", role: "Lip Power" },
      { name: "Dark Teal", hex: "#1B565E", role: "Dress" },
      { name: "Antique Ochre", hex: "#B8842E", role: "Accent" },
      { name: "Plum Wine Warm", hex: "#682B41", role: "Glam Lip" },
      { name: "Burnt Sienna", hex: "#A44A2C", role: "Blush & Eye" },
      { name: "Deep Olive", hex: "#4C572C", role: "Daily Suit" }
    ],
    neutrals: [
      { name: "Warm Parchment", hex: "#EBE0CE" },
      { name: "Toasted Walnut", hex: "#7A5B47" },
      { name: "Deep Espresso", hex: "#362319" },
      { name: "Warm Obsidian", hex: "#211B18" }
    ],
    avoid_colors: [
      { name: "Chalky Pastel Mint", hex: "#C8EFE2", reason: "Terlalu pucat dan kontras jomplang dengan kedalaman wajah." },
      { name: "Baby Blue", hex: "#B5D8F7", reason: "Membuat wajah kehilangan dimensi tegasnya." },
      { name: "Cool Pale Grey", hex: "#CFD5DC", reason: "Terlalu ringan dan dingin." },
      { name: "Frosted Lavender", hex: "#DFD3F0", reason: "Tampak memudar pada kulit Deep Autumn." }
    ],
    hair_colors: [
      { name: "Deep Espresso Black", hex: "#211612" },
      { name: "Dark Mahogany Brown", hex: "#3D201B" },
      { name: "Rich Roast Brunette", hex: "#332018" }
    ],
    celebrity_vibe: "Hwasa, Zendaya, Marion Jola"
  },
  {
    id: "bright-winter",
    family: "Winter",
    name: "Bright Winter",
    name_id: "Musim Dingin Jernih Dramatis",
    tagline: "Kontras tajam, kristal, modern, dan memancarkan pesona high-fashion.",
    description:
      "Bright Winter menonjol lewat kontras tinggi dan kejernihan warna maksimal dengan rona sejuk-netral. Warna jewel-tone yang bersih seperti true red, cobalt blue, icy pink, dan crisp black & white membuat wajahmu tampak sangat tajam dan fotogenik.",
    undertone: "Neutral-Cool",
    value_level: "Medium",
    chroma_level: "Bright",
    contrast_level: "High",
    target_l: 68,
    target_a: 11,
    target_b: 10,
    jewelry_metal: "Polished Silver, White Gold & Diamond Sparkle",
    best_colors: [
      { name: "True Ruby Red", hex: "#D91E3A", role: "Signature" },
      { name: "Electric Cobalt", hex: "#1456D1", role: "Statement" },
      { name: "Fuchsia Shock", hex: "#D62482", role: "Lip & Accent" },
      { name: "Bright Emerald", hex: "#00996B", role: "Dress" },
      { name: "Icy Crystal Pink", hex: "#F2C6DE", role: "Highlight Top" },
      { name: "Royal Violet", hex: "#6B38C9", role: "Outerwear" },
      { name: "Crisp Cyan", hex: "#00A8CC", role: "Accent" },
      { name: "Icy Lemon", hex: "#F7F39E", role: "Subtle Pop" }
    ],
    neutrals: [
      { name: "Pure Optic White", hex: "#FFFFFF" },
      { name: "Icy Silver", hex: "#D4DAE3" },
      { name: "Midnight Navy", hex: "#142038" },
      { name: "Jet Black", hex: "#101114" }
    ],
    avoid_colors: [
      { name: "Dusty Beige", hex: "#C4B49E", reason: "Terlalu hangat dan meredupkan ketajaman fitur wajah." },
      { name: "Muted Mustard", hex: "#B89342", reason: "Membuat kulit terlihat kusam." },
      { name: "Earthy Terracotta", hex: "#B56242", reason: "Terlalu hangat dan redup." },
      { name: "Warm Camel", hex: "#BC8F5E", reason: "Mengurangi efek crisp alami." }
    ],
    hair_colors: [
      { name: "Glossy Jet Black", hex: "#14151A" },
      { name: "Cool Espresso Black", hex: "#211E24" },
      { name: "Midnight Blue-Black", hex: "#151C2B" }
    ],
    celebrity_vibe: "Karina aespa, Megan Fox, Cinta Laura"
  },
  {
    id: "cool-winter",
    family: "Winter",
    name: "Cool Winter",
    name_id: "Musim Dingin Sejuk Kristal",
    tagline: "Sejuk murni, bersih, tegas, dengan aura elegan tak tertandingi.",
    description:
      "Cool Winter adalah palet paling sejuk dengan kontras bersih dan tegas. Warna-warna berdasar biru seperti sapphire, icy blue, cool berry, magenta, dan hitam pekat langsung mencerahkan rona kulit dan memberi kesan polished tanpa usaha berlebih.",
    undertone: "Cool",
    value_level: "Medium",
    chroma_level: "Bright",
    contrast_level: "High",
    target_l: 65,
    target_a: 12,
    target_b: 7,
    jewelry_metal: "Bright Silver, Platinum & White Gold",
    best_colors: [
      { name: "Sapphire Royal", hex: "#1846A3", role: "Signature" },
      { name: "Cool Crimson", hex: "#B81D46", role: "Lip Power" },
      { name: "Icy Glacier Blue", hex: "#CBE3F7", role: "Shirt & Top" },
      { name: "Magenta Berry", hex: "#A8246D", role: "Accent" },
      { name: "Pine Emerald", hex: "#0F6E5C", role: "Outerwear" },
      { name: "Deep Amethyst", hex: "#5C308C", role: "Dress" },
      { name: "Cool Rose Pink", hex: "#D85C92", role: "Blush" },
      { name: "Icy Violet", hex: "#D6C9F0", role: "Light Layer" }
    ],
    neutrals: [
      { name: "Pure Snow White", hex: "#FCFDFF" },
      { name: "Cool Steel Grey", hex: "#8B95A5" },
      { name: "Ink Navy", hex: "#17233B" },
      { name: "True Black", hex: "#0E0F12" }
    ],
    avoid_colors: [
      { name: "Orange Coral", hex: "#F0643B", reason: "Suhu warna terlalu hangat." },
      { name: "Golden Yellow", hex: "#E0A82E", reason: "Membuat undertone sejuk tampak kusam." },
      { name: "Warm Brown", hex: "#7A4E2D", reason: "Kurang bersih dibandingkan charcoal atau navy." },
      { name: "Olive Green", hex: "#6E7436", reason: "Menghilangkan kesan segar." }
    ],
    hair_colors: [
      { name: "True Cool Black", hex: "#15161B" },
      { name: "Ash Midnight Brown", hex: "#2B2C33" },
      { name: "Cool Plum Black", hex: "#241926" }
    ],
    celebrity_vibe: "Jisoo BLACKPINK, Anne Hathaway, Isyana Sarasvati"
  },
  {
    id: "deep-winter",
    family: "Winter",
    name: "Deep Winter",
    name_id: "Musim Dingin Dalam Berkarisma",
    tagline: "Pekat, berani, berwibawa dengan kontras mewah dan sentuhan sejuk-netral.",
    description:
      "Deep Winter memadukan kedalaman dramatis dengan rona sejuk-netral. Warna gelap nan jernih seperti burgundy pekat, midnight emerald, black cherry, sapphire gelap, dan pure black membingkai wajahmu dengan sangat berkelas dan fotogenik.",
    undertone: "Neutral-Cool",
    value_level: "Deep",
    chroma_level: "Bright",
    contrast_level: "High",
    target_l: 50,
    target_a: 11,
    target_b: 9,
    jewelry_metal: "Silver, Platinum & White Gold (bisa aksen Pewter)",
    best_colors: [
      { name: "Black Cherry", hex: "#6B162D", role: "Signature" },
      { name: "Midnight Emerald", hex: "#0C5749", role: "Dress" },
      { name: "Deep Sapphire", hex: "#132E6B", role: "Outerwear" },
      { name: "Dark Plum Berry", hex: "#4F1B4A", role: "Lip Statement" },
      { name: "True Crimson", hex: "#A61932", role: "Power Accent" },
      { name: "Deep Teal Jewel", hex: "#0D5C66", role: "Top" },
      { name: "Icy Frost Pink", hex: "#E8C5D6", role: "Contrast Inner" },
      { name: "Dark Violet", hex: "#3D1D6B", role: "Evening" }
    ],
    neutrals: [
      { name: "Crisp White", hex: "#F7F8FA" },
      { name: "Dark Charcoal", hex: "#333740" },
      { name: "Deepest Navy", hex: "#10192E" },
      { name: "Pitch Black", hex: "#0D0D0F" }
    ],
    avoid_colors: [
      { name: "Warm Pastel Peach", hex: "#F4C2A6", reason: "Terlalu ringan dan hangat sehingga terlihat pucat." },
      { name: "Muted Camel", hex: "#C29B6C", reason: "Meredupkan kontras dramatis Deep Winter." },
      { name: "Dusty Sage", hex: "#9BA896", reason: "Kurang pekat dan kurang jernih." },
      { name: "Warm Mustard", hex: "#C9962B", reason: "Tidak selaras dengan rona sejuk dalam." }
    ],
    hair_colors: [
      { name: "Pitch Jet Black", hex: "#111216" },
      { name: "Deep Cool Espresso", hex: "#211B1F" },
      { name: "Dark Burgundy Black", hex: "#2B141D" }
    ],
    celebrity_vibe: "Kim Ji-won, Dua Lipa, Dian Sastrowardoyo"
  }
];

export const MAKEUP_LOOKS = [
  // Light Spring
  {
    id: "look-ls-1",
    season_id: "light-spring",
    title: "Apricot Glass Skin",
    occasion: "Daily Natural",
    vibe: "Fresh Korean Dewy",
    difficulty: "Pemula",
    finish: "Dewy Glass",
    description: "Tampilan kulit sebening kaca dengan pipi apricot lembut dan bibir glossy coral pastel yang menyatu mulus.",
    shades: {
      foundation: { name: "Light Neutral Warm Ivory", hex: "#F1D4BC" },
      blush: { name: "Soft Apricot Milk", hex: "#F5B097" },
      eyeshadow: [
        { name: "Vanilla Silk", hex: "#F7E9D7" },
        { name: "Peach Nectar", hex: "#F3BCA3" },
        { name: "Champagne Shimmer", hex: "#F2D4A7" },
        { name: "Milk Cocoa", hex: "#A8836B" }
      ],
      eyeliner: { name: "Soft Latte Brown", hex: "#7A5B47" },
      lip: { name: "Juicy Peach Gloss", hex: "#EC8C7B" },
      highlighter: { name: "Warm Pearl Glow", hex: "#FBF0DC" }
    },
    steps: [
      "Gunakan cushion sheer ber-undertone warm-ivory lalu kunci hanya di area T-zone dengan bedak transparan tipis.",
      "Aplikasikan liquid blush apricot di bagian tengah pipi (apple of the cheeks) hingga menyapu tipis pangkal hidung.",
      "Baurkan eyeshadow peach matte ke seluruh kelopak dan tambahkan shimmer champagne tepat di tengah kelopak dan aegyo-sal.",
      "Akhiri dengan eyeliner cokelat muda tipis serta lip tint coral-peach berlapis clear gloss."
    ]
  },
  {
    id: "look-ls-2",
    season_id: "light-spring",
    title: "Champagne Blossom Date",
    occasion: "Date Night",
    vibe: "Romantic Soft Glam",
    difficulty: "Menengah",
    finish: "Radiant Glow",
    description: "Soft glam romantis dengan kilau champagne halus, bulu mata lentik natural, dan ombre coral-rose manis.",
    shades: {
      foundation: { name: "Porcelain Warm", hex: "#EED0B7" },
      blush: { name: "Flamingo Coral", hex: "#F296A4" },
      eyeshadow: [
        { name: "Cream Blossom", hex: "#F6E2DA" },
        { name: "Warm Rose Petal", hex: "#E6A3A3" },
        { name: "Gold Champagne", hex: "#E8C68D" },
        { name: "Soft Caramel", hex: "#9E6E52" }
      ],
      eyeliner: { name: "Warm Hazel", hex: "#6B4A36" },
      lip: { name: "Coral Blossom Ombre", hex: "#E87272" },
      highlighter: { name: "Champagne Mist", hex: "#F6E1B8" }
    },
    steps: [
      "Lapisi skin tint luminous dengan concealer cerah di bawah mata agar wajah tampak segar tanpa beban.",
      "Sapukan blush pink-coral ke arah pelipis untuk efek lifted yang lembut.",
      "Bentuk gradasi kelopak mata dengan warm rose dan shimmer gold champagne di sudut dalam mata.",
      "Buat bibir ombre: dasar nude peach di tepi dan coral cerah di bagian dalam bibir."
    ]
  },
  // Warm Spring
  {
    id: "look-ws-1",
    season_id: "warm-spring",
    title: "Sun-Kissed Coral Glow",
    occasion: "Daily Natural",
    vibe: "Radiant Golden Fresh",
    difficulty: "Pemula",
    finish: "Radiant Glow",
    description: "Aura hangat tersapu matahari dengan bronzer madu tipis, blush coral segar, dan bibir juicy tangerine-rose.",
    shades: {
      foundation: { name: "Warm Golden Beige", hex: "#E2BA95" },
      blush: { name: "Juicy Coral Peach", hex: "#F07F65" },
      eyeshadow: [
        { name: "Warm Cream", hex: "#F4E2C8" },
        { name: "Honey Apricot", hex: "#E59F6E" },
        { name: "Golden Shimmer", hex: "#E8BC68" },
        { name: "Warm Cinnamon", hex: "#8F5838" }
      ],
      eyeliner: { name: "Warm Espresso", hex: "#5C3A24" },
      lip: { name: "Coral Nectar Tint", hex: "#E36952" },
      highlighter: { name: "Golden Honey Beam", hex: "#F3D391" }
    },
    steps: [
      "Gunakan foundation warm golden finish satin untuk mempertahankan kilau sehat kulit.",
      "Baurkan cream blush coral dari tulang pipi ke atas, lalu tambahkan bronzer warm honey di pelipis.",
      "Aplikasikan eyeshadow honey apricot dan sentuhan shimmer emas hangat di tengah kelopak.",
      "Gunakan lip tint juicy coral yang memberi efek wajah langsung cerah seketika."
    ]
  },
  {
    id: "look-ws-2",
    season_id: "warm-spring",
    title: "Golden Hour Glam",
    occasion: "Glam & Pesta",
    vibe: "Luminous Editorial",
    difficulty: "Menengah",
    finish: "Satin Velvet",
    description: "Makeup pesta berdimensi keemasan dengan mata bronze berkilau dan bibir warm poppy coral yang memikat.",
    shades: {
      foundation: { name: "Honey Warm Satin", hex: "#DDA97F" },
      blush: { name: "Tangerine Terracotta", hex: "#DF7854" },
      eyeshadow: [
        { name: "Butter Gold", hex: "#F2D8A7" },
        { name: "Warm Copper", hex: "#C87344" },
        { name: "Sparkling Bronze", hex: "#A86634" },
        { name: "Rich Cocoa", hex: "#5C3822" }
      ],
      eyeliner: { name: "Dark Bronze", hex: "#4D2E1B" },
      lip: { name: "Warm Poppy Red", hex: "#D94C3D" },
      highlighter: { name: "Champagne Gold", hex: "#F2CC7E" }
    },
    steps: [
      "Bangun complexion medium-coverage dengan teknik thin layering agar tetap halus sepanjang acara.",
      "Ciptakan dimensi mata dengan warm copper di lipatan mata dan sparkling bronze di kelopak utama.",
      "Tambahkan winged liner cokelat bronze lembut dan bulu mata natural wispy.",
      "Kunci tampilan dengan lip velvet warm poppy red dan highlighter champagne gold di tulang pipi."
    ]
  },
  // Bright Spring
  {
    id: "look-bs-1",
    season_id: "bright-spring",
    title: "Poppy Clean Chic",
    occasion: "Office & Kampus",
    vibe: "Crisp High-Clarity",
    difficulty: "Pemula",
    finish: "Satin Velvet",
    description: "Kulit super bersih dengan eyeliner presisi dan bibir coral-red cerah yang langsung menghidupkan kontras wajah.",
    shades: {
      foundation: { name: "Clear Neutral Warm", hex: "#E7C2A4" },
      blush: { name: "Bright Coral Pink", hex: "#F5748A" },
      eyeshadow: [
        { name: "Pure Ivory", hex: "#F8F0E5" },
        { name: "Clear Peach", hex: "#F2A88C" },
        { name: "Crystal Gold", hex: "#F3D082" },
        { name: "Clear Espresso", hex: "#4A3228" }
      ],
      eyeliner: { name: "Espresso Black", hex: "#281D1A" },
      lip: { name: "Poppy Cherry Coral", hex: "#E83B4E" },
      highlighter: { name: "Clear Champagne", hex: "#F9E9C8" }
    },
    steps: [
      "Ratakana warna kulit dengan cushion satin yang jernih tanpa hasil abu-abu.",
      "Beri definisi mata dengan tightline espresso-black tipis dan maskara pemanjang yang rapi.",
      "Sapukan blush coral-pink tipis saja agar perhatian tertuju pada bibir cerah.",
      "Pulaskan lip stain poppy cherry coral secara merata untuk efek wajah glowing maksimal."
    ]
  },
  {
    id: "look-bs-2",
    season_id: "bright-spring",
    title: "Crystal Coral Spotlight",
    occasion: "Glam & Pesta",
    vibe: "Vibrant Runway",
    difficulty: "Editorial",
    finish: "Dewy Glass",
    description: "Tampilan glamor berkilau kristal dengan mata champagne terang, wing tajam, dan bibir merah coral berbinar.",
    shades: {
      foundation: { name: "Radiant Neutral Sand", hex: "#E3B997" },
      blush: { name: "Electric Peach Rose", hex: "#F26B7A" },
      eyeshadow: [
        { name: "Diamond Cream", hex: "#FBF4EA" },
        { name: "Warm Apricot", hex: "#EFA07A" },
        { name: "Sparkling Gold", hex: "#F0C45C" },
        { name: "Rich Bark", hex: "#4D3124" }
      ],
      eyeliner: { name: "Jet Espresso", hex: "#1F1715" },
      lip: { name: "Vibrant Scarlet Coral", hex: "#E62E3D" },
      highlighter: { name: "Diamond Champagne", hex: "#FCF0D2" }
    },
    steps: [
      "Gunakan primer illuminating sebelum foundation demi efek pantulan cahaya seperti spotlight.",
      "Aplikasikan glitter halus crystal gold di tengah kelopak dengan sudut luar dipertegas warna rich bark.",
      "Gambar eyeliner wing rapi dan aplikasikan blush peach-rose tinggi di tulang pipi.",
      "Sempurnakan dengan lip gloss merah-coral berpigmen tinggi."
    ]
  },
  // Light Summer
  {
    id: "look-lsu-1",
    season_id: "light-summer",
    title: "Rosewater Milk Skin",
    occasion: "Daily Natural",
    vibe: "Soft Cool Fairy",
    difficulty: "Pemula",
    finish: "Dewy Glass",
    description: "Kulit mulus bak porselen dengan pipi baby pink sejuk dan bibir rosewater tint yang manis tanpa terasa berat.",
    shades: {
      foundation: { name: "Light Cool Pink Ivory", hex: "#F2D8D5" },
      blush: { name: "Strawberry Milk", hex: "#F0B6C8" },
      eyeshadow: [
        { name: "Pearl Mist", hex: "#F4EEF2" },
        { name: "Soft Lilac Pink", hex: "#DFC3D6" },
        { name: "Rose Silver Shimmer", hex: "#E5CCD8" },
        { name: "Cool Ash Taupe", hex: "#8E8088" }
      ],
      eyeliner: { name: "Cool Ash Brown", hex: "#685E63" },
      lip: { name: "Rosewater Gloss", hex: "#DE86A3" },
      highlighter: { name: "Opal Pink Pearl", hex: "#F7E8F0" }
    },
    steps: [
      "Pilih base bernuansa cool-ivory tipis lalu ratakan dengan puff lembap.",
      "Aplikasikan powder blush strawberry milk melingkar lembut di bagian bawah mata hingga pipi.",
      "Gunakan eyeshadow lilac-pink lembut dan ash brown tipis di garis bulu mata tanpa wing berlebihan.",
      "Tutup dengan lip tint rosewater bertekstur watery glossy."
    ]
  },
  {
    id: "look-lsu-2",
    season_id: "light-summer",
    title: "Lavender Pearl Elegance",
    occasion: "Wisuda & Formal",
    vibe: "Dreamy Pastel Formal",
    difficulty: "Menengah",
    finish: "Satin Velvet",
    description: "Riasan formal lembut nan anggun dengan perpaduan shimmer pearl, rose blush, dan bibir soft raspberry satin.",
    shades: {
      foundation: { name: "Fair Cool Satin", hex: "#EED2CE" },
      blush: { name: "Peony Pink Mist", hex: "#E59BB5" },
      eyeshadow: [
        { name: "Alabaster Rose", hex: "#F3E5EB" },
        { name: "Dusty Lavender", hex: "#C2AECB" },
        { name: "Opal Shimmer", hex: "#E2D5E8" },
        { name: "Soft Plum Taupe", hex: "#745D70" }
      ],
      eyeliner: { name: "Charcoal Taupe", hex: "#544C54" },
      lip: { name: "Soft Raspberry Rose", hex: "#CF688C" },
      highlighter: { name: "Silver Pearl", hex: "#F0ECF5" }
    },
    steps: [
      "Siapkan kulit terhidrasi lalu aplikasikan foundation satin tipis yang tahan lama.",
      "Baurkan dusty lavender di lipatan mata dan shimmer opal di tengah kelopak agar mata terlihat berbinar.",
      "Sapukan blush peony pink secara halus lalu beri highlighter silver-pearl di tulang pipi dan ujung hidung.",
      "Lengkapi dengan lipstik satin soft raspberry."
    ]
  },
  // Cool Summer
  {
    id: "look-csu-1",
    season_id: "cool-summer",
    title: "Cool Berry Clean Girl",
    occasion: "Office & Kampus",
    vibe: "Polished Cool Chic",
    difficulty: "Pemula",
    finish: "Satin Velvet",
    description: "Tampilan rapi berkelas dengan kulit cool-satin, pipi mauve rose, dan bibir berry tint yang langsung mencerahkan wajah.",
    shades: {
      foundation: { name: "Light Medium Cool", hex: "#E5C4BC" },
      blush: { name: "Cool Mauve Rose", hex: "#D488A4" },
      eyeshadow: [
        { name: "Cool Bone", hex: "#EFE8EC" },
        { name: "Mauve Mist", hex: "#C19BB0" },
        { name: "Rose Quartz", hex: "#D9B0C4" },
        { name: "Cool Slate Plum", hex: "#635061" }
      ],
      eyeliner: { name: "Cool Charcoal", hex: "#403C44" },
      lip: { name: "Berry Fig Tint", hex: "#B94E76" },
      highlighter: { name: "Cool Moonstone", hex: "#EFE8F2" }
    },
    steps: [
      "Gunakan cushion cool-neutral dan rapikan alis dengan pensil abu-abu kecokelatan (ash grey-brown).",
      "Aplikasikan eyeshadow mauve mist tipis dan eyeliner charcoal tepat di pangkal bulu mata.",
      "Baurkan blush cool mauve rose mengikuti tulang pipi.",
      "Aplikasikan lip tint berry fig, lalu tap bagian pinggir bibir agar lembut."
    ]
  },
  {
    id: "look-csu-2",
    season_id: "cool-summer",
    title: "Orchid Velvet Evening",
    occasion: "Date Night",
    vibe: "Sophisticated Berry",
    difficulty: "Menengah",
    finish: "Soft Matte",
    description: "Soft matte mewah dengan mata smoky plum lembut dan bibir raspberry velvet yang elegan untuk malam hari.",
    shades: {
      foundation: { name: "Medium Cool Velvet", hex: "#DFBBB3" },
      blush: { name: "Orchid Rose", hex: "#C77498" },
      eyeshadow: [
        { name: "Icy Pink Base", hex: "#F0DFE8" },
        { name: "Dusty Orchid", hex: "#A8799B" },
        { name: "Silver Lilac", hex: "#C8B8D4" },
        { name: "Deep Berry Smoke", hex: "#59324A" }
      ],
      eyeliner: { name: "Plum Charcoal", hex: "#382935" },
      lip: { name: "Raspberry Velvet", hex: "#AC3664" },
      highlighter: { name: "Icy Rose Pearl", hex: "#F2DFE9" }
    },
    steps: [
      "Set wajah dengan setting powder berpartikel halus untuk efek blur soft matte.",
      "Bentuk smoky tipis di sudut luar mata memakai deep berry smoke dan shimmer silver lilac di bagian dalam.",
      "Gunakan contour cool-taupe (bukan bronzer oranye!) di bawah tulang pipi.",
      "Sempurnakan dengan lip cream raspberry velvet."
    ]
  },
  // Soft Summer
  {
    id: "look-ssu-1",
    season_id: "soft-summer",
    title: "Dusty Rose Whisper",
    occasion: "Daily Natural",
    vibe: "Quiet Luxury Muted",
    difficulty: "Pemula",
    finish: "Soft Matte",
    description: "Harmoni MLBB dusty rose dan taupe lembut tanpa garis tajam, menciptakan estetika effortless editorial.",
    shades: {
      foundation: { name: "Neutral Cool Beige", hex: "#DFC0B4" },
      blush: { name: "Muted Dusty Rose", hex: "#C78E9A" },
      eyeshadow: [
        { name: "Soft Greige", hex: "#E5DCDC" },
        { name: "Rose Taupe", hex: "#B5959A" },
        { name: "Muted Mauve", hex: "#9E7C89" },
        { name: "Smoky Cocoa", hex: "#645256" }
      ],
      eyeliner: { name: "Muted Taupe Brown", hex: "#5B4D4F" },
      lip: { name: "MLBB Dusty Rose", hex: "#B37482" },
      highlighter: { name: "Soft Satin Pearl", hex: "#EEE5E6" }
    },
    steps: [
      "Aplikasikan skin tint natural matte yang menyamarkan pori tanpa kilap berlebihan.",
      "Gunakan eyeshadow rose taupe satu warna yang dibaurkan lembut ke arah pelipis.",
      "Sapukan blush dusty rose yang senada dengan warna bibir untuk efek monokromatik halus.",
      "Akhiri dengan lip velvet MLBB dusty rose."
    ]
  },
  {
    id: "look-ssu-2",
    season_id: "soft-summer",
    title: "Smoky Mauve Editorial",
    occasion: "Date Night",
    vibe: "Parisian Soft Smoke",
    difficulty: "Menengah",
    finish: "Satin Velvet",
    description: "Mata smoky taupe-mauve yang lembut tanpa hitam pekat, dipadukan dengan bibir muted plum satin.",
    shades: {
      foundation: { name: "Soft Neutral Sand", hex: "#DAB8AA" },
      blush: { name: "Antique Mauve", hex: "#B87C8E" },
      eyeshadow: [
        { name: "Mushroom Mist", hex: "#DCD2D1" },
        { name: "Smoky Mauve", hex: "#9E7E8F" },
        { name: "Pewter Shimmer", hex: "#A89DA6" },
        { name: "Ash Espresso", hex: "#4E4347" }
      ],
      eyeliner: { name: "Smudged Ash", hex: "#473E42" },
      lip: { name: "Muted Plum Rose", hex: "#9B566E" },
      highlighter: { name: "Champagne Rose Mist", hex: "#EBDCE0" }
    },
    steps: [
      "Buat base satin tipis lalu tambahkan contour ash-taupe lembut di garis rahang dan hidung.",
      "Baurkan eyeshadow smoky mauve dan smudged ash liner agar tepi mata terlihat kabur dan sensual.",
      "Tambahkan sentuhan pewter shimmer tipis di kelopak tengah.",
      "Pulaskan lipstik satin muted plum rose untuk menyeimbangkan riasan mata."
    ]
  },
  // Soft Autumn
  {
    id: "look-sa-1",
    season_id: "soft-autumn",
    title: "Oat Latte Soft Glow",
    occasion: "Daily Natural",
    vibe: "Warm Minimalist Chic",
    difficulty: "Pemula",
    finish: "Satin Velvet",
    description: "Makeup latte lembut dengan rona oat, dusty peach, dan cinnamon rose yang sangat natural untuk aktivitas harian.",
    shades: {
      foundation: { name: "Neutral Warm Sand", hex: "#DDB998" },
      blush: { name: "Muted Peach Clay", hex: "#D6977D" },
      eyeshadow: [
        { name: "Oat Milk", hex: "#EDE0D1" },
        { name: "Soft Latte", hex: "#C7A68C" },
        { name: "Muted Bronze", hex: "#A88164" },
        { name: "Warm Taupe Brown", hex: "#6B5242" }
      ],
      eyeliner: { name: "Soft Mocha", hex: "#594336" },
      lip: { name: "Cinnamon Rose MLBB", hex: "#B87264" },
      highlighter: { name: "Soft Champagne", hex: "#F0DFC6" }
    },
    steps: [
      "Gunakan tinted moisturizer warm-neutral agar tekstur asli kulit tetap terlihat sehat.",
      "Sapukan eyeshadow soft latte ke seluruh kelopak dan garis bawah mata untuk kedalaman natural.",
      "Aplikasikan blush peach clay secara menyamping untuk efek wajah tirus alami.",
      "Lengkapi dengan lip velvet cinnamon rose MLBB."
    ]
  },
  {
    id: "look-sa-2",
    season_id: "soft-autumn",
    title: "Terracotta Suede Formal",
    occasion: "Wisuda & Formal",
    vibe: "Warm Suede Elegance",
    difficulty: "Menengah",
    finish: "Soft Matte",
    description: "Riasan formal bernuansa terracotta lembut dan bronze satin yang tahan lama dan menonjolkan dimensi wajah.",
    shades: {
      foundation: { name: "Warm Beige Medium", hex: "#D4AB86" },
      blush: { name: "Suede Terracotta", hex: "#C87D62" },
      eyeshadow: [
        { name: "Almond Cream", hex: "#EBDAC5" },
        { name: "Warm Clay", hex: "#C28466" },
        { name: "Satin Gold Bronze", hex: "#B88C5E" },
        { name: "Roasted Mocha", hex: "#5C4030" }
      ],
      eyeliner: { name: "Deep Mocha", hex: "#4A3326" },
      lip: { name: "Spiced Rose Terracotta", hex: "#B05E4E" },
      highlighter: { name: "Warm Sand Glow", hex: "#EED6B5" }
    },
    steps: [
      "Gunakan primer pore-blurring lalu aplikasikan foundation soft matte tahan minyak.",
      "Bangun gradasi mata warm clay hingga roasted mocha dengan sedikit satin bronze di tengah.",
      "Aplikasikan blush suede terracotta dan highlighter warm sand di titik tertinggi wajah.",
      "Pulaskan lip matte spiced rose terracotta yang menyatu indah dengan kebaya atau gaun earthy."
    ]
  },
  // Warm Autumn
  {
    id: "look-wa-1",
    season_id: "warm-autumn",
    title: "Spiced Latte Bronze",
    occasion: "Office & Kampus",
    vibe: "Warm Effortless Glam",
    difficulty: "Pemula",
    finish: "Satin Velvet",
    description: "Kombinasi bronzy caramel, pipi terracotta hangat, dan bibir brick nude yang memancarkan kesan percaya diri.",
    shades: {
      foundation: { name: "Golden Tan Warm", hex: "#CE9D72" },
      blush: { name: "Warm Terracotta", hex: "#C96A4B" },
      eyeshadow: [
        { name: "Warm Biscuit", hex: "#E5CCA8" },
        { name: "Caramel Spice", hex: "#C4814D" },
        { name: "Amber Shimmer", hex: "#BA7B3A" },
        { name: "Dark Chocolate", hex: "#4D301E" }
      ],
      eyeliner: { name: "Chocolate Espresso", hex: "#3E2618" },
      lip: { name: "Warm Brick Nude", hex: "#B5543E" },
      highlighter: { name: "Warm Honey Gold", hex: "#E8C17D" }
    },
    steps: [
      "Pilih foundation golden-warm lalu tambahkan bronzer hangat di pelipis dan rahang.",
      "Baurkan eyeshadow caramel spice dengan sedikit amber shimmer di tengah kelopak.",
      "Sapukan blush terracotta hangat dari tengah ke tulang pipi bagian luar.",
      "Gunakan lip cream warm brick nude yang mempertegas kecerahan kulit."
    ]
  },
  {
    id: "look-wa-2",
    season_id: "warm-autumn",
    title: "Amber Goddess Glam",
    occasion: "Glam & Pesta",
    vibe: "Rich Bronze Editorial",
    difficulty: "Editorial",
    finish: "Radiant Glow",
    description: "Tampilan pesta glamor penuh kehangatan dengan mata tembaga berkilau dan bibir spiced brick red berani.",
    shades: {
      foundation: { name: "Rich Golden Honey", hex: "#C69063" },
      blush: { name: "Burnt Apricot", hex: "#C7633B" },
      eyeshadow: [
        { name: "Golden Cream", hex: "#EBD2A4" },
        { name: "Burnt Sienna", hex: "#B35732" },
        { name: "Molten Copper", hex: "#B8662B" },
        { name: "Deep Roast", hex: "#3F2316" }
      ],
      eyeliner: { name: "Rich Brown Black", hex: "#2A1810" },
      lip: { name: "Spiced Brick Red", hex: "#A4382A" },
      highlighter: { name: "Liquid Gold Beam", hex: "#E5B968" }
    },
    steps: [
      "Bangun complexion dewy-satin lalu kunci T-zone agar kilau tetap terkontrol.",
      "Aplikasikan eyeshadow burnt sienna di lipatan dan molten copper foil di kelopak utama.",
      "Tambahkan bulu mata lentik serta highlighter liquid gold di tulang pipi dan tulang selangka.",
      "Akhiri dengan lipstik spiced brick red yang dramatis dan berkelas."
    ]
  },
  // Deep Autumn
  {
    id: "look-da-1",
    season_id: "deep-autumn",
    title: "Espresso Velvet Chic",
    occasion: "Office & Kampus",
    vibe: "Rich Defined Daily",
    difficulty: "Pemula",
    finish: "Satin Velvet",
    description: "Riasan harian berkarakter dengan definisi mata espresso hangat dan bibir spiced mahogany yang memikat.",
    shades: {
      foundation: { name: "Medium Deep Golden", hex: "#B8825C" },
      blush: { name: "Spiced Terracotta Berry", hex: "#A85346" },
      eyeshadow: [
        { name: "Warm Sand", hex: "#D6B79A" },
        { name: "Cinnamon Brown", hex: "#9A5A3E" },
        { name: "Antique Bronze", hex: "#8B5C34" },
        { name: "Deep Espresso", hex: "#331F16" }
      ],
      eyeliner: { name: "Espresso Ink", hex: "#231510" },
      lip: { name: "Spiced Mahogany", hex: "#883630" },
      highlighter: { name: "Warm Bronze Gold", hex: "#D9A86C" }
    },
    steps: [
      "Gunakan foundation warm-neutral yang menyatu mulus dengan leher tanpa efek abu-abu.",
      "Pertegas bingkai mata dengan tightline espresso dan bauran cinnamon brown lembut.",
      "Sapukan blush terracotta-berry di tulang pipi untuk rona sehat berdimensi.",
      "Gunakan lip cream spiced mahogany — bisa dipakai full atau di-blur di tepinya."
    ]
  },
  {
    id: "look-da-2",
    season_id: "deep-autumn",
    title: "Mahogany Gold Glam",
    occasion: "Glam & Pesta",
    vibe: "Opulent Evening",
    difficulty: "Editorial",
    finish: "Radiant Glow",
    description: "Glamor eksotis dengan mata smoky espresso-gold dan bibir warm wine velvet yang sangat fotogenik.",
    shades: {
      foundation: { name: "Deep Warm Caramel", hex: "#AD7550" },
      blush: { name: "Deep Burnt Rose", hex: "#96443F" },
      eyeshadow: [
        { name: "Warm Champagne", hex: "#DFC199" },
        { name: "Mahogany Rust", hex: "#8E3D2E" },
        { name: "Burnished Gold", hex: "#B88435" },
        { name: "Warm Obsidian", hex: "#211612" }
      ],
      eyeliner: { name: "Warm Jet Black", hex: "#191310" },
      lip: { name: "Warm Mulled Wine", hex: "#6E232E" },
      highlighter: { name: "Burnished Gold Glow", hex: "#D9A45B" }
    },
    steps: [
      "Lakukan color-correcting tipis jika perlu sebelum mengaplikasikan foundation full-coverage satin.",
      "Ciptakan gradasi smoky dengan mahogany rust dan warm obsidian, lalu tekan burnished gold di tengah kelopak.",
      "Gunakan highlighter burnished gold yang menyatu sempurna dengan kulit medium hingga deep.",
      "Pulaskan lipstik warm mulled wine dengan lip liner cokelat gelap di pinggir bibir."
    ]
  },
  // Bright Winter
  {
    id: "look-bw-1",
    season_id: "bright-winter",
    title: "Ruby Crisp Minimal",
    occasion: "Office & Kampus",
    vibe: "High-Contrast Clean",
    difficulty: "Pemula",
    finish: "Satin Velvet",
    description: "Kulit jernih minimalis dengan eyeliner hitam tajam dan bibir ruby berry yang menciptakan kontras ikonik.",
    shades: {
      foundation: { name: "Clear Neutral Cool", hex: "#E8C9C3" },
      blush: { name: "Cool Pink Pop", hex: "#E87BA6" },
      eyeshadow: [
        { name: "Snow Satin", hex: "#F7F5F9" },
        { name: "Icy Pink", hex: "#EAC4D8" },
        { name: "Silver Crystal", hex: "#D4DAE6" },
        { name: "Graphite Ink", hex: "#2D313B" }
      ],
      eyeliner: { name: "Jet Black", hex: "#111216" },
      lip: { name: "True Ruby Red", hex: "#CE1F3F" },
      highlighter: { name: "Icy Diamond", hex: "#F2F5FA" }
    },
    steps: [
      "Gunakan base complexion yang jernih dan merata dengan hasil semi-matte bersih.",
      "Aplikasikan icy pink tipis di kelopak lalu gambar winged eyeliner hitam presisi.",
      "Sapukan blush cool pink tipis agar tetap bersih dan modern.",
      "Kunci tampilan dengan lip stain true ruby red yang tajam dan tegas."
    ]
  },
  {
    id: "look-bw-2",
    season_id: "bright-winter",
    title: "Diamond Fuchsia Night",
    occasion: "Glam & Pesta",
    vibe: "High-Fashion Sparkle",
    difficulty: "Editorial",
    finish: "Dewy Glass",
    description: "Riasan pesta bertabur kilau silver-diamond dengan cat-eye dramatis dan bibir fuchsia-ruby berbinar.",
    shades: {
      foundation: { name: "Crisp Porcelain Cool", hex: "#E4C2BC" },
      blush: { name: "Vibrant Cool Rose", hex: "#DF5892" },
      eyeshadow: [
        { name: "Optic Pearl", hex: "#FAF9FC" },
        { name: "Cool Silver Mist", hex: "#B9C2D4" },
        { name: "Diamond Glitter", hex: "#E2E8F5" },
        { name: "Midnight Ink", hex: "#181C26" }
      ],
      eyeliner: { name: "Pitch Black Liquid", hex: "#0C0D10" },
      lip: { name: "Fuchsia Ruby Gloss", hex: "#CC1D6A" },
      highlighter: { name: "Crystal Silver", hex: "#EDF2FA" }
    },
    steps: [
      "Pastikan base wajah bebas oksidasi kekuningan dengan memilih shade neutral-cool.",
      "Tap shimmer diamond glitter di kelopak dan sudut dalam mata, lalu bingkai dengan cat-eye pitch black.",
      "Beri blush cool rose lembut dan highlighter crystal silver di tulang pipi.",
      "Tutup dengan lip gloss fuchsia ruby berpigmen intens."
    ]
  },
  // Cool Winter
  {
    id: "look-cw-1",
    season_id: "cool-winter",
    title: "Glacier Rose Polish",
    occasion: "Office & Kampus",
    vibe: "Cool Parisian Chic",
    difficulty: "Pemula",
    finish: "Soft Matte",
    description: "Tampilan elegan serba sejuk dengan pipi cool pink dan bibir berry crimson yang membuat gigi serta kulit tampak lebih cerah.",
    shades: {
      foundation: { name: "Cool Ivory Medium", hex: "#E0BEB8" },
      blush: { name: "Cool Berry Pink", hex: "#D6709C" },
      eyeshadow: [
        { name: "Icy Alabaster", hex: "#F4F2F7" },
        { name: "Cool Taupe", hex: "#9E95A3" },
        { name: "Silver Lilac", hex: "#C4BDD4" },
        { name: "Charcoal Navy", hex: "#2A3242" }
      ],
      eyeliner: { name: "Charcoal Black", hex: "#1D2028" },
      lip: { name: "Cool Crimson Berry", hex: "#B22252" },
      highlighter: { name: "Icy Pearl", hex: "#F0F2FA" }
    },
    steps: [
      "Ratakan kulit dengan foundation cool-base dan set dengan bedak transparan sejuk.",
      "Gunakan eyeshadow cool taupe untuk definisi lipatan mata yang bersih dan tegas.",
      "Aplikasikan blush cool berry pink tipis di bagian atas tulang pipi.",
      "Pulaskan lipstik cool crimson berry untuk kontras elegan."
    ]
  },
  {
    id: "look-cw-2",
    season_id: "cool-winter",
    title: "Sapphire Frost Glam",
    occasion: "Wisuda & Formal",
    vibe: "Regal Cool Formal",
    difficulty: "Menengah",
    finish: "Satin Velvet",
    description: "Riasan formal penuh wibawa dengan kilau silver-plum, kontur sejuk presisi, dan bibir magenta-berry mewah.",
    shades: {
      foundation: { name: "Cool Satin Beige", hex: "#D9B4AE" },
      blush: { name: "Cool Magenta Mist", hex: "#C85A8E" },
      eyeshadow: [
        { name: "Frost White", hex: "#F5F7FC" },
        { name: "Cool Orchid", hex: "#9A74A8" },
        { name: "Sterling Shimmer", hex: "#BFC7D9" },
        { name: "Deep Indigo Smoke", hex: "#212B4A" }
      ],
      eyeliner: { name: "Jet Black", hex: "#111217" },
      lip: { name: "Royal Magenta Berry", hex: "#9E1F5E" },
      highlighter: { name: "Platinum Glow", hex: "#EBEEF7" }
    },
    steps: [
      "Gunakan base satin tahan lama dengan contour cool grey-taupe untuk menajamkan struktur tulang wajah.",
      "Baurkan cool orchid dan deep indigo smoke di sudut luar mata dengan shimmer sterling di tengah.",
      "Gunakan bulu mata terdefinisi rapi dan eyeliner hitam pekat.",
      "Akhiri dengan bibir royal magenta berry."
    ]
  },
  // Deep Winter
  {
    id: "look-dw-1",
    season_id: "deep-winter",
    title: "Black Cherry Modern",
    occasion: "Office & Kampus",
    vibe: "Bold Refined Daily",
    difficulty: "Pemula",
    finish: "Satin Velvet",
    description: "Kombinasi wajah bersih berkontras tinggi, alis rapi, dan bibir black cherry tint yang memancarkan karisma kuat.",
    shades: {
      foundation: { name: "Medium Deep Neutral Cool", hex: "#B98D7E" },
      blush: { name: "Plum Rose", hex: "#A8526E" },
      eyeshadow: [
        { name: "Cool Sand Light", hex: "#DFD5D8" },
        { name: "Smoky Taupe", hex: "#857680" },
        { name: "Pewter Shimmer", hex: "#9C96A6" },
        { name: "Obsidian Plum", hex: "#2A1C26" }
      ],
      eyeliner: { name: "Pitch Black", hex: "#101014" },
      lip: { name: "Black Cherry Tint", hex: "#761B34" },
      highlighter: { name: "Cool Champagne Pearl", hex: "#EAE0E6" }
    },
    steps: [
      "Aplikasikan foundation neutral-cool yang menyatu mulus dan tidak berubah menjadi oranye.",
      "Rapi dan pertegas alis serta garis bulu mata dengan eyeliner hitam pekat.",
      "Sapukan blush plum rose tipis di tulang pipi atas.",
      "Pulaskan lip tint black cherry sebagai pusat perhatian utama."
    ]
  },
  {
    id: "look-dw-2",
    season_id: "deep-winter",
    title: "Midnight Velvet Couture",
    occasion: "Glam & Pesta",
    vibe: "Red Carpet Drama",
    difficulty: "Editorial",
    finish: "Soft Matte",
    description: "Look red carpet berkelas dengan smoky charcoal-emerald halus dan bibir dark plum crimson yang memukau.",
    shades: {
      foundation: { name: "Deep Neutral Cool Velvet", hex: "#AC7D6E" },
      blush: { name: "Deep Berry Wine", hex: "#8E3454" },
      eyeshadow: [
        { name: "Icy Mist", hex: "#E8E6EE" },
        { name: "Deep Plum Grey", hex: "#6B5066" },
        { name: "Midnight Silver", hex: "#7D8599" },
        { name: "Velvet Black", hex: "#121318" }
      ],
      eyeliner: { name: "Carbon Black", hex: "#0B0B0D" },
      lip: { name: "Dark Plum Crimson", hex: "#5C132D" },
      highlighter: { name: "Silver Rose Beam", hex: "#E5D8E2" }
    },
    steps: [
      "Bangun complexion velvet matte yang mulus dengan teknik baking tipis di area T-zone.",
      "Bentuk smoky eye elegan memakai deep plum grey dan velvet black, lalu beri aksen midnight silver di tengah.",
      "Aplikasikan blush deep berry wine untuk menyeimbangkan intensitas mata dan bibir.",
      "Gunakan lipstik matte dark plum crimson dengan garis bibir presisi."
    ]
  }
];

export const MAKEUP_PRODUCTS = [
  // Foundation & Cushion
  {
    id: "prod-fd-1",
    brand: "Somethinc",
    name: "Copy Paste Breathable Mesh Cushion SPF 33",
    category: "Foundation & Cushion",
    shade_name: "Perle / Bijoux (Warm-Neutral)",
    shade_hex: "#E6C19F",
    undertone: "Warm",
    season_families: "Spring,Autumn",
    skin_types: "Kering,Normal,Kombinasi",
    finish: "Dewy Satin",
    price_idr: 185000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Niacinamide, Hyaluronic Acid, UV Filter",
    why_it_fits: "Formula breathable non-comedogenic yang memberi kilau sehat hangat tanpa patchy di kulit kering maupun kombinasi."
  },
  {
    id: "prod-fd-2",
    brand: "Make Over",
    name: "Powerstay Demi-Matte Cover Cushion",
    category: "Foundation & Cushion",
    shade_name: "W22 Warm Ivory / W33 Honey Beige",
    shade_hex: "#DFB690",
    undertone: "Warm",
    season_families: "Spring,Autumn",
    skin_types: "Berminyak,Kombinasi",
    finish: "Demi-Matte Oil Control",
    price_idr: 215000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Oil Absorber Micro-Powder, SPF 50 PA++++",
    why_it_fits: "Tahan minyak hingga 12 jam dengan undertone keemasan akurat yang tidak mudah oksidasi menjadi abu-abu."
  },
  {
    id: "prod-fd-3",
    brand: "Skintific",
    name: "Cover All Perfect Cushion",
    category: "Foundation & Cushion",
    shade_name: "01 Vanilla / 02 Ivory (Cool-Neutral)",
    shade_hex: "#EAD0C9",
    undertone: "Cool",
    season_families: "Summer,Winter",
    skin_types: "Berminyak,Kombinasi,Sensitif",
    finish: "Flawless Satin Matte",
    price_idr: 169000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "5X Ceramide, Centella Asiatica, Hyaluronic Acid",
    why_it_fits: "Kaya Ceramide dan Centella yang menenangkan kulit sensitif dengan shade sejuk bersih bebas kuning berlebih."
  },
  {
    id: "prod-fd-4",
    brand: "Rose All Day",
    name: "The Realest Lightweight Skin Tint",
    category: "Foundation & Cushion",
    shade_name: "Fair / Light Neutral",
    shade_hex: "#E5C6B5",
    undertone: "Neutral",
    season_families: "Spring,Summer,Autumn,Winter",
    skin_types: "Kering,Sensitif,Normal",
    finish: "Second-Skin Radiant",
    price_idr: 159000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Squalane, 2% Niacinamide, Vitamin E",
    why_it_fits: "Tekstur sangat ringan dan ramah skin barrier, cocok untuk kulit sensitif dan kering agar tampilan personal color tetap natural."
  },
  {
    id: "prod-fd-5",
    brand: "Make Over",
    name: "Powerstay 24H Weightless Liquid Foundation",
    category: "Foundation & Cushion",
    shade_name: "C21 Pink Ivory / C31 Pink Beige",
    shade_hex: "#E2C0B8",
    undertone: "Cool",
    season_families: "Summer,Winter",
    skin_types: "Berminyak,Kombinasi",
    finish: "Smooth Matte",
    price_idr: 195000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Micro-Smooth Oil Control, Skin-Fit Polymer",
    why_it_fits: "Shade cool-pink sejati yang sangat dicari pemilik Summer & Winter berkulit berminyak."
  },
  {
    id: "prod-fd-6",
    brand: "NARS",
    name: "Light Reflecting Advanced Skincare Foundation",
    category: "Foundation & Cushion",
    shade_name: "Deauville / Stromboli / Macao",
    shade_hex: "#CFA17E",
    undertone: "Neutral",
    season_families: "Spring,Summer,Autumn,Winter",
    skin_types: "Kering,Normal,Kombinasi,Sensitif",
    finish: "Photochromic Luminous",
    price_idr: 840000,
    budget_tier: "High-End",
    key_ingredients: "70% Skincare Formula, Biomimetic Oat, Milk Thistle",
    why_it_fits: "Menyesuaikan pantulan cahaya agar warna kulit terlihat jernih saat difoto dan tidak menyumbat pori."
  },
  {
    id: "prod-fd-7",
    brand: "ESQA",
    name: "Minimalist Blurring Serum Skin Tint",
    category: "Foundation & Cushion",
    shade_name: "Caramel / Biscuit (Warm Medium-Deep)",
    shade_hex: "#BD8862",
    undertone: "Warm",
    season_families: "Autumn,Spring",
    skin_types: "Berminyak,Kombinasi,Normal",
    finish: "Soft Blur Velvet",
    price_idr: 165000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Sodium Hyaluronate, Panthenol, Peptide",
    why_it_fits: "Shade sawo matang hangat yang akurat dengan efek soft-blur pori untuk kulit kombinasi hingga berminyak."
  },
  {
    id: "prod-fd-8",
    brand: "Dior",
    name: "Forever Skin Glow 24H Foundation",
    category: "Foundation & Cushion",
    shade_name: "1CR / 2CR / 3CR Cool Rosy",
    shade_hex: "#DCB8B2",
    undertone: "Cool",
    season_families: "Summer,Winter",
    skin_types: "Kering,Normal",
    finish: "Radiant Couture Glow",
    price_idr: 1050000,
    budget_tier: "High-End",
    key_ingredients: "Iris Extract, Wild Pansy, Rose Hip",
    why_it_fits: "Memberikan hidrasi mewah dan ketepatan undertone cool-rosy untuk kulit kering pemilik Summer & Winter."
  },

  // Blush
  {
    id: "prod-bl-1",
    brand: "Rare Beauty",
    name: "Soft Pinch Liquid Blush",
    category: "Blush",
    shade_name: "Joy (Dewy Muted Peach)",
    shade_hex: "#F08268",
    undertone: "Warm",
    season_families: "Spring",
    skin_types: "Kering,Normal,Kombinasi",
    finish: "Dewy Luminous",
    price_idr: 445000,
    budget_tier: "Mid-Range",
    key_ingredients: "Lotus Extract, Gardenia, White Water Lily",
    why_it_fits: "Satu titik kecil sudah memberi rona peach coral segar khas Spring yang tahan seharian."
  },
  {
    id: "prod-bl-2",
    brand: "Rare Beauty",
    name: "Soft Pinch Liquid Blush",
    category: "Blush",
    shade_name: "Happy (Cool Dewy Pink)",
    shade_hex: "#E680A6",
    undertone: "Cool",
    season_families: "Summer,Winter",
    skin_types: "Kering,Normal,Sensitif",
    finish: "Dewy Radiant",
    price_idr: 445000,
    budget_tier: "Mid-Range",
    key_ingredients: "Botanical Blend, Vitamin E",
    why_it_fits: "Cool pink jernih yang langsung mencerahkan complexion Summer & Winter tanpa terlihat kekuningan."
  },
  {
    id: "prod-bl-3",
    brand: "ESQA",
    name: "Wonder Blush Powder",
    category: "Blush",
    shade_name: "Milan (Warm Terracotta)",
    shade_hex: "#C87358",
    undertone: "Warm",
    season_families: "Autumn",
    skin_types: "Berminyak,Kombinasi,Normal",
    finish: "Silky Matte",
    price_idr: 115000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Vegan Micro-Pigment, Vitamin E",
    why_it_fits: "Tekstur powder halus yang mengontrol kilap pada kulit berminyak dengan rona terracotta Autumn sempurna."
  },
  {
    id: "prod-bl-4",
    brand: "Rom&nd",
    name: "Better Than Cheek",
    category: "Blush",
    shade_name: "C02 Blueberry Chip",
    shade_hex: "#DCA7BE",
    undertone: "Cool",
    season_families: "Summer",
    skin_types: "Berminyak,Kombinasi,Sensitif",
    finish: "Blurring Soft Matte",
    price_idr: 125000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Sebum-Control Blur Powder",
    why_it_fits: "Ikon K-Beauty untuk Light & Soft Summer; menyamarkan pori sekaligus menyerap minyak berlebih."
  },
  {
    id: "prod-bl-5",
    brand: "Rom&nd",
    name: "Better Than Cheek",
    category: "Blush",
    shade_name: "W02 Strawberry Milk / C01 Peach Chip",
    shade_hex: "#F2B19B",
    undertone: "Warm",
    season_families: "Spring",
    skin_types: "Berminyak,Kombinasi",
    finish: "Soft Blur Matte",
    price_idr: 125000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Ultra-Fine Oil Absorbing Silica",
    why_it_fits: "Memberikan efek pipi pastel apricot jernih yang bebas cakey untuk kulit berminyak."
  },
  {
    id: "prod-bl-6",
    brand: "BLP Beauty",
    name: "Cheek Stain Liquid Blush",
    category: "Blush",
    shade_name: "Cherry Tart (Cool Berry)",
    shade_hex: "#B54168",
    undertone: "Cool",
    season_families: "Winter,Summer",
    skin_types: "Semua Jenis Kulit",
    finish: "Natural Skin Stain",
    price_idr: 139000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Glycerin, Water-Based Gel",
    why_it_fits: "Warna cool berry berpigmen tinggi yang mudah di-sheer untuk Cool Winter dan Deep Winter."
  },
  {
    id: "prod-bl-7",
    brand: "Somethinc",
    name: "Tamago Airy Blush",
    category: "Blush",
    shade_name: "Cora / Maiden (Warm Rose Clay)",
    shade_hex: "#CE8472",
    undertone: "Neutral",
    season_families: "Autumn,Spring",
    skin_types: "Kering,Kombinasi,Sensitif",
    finish: "Cream-to-Powder",
    price_idr: 75000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Squalane, Sweatproof Film Former",
    why_it_fits: "Formula cream-to-powder ringan yang nyaman di iklim tropis dan cocok untuk Soft Autumn."
  },
  {
    id: "prod-bl-8",
    brand: "Dior",
    name: "Rosy Glow Awakening Blush",
    category: "Blush",
    shade_name: "001 Pink / 006 Berry",
    shade_hex: "#E68EB8",
    undertone: "Cool",
    season_families: "Winter,Summer",
    skin_types: "Normal,Berminyak,Kombinasi",
    finish: "Natural Luminous Matte",
    price_idr: 720000,
    budget_tier: "High-End",
    key_ingredients: "Color-Reviver Technology",
    why_it_fits: "Menyesuaikan pH kulit untuk menghasilkan efek pipi merona sejuk paling ikonik bagi Winter & Summer."
  },

  // Lip Product
  {
    id: "prod-lp-1",
    brand: "Rom&nd",
    name: "Juicy Lasting Tint",
    category: "Lip Product",
    shade_name: "23 Nucadamia (Soft Warm Brick)",
    shade_hex: "#B96B62",
    undertone: "Warm",
    season_families: "Autumn,Spring",
    skin_types: "Kering,Normal,Sensitif",
    finish: "Syrup Glossy Stain",
    price_idr: 135000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Fruit Extracts, Hydrating Gloss Oil",
    why_it_fits: "MLBB hangat terpopuler yang melembapkan bibir kering tanpa terasa lengket."
  },
  {
    id: "prod-lp-2",
    brand: "Rom&nd",
    name: "Juicy Lasting Tint",
    category: "Lip Product",
    shade_name: "25 Bare Grape (Cool Mauve Pink)",
    shade_hex: "#C2758C",
    undertone: "Cool",
    season_families: "Summer,Winter",
    skin_types: "Semua Jenis Kulit",
    finish: "Dewy Glossy Tint",
    price_idr: 135000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Kiwi, Papaya, Coconut Moisture Complex",
    why_it_fits: "Rona cool mauve-rose jernih yang membuat kulit Summer & Winter langsung tampak cerah natural."
  },
  {
    id: "prod-lp-3",
    brand: "Wardah",
    name: "Glasting Liquid Lip",
    category: "Lip Product",
    shade_name: "04 Rosewood Rave / 05 Glazing Berry",
    shade_hex: "#A83B5E",
    undertone: "Cool",
    season_families: "Winter,Summer",
    skin_types: "Berminyak,Kombinasi,Normal",
    finish: "Transferproof Glass Shine",
    price_idr: 92000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Ceramide, Glasscushion Technology",
    why_it_fits: "Halal, transferproof, dan berkilau kaca dengan pigmen berry tegas yang sempurna untuk Winter."
  },
  {
    id: "prod-lp-4",
    brand: "Make Over",
    name: "Powerstay Glazed Lock Lip Pigment",
    category: "Lip Product",
    shade_name: "D08 Spiced / D11 Terracotta",
    shade_hex: "#B84C3B",
    undertone: "Warm",
    season_families: "Autumn",
    skin_types: "Semua Jenis Kulit",
    finish: "24H Glazed Lock",
    price_idr: 149000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Powerglide Film, Vitamin E",
    why_it_fits: "Pigmentasi satu swipe menutup bibir gelap dengan rona brick-terracotta tahan makan minum."
  },
  {
    id: "prod-lp-5",
    brand: "BLP Beauty",
    name: "Lip Bullet Satin",
    category: "Lip Product",
    shade_name: "Pavlova / Peach Melba",
    shade_hex: "#EB8272",
    undertone: "Warm",
    season_families: "Spring",
    skin_types: "Kering,Sensitif,Normal",
    finish: "Creamy Satin",
    price_idr: 139000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Shea Butter, Jojoba Oil, Vitamin E",
    why_it_fits: "Kaya shea butter yang menghaluskan bibir kering dengan warna coral-peach segar untuk Spring."
  },
  {
    id: "prod-lp-6",
    brand: "Maybelline",
    name: "SuperStay Vinyl Ink",
    category: "Lip Product",
    shade_name: "50 Wicked (True Ruby Red)",
    shade_hex: "#C91C3B",
    undertone: "Cool",
    season_families: "Winter",
    skin_types: "Semua Jenis Kulit",
    finish: "Vinyl High-Shine Longwear",
    price_idr: 139000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Color Lock Formula, Vitamin E, Aloe",
    why_it_fits: "Merah ruby sejati berdasar biru yang membuat wajah Bright & Cool Winter langsung standout 16 jam."
  },
  {
    id: "prod-lp-7",
    brand: "Charlotte Tilbury",
    name: "Matte Revolution Lipstick",
    category: "Lip Product",
    shade_name: "Walk of No Shame (Warm Berry Russet)",
    shade_hex: "#9B3D43",
    undertone: "Neutral",
    season_families: "Autumn,Winter",
    skin_types: "Kering,Normal,Kombinasi",
    finish: "Cashmere Luminous Matte",
    price_idr: 580000,
    budget_tier: "High-End",
    key_ingredients: "Lipstick Tree Extract, Orchid Extract",
    why_it_fits: "Matte lembut yang tidak membuat bibir kering, memancarkan aura mewah Deep Autumn & Deep Winter."
  },
  {
    id: "prod-lp-8",
    brand: "Luxcrime",
    name: "Ultra Light Lip Stain",
    category: "Lip Product",
    shade_name: "Apricot / Flamingo",
    shade_hex: "#EE7A74",
    undertone: "Warm",
    season_families: "Spring",
    skin_types: "Berminyak,Kombinasi,Sensitif",
    finish: "Weightless Water Stain",
    price_idr: 109000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Jojoba Oil, Macadamia Oil, Glycerin",
    why_it_fits: "Ringan seperti air dengan rona coral cerah yang menonjolkan kesegaran Light & Warm Spring."
  },

  // Eyeshadow
  {
    id: "prod-ey-1",
    brand: "ESQA",
    name: "Goddess Eyeshadow Palette",
    category: "Eyeshadow",
    shade_name: "Peach (9-Pan Warm Coral & Gold)",
    shade_hex: "#E8A284",
    undertone: "Warm",
    season_families: "Spring,Autumn",
    skin_types: "Semua Jenis Kulit",
    finish: "Matte, Satin & Pearl Shimmer",
    price_idr: 195000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Halal Vegan Silky Talc-Free Pigments",
    why_it_fits: "Palet serbaguna dengan perpaduan peach, champagne, dan caramel yang mudah dibaurkan untuk pemula."
  },
  {
    id: "prod-ey-2",
    brand: "Rom&nd",
    name: "Better Than Palette",
    category: "Eyeshadow",
    shade_name: "06 Peony Nude Garden (Cool Pink & Mauve)",
    shade_hex: "#CFA6BA",
    undertone: "Cool",
    season_families: "Summer,Winter",
    skin_types: "Semua Jenis Kulit",
    finish: "Soft Matte & Crystal Glitter",
    price_idr: 295000,
    budget_tier: "Mid-Range",
    key_ingredients: "Ultra-Fine K-Beauty Matte Binder",
    why_it_fits: "10 warna sejuk bebas oranye yang dirancang khusus bagi Light Summer, Cool Summer, dan Bright Winter."
  },
  {
    id: "prod-ey-3",
    brand: "Judydoll",
    name: "Play Color All-In-One Palette",
    category: "Eyeshadow",
    shade_name: "#26 Wood Rose / Cool Ash Taupe",
    shade_hex: "#A88B92",
    undertone: "Neutral",
    season_families: "Summer,Autumn",
    skin_types: "Berminyak,Kombinasi,Normal",
    finish: "Matte & Fine Shimmer",
    price_idr: 165000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Long-Wear Sebum Resistant Pigment",
    why_it_fits: "Palet ringkas dengan gradasi muted rose dan taupe yang tidak mudah creasing pada kelopak berminyak."
  },
  {
    id: "prod-ey-4",
    brand: "Charlotte Tilbury",
    name: "Luxury Palette Quad",
    category: "Eyeshadow",
    shade_name: "Pillow Talk Dreams / Golden Goddess",
    shade_hex: "#B57B5A",
    undertone: "Warm",
    season_families: "Autumn,Spring",
    skin_types: "Kering,Normal,Sensitif",
    finish: "Velvet Matte & Metallic Pop",
    price_idr: 880000,
    budget_tier: "High-End",
    key_ingredients: "Glossy Ester Pigments, Fine Mica",
    why_it_fits: "Empat warna terkurasi dengan kilau bronze-champagne halus yang ramah untuk mata sensitif."
  },

  // Complexion & Powder
  {
    id: "prod-pw-1",
    brand: "Luxcrime",
    name: "Blur & Cover Two Way Cake",
    category: "Complexion & Powder",
    shade_name: "Buttercream / Custard (Warm-Neutral)",
    shade_hex: "#E6C7A6",
    undertone: "Warm",
    season_families: "Spring,Autumn",
    skin_types: "Berminyak,Kombinasi",
    finish: "Silk Velvet Matte",
    price_idr: 129000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "UV Protection, Vitamin E, Oil Control",
    why_it_fits: "Efek filter instan untuk kulit berminyak dan kombinasi, menjaga warna makeup tetap cerah tanpa kusam."
  },
  {
    id: "prod-pw-2",
    brand: "Somethinc",
    name: "Hooman Under Control HD Blur Loose Powder",
    category: "Complexion & Powder",
    shade_name: "Translucent / Cool Porcelain",
    shade_hex: "#F4ECE6",
    undertone: "All",
    season_families: "Spring,Summer,Autumn,Winter",
    skin_types: "Berminyak,Kombinasi,Sensitif",
    finish: "Airbrush Translucent Matte",
    price_idr: 129000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Nano-Smooth Silica, Non-Comedogenic",
    why_it_fits: "Mengunci base tanpa mengubah undertone personal color asli, bebas flashback saat foto."
  },
  {
    id: "prod-pw-3",
    brand: "Rose All Day",
    name: "Lightweight Silk Hydrating Powder",
    category: "Complexion & Powder",
    shade_name: "Light / Medium Neutral",
    shade_hex: "#EBD5C5",
    undertone: "Neutral",
    season_families: "Spring,Summer,Autumn,Winter",
    skin_types: "Kering,Normal,Sensitif",
    finish: "Natural Luminous Satin",
    price_idr: 145000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Squalane, Niacinamide, Vitamin E",
    why_it_fits: "Tidak menarik kelembapan kulit kering sehingga tampilan glass skin tetap halus sepanjang hari."
  },

  // Highlighter & Contour
  {
    id: "prod-hl-1",
    brand: "ESQA",
    name: "Intense Highlighter",
    category: "Highlighter & Contour",
    shade_name: "Mykonos (Warm Champagne Gold)",
    shade_hex: "#F2D59B",
    undertone: "Warm",
    season_families: "Spring,Autumn",
    skin_types: "Semua Jenis Kulit",
    finish: "Lit-From-Within Glow",
    price_idr: 125000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "Micro-Pearl Pigments, Vegan Formula",
    why_it_fits: "Kilau champagne keemasan tanpa partikel glitter kasar, ideal bagi kulit Spring dan Autumn."
  },
  {
    id: "prod-hl-2",
    brand: "Judydoll",
    name: "Highlight & Contour 4-in-1 Palette",
    category: "Highlighter & Contour",
    shade_name: "01 Waves (Cool Ash Contour + Pearl)",
    shade_hex: "#ACA3A6",
    undertone: "Cool",
    season_families: "Summer,Winter",
    skin_types: "Berminyak,Kombinasi,Normal",
    finish: "Matte Sculpt & Pearl Glow",
    price_idr: 155000,
    budget_tier: "Drugstore & Lokal",
    key_ingredients: "True-Shadow Ash Mineral Pigment",
    why_it_fits: "Bayangan kontur abu-taupe sejati tanpa warna merah/oranye — wajib punya untuk Summer & Winter."
  },
  {
    id: "prod-hl-3",
    brand: "Rare Beauty",
    name: "Positive Light Silky Touch Highlighter",
    category: "Highlighter & Contour",
    shade_name: "Enlighten (Cool Champagne Pearl)",
    shade_hex: "#F4ECE8",
    undertone: "Cool",
    season_families: "Winter,Summer",
    skin_types: "Kering,Normal,Kombinasi",
    finish: "Glass Pearl Sheen",
    price_idr: 440000,
    budget_tier: "Mid-Range",
    key_ingredients: "Ultra-Fine Glass Pearls, Smooth Silicone-Free",
    why_it_fits: "Memberikan pantulan cahaya kristal dingin yang menyatu mulus pada kulit sejuk."
  },
  {
    id: "prod-hl-4",
    brand: "Rare Beauty",
    name: "Warm Wishes Effortless Bronzer Stick",
    category: "Highlighter & Contour",
    shade_name: "Happy Sol / Always Sunny",
    shade_hex: "#B57D58",
    undertone: "Warm",
    season_families: "Autumn,Spring",
    skin_types: "Kering,Normal,Sensitif",
    finish: "Creamy Second-Skin",
    price_idr: 460000,
    budget_tier: "Mid-Range",
    key_ingredients: "Lotus, Gardenia, Water Lily Botanicals",
    why_it_fits: "Sangat mudah dibaurkan untuk memberi dimensi sun-kissed hangat pada kulit kering hingga normal."
  }
];

export const OUTFIT_RECOMMENDATIONS = [
  // Light Spring
  {
    id: "out-ls-1",
    season_id: "light-spring",
    title: "Apricot Breeze Casual",
    occasion: "Casual Harian",
    body_harmony: "Proporsi Petite & Elongating",
    color_formula: "Pastel Hangat + Ivory Monokrom",
    palette: ["#FAF3E8", "#F7B79D", "#DFCBB5", "#E8C68D"],
    pieces: [
      { slot: "Atasan", item: "Cropped Ribbed Cardigan", colorName: "Warm Peach", hex: "#F7B79D", fabric: "Katun Rajut Ringan" },
      { slot: "Bawahan", item: "High-Waist Wide Trousers", colorName: "Warm Ivory", hex: "#FAF3E8", fabric: "Linen Blend" },
      { slot: "Sepatu", item: "Pointed Ballet Flats", colorName: "Oatmeal Beige", hex: "#DFCBB5", fabric: "Soft Leather" },
      { slot: "Tas & Aksesori", item: "Mini Shoulder Bag + Anting Champagne Gold", colorName: "Light Gold", hex: "#E8C68D", fabric: "Pebbled Leather" }
    ],
    styling_tip: "Potongan high-waist ivory yang senada dengan sepatu oatmeal menciptakan garis kaki lebih jenjang tanpa memutus proporsi tubuh."
  },
  {
    id: "out-ls-2",
    season_id: "light-spring",
    title: "Mint Tailored Studio",
    occasion: "Office & Kampus",
    body_harmony: "Balanced & Structured",
    color_formula: "Neutral Base + Fresh Mint Accent",
    palette: ["#98DEC5", "#FAF3E8", "#C8A47E", "#F28B82"],
    pieces: [
      { slot: "Outerwear", item: "Relaxed Single-Breasted Blazer", colorName: "Fresh Mint", hex: "#98DEC5", fabric: "Crepe Ringan" },
      { slot: "Atasan", item: "Silk Camisole Inner", colorName: "Warm Ivory", hex: "#FAF3E8", fabric: "Satin Matte" },
      { slot: "Bawahan", item: "Straight Tailored Pants", colorName: "Soft Camel", hex: "#C8A47E", fabric: "Semi-Wool" },
      { slot: "Sepatu & Tas", item: "Loafers Ivory + Tote Soft Coral Charm", colorName: "Soft Coral", hex: "#F28B82", fabric: "Calfskin" }
    ],
    styling_tip: "Biarkan blazer mint terbuka dengan inner ivory untuk menciptakan efek garis vertikal yang merampingkan tubuh bagian atas."
  },
  {
    id: "out-ls-3",
    season_id: "light-spring",
    title: "Champagne Blossom Dress",
    occasion: "Formal & Kondangan",
    body_harmony: "Tall & Flowing",
    color_formula: "Analogous Pastel Hangat",
    palette: ["#F6E3A1", "#F5A97F", "#FAF3E8", "#E6C78A"],
    pieces: [
      { slot: "Dress", item: "Pleated Midi A-Line Dress", colorName: "Butter Cream", hex: "#F6E3A1", fabric: "Chiffon Sutra" },
      { slot: "Outerwear", item: "Sheer Organza Shawl", colorName: "Apricot Glow", hex: "#F5A97F", fabric: "Organza Halus" },
      { slot: "Sepatu", item: "Strappy Kitten Heels", colorName: "Champagne Gold", hex: "#E6C78A", fabric: "Metallic Satin" },
      { slot: "Tas & Aksesori", item: "Pearl Clutch + Kalung Rose Gold Tipis", colorName: "Warm Ivory", hex: "#FAF3E8", fabric: "Pearl Beaded" }
    ],
    styling_tip: "Hindari aksesori hitam pekat; pilih perhiasan light gold atau mutiara hangat agar seluruh look terlihat bercahaya."
  },

  // Warm Spring
  {
    id: "out-ws-1",
    season_id: "warm-spring",
    title: "Coral Sunlit Weekend",
    occasion: "Casual Harian",
    body_harmony: "Semua Siluet",
    color_formula: "Warm Neutral + Juicy Coral Pop",
    palette: ["#F27457", "#F8EEDB", "#D8B98E", "#B27A4C"],
    pieces: [
      { slot: "Atasan", item: "Relaxed Linen Shirt", colorName: "Juicy Coral", hex: "#F27457", fabric: "100% Linen" },
      { slot: "Bawahan", item: "Tailored Cream Culottes", colorName: "Creamy Vanilla", hex: "#F8EEDB", fabric: "Cotton Twill" },
      { slot: "Sepatu", item: "Woven Leather Sandals", colorName: "Warm Caramel", hex: "#B27A4C", fabric: "Kulit Anyam" },
      { slot: "Tas & Aksesori", item: "Raffia Bucket Bag + Gold Hoops", colorName: "Golden Sand", hex: "#D8B98E", fabric: "Raffia & Brass" }
    ],
    styling_tip: "Tuck-in sebagian kemeja coral (French tuck) untuk mempertegas pinggang dan membuat proporsi kaki terlihat seimbang."
  },
  {
    id: "out-ws-2",
    season_id: "warm-spring",
    title: "Golden Camel Executive",
    occasion: "Office & Kampus",
    body_harmony: "Balanced & Structured",
    color_formula: "Monokromatik Keemasan + Turquoise Pop",
    palette: ["#B27A4C", "#F8EEDB", "#43B7B8", "#6E4B35"],
    pieces: [
      { slot: "Outerwear", item: "Structured Vest / Blazer", colorName: "Warm Caramel", hex: "#B27A4C", fabric: "Structured Twill" },
      { slot: "Atasan", item: "Knit Mock-Neck Top", colorName: "Creamy Vanilla", hex: "#F8EEDB", fabric: "Fine Viscose" },
      { slot: "Bawahan", item: "Wide-Leg Pleated Trousers", colorName: "Milk Chocolate", hex: "#6E4B35", fabric: "Gabardine" },
      { slot: "Tas & Aksesori", item: "Silk Scarf / Mini Bag", colorName: "Warm Turquoise", hex: "#43B7B8", fabric: "Sutra Twill" }
    ],
    styling_tip: "Ganti celana hitam kantor dengan milk chocolate untuk kesan sama profesionalnya namun jauh lebih ramah dengan kulit keemasanmu."
  },
  {
    id: "out-ws-3",
    season_id: "warm-spring",
    title: "Mango Sunset Date",
    occasion: "Date & Brunch",
    body_harmony: "Proporsi Petite & Elongating",
    color_formula: "Triadic Hangat Segar",
    palette: ["#F2B84B", "#EE8C80", "#F8EEDB", "#D4A34C"],
    pieces: [
      { slot: "Dress", item: "Wrap Satin Midi Dress", colorName: "Golden Mango", hex: "#F2B84B", fabric: "Satin Crepe" },
      { slot: "Sepatu", item: "Nude Gold Block Heels", colorName: "Creamy Vanilla", hex: "#F8EEDB", fabric: "Leather" },
      { slot: "Tas", item: "Ruched Clutch Bag", colorName: "Salmon Rose", hex: "#EE8C80", fabric: "Soft Nappa" },
      { slot: "Aksesori", item: "Layered 18K Gold Necklace", colorName: "Yellow Gold", hex: "#D4A34C", fabric: "Gold Plated" }
    ],
    styling_tip: "Potongan V-neck pada wrap dress memberi efek leher lebih jenjang dan langsung menonjolkan kilau undertone hangat di wajah."
  },

  // Bright Spring
  {
    id: "out-bs-1",
    season_id: "bright-spring",
    title: "Cobalt & Crisp Street",
    occasion: "Street & Chic",
    body_harmony: "Semua Siluet",
    color_formula: "High-Contrast Clear Pop",
    palette: ["#2A6FDB", "#FBF8F1", "#1E3050", "#FF5E5B"],
    pieces: [
      { slot: "Atasan", item: "Oversized Poplin Shirt", colorName: "Crisp Ivory", hex: "#FBF8F1", fabric: "Cotton Poplin" },
      { slot: "Outerwear", item: "Cropped Knit Vest", colorName: "Cobalt Warm", hex: "#2A6FDB", fabric: "Combed Cotton" },
      { slot: "Bawahan", item: "Clean Straight Tailored Denim", colorName: "Clear Navy", hex: "#1E3050", fabric: "Dark Indigo Denim" },
      { slot: "Tas & Sepatu", item: "Mini Crossbody + White Sneakers", colorName: "Electric Coral", hex: "#FF5E5B", fabric: "Smooth Leather" }
    ],
    styling_tip: "Bright Spring terlihat paling keren saat memakai kontras bersih (terang vs gelap jernih) ditambah satu titik warna cerah."
  },
  {
    id: "out-bs-2",
    season_id: "bright-spring",
    title: "Emerald Smart Power",
    occasion: "Office & Kampus",
    body_harmony: "Balanced & Structured",
    color_formula: "Jewel Accent + Crisp Neutral",
    palette: ["#16A36E", "#FBF8F1", "#2C221E", "#E8C568"],
    pieces: [
      { slot: "Outerwear", item: "Sharp Lapel Blazer", colorName: "Emerald Spring", hex: "#16A36E", fabric: "Stretch Crepe" },
      { slot: "Atasan", item: "Boat-Neck Fitted Top", colorName: "Crisp Ivory", hex: "#FBF8F1", fabric: "Modal Jersey" },
      { slot: "Bawahan", item: "Cigarette Ankle Pants", colorName: "Espresso Ink", hex: "#2C221E", fabric: "Structured Suiting" },
      { slot: "Sepatu & Aksesori", item: "Pointed Slingback + Polished Gold Studs", colorName: "Polished Gold", hex: "#E8C568", fabric: "Patent Leather" }
    ],
    styling_tip: "Pilih kain yang punya permukaan halus dan bersih (bukan linen terlalu kusut) untuk memaksimalkan kejernihan Bright Spring."
  },
  {
    id: "out-bs-3",
    season_id: "bright-spring",
    title: "Poppy Couture Night",
    occasion: "Formal & Kondangan",
    body_harmony: "Tall & Flowing",
    color_formula: "Statement Monochrome",
    palette: ["#E63946", "#FBF8F1", "#F2C96B", "#2C221E"],
    pieces: [
      { slot: "Dress", item: "Draped Column Midi Dress", colorName: "Poppy Red", hex: "#E63946", fabric: "Heavy Silk Satin" },
      { slot: "Sepatu", item: "Metallic Strappy Sandals", colorName: "Bright Gold", hex: "#F2C96B", fabric: "Metallic Leather" },
      { slot: "Tas", item: "Structured Box Clutch", colorName: "Crisp Ivory", hex: "#FBF8F1", fabric: "Satin Acrylic" },
      { slot: "Aksesori", item: "Crystal & Gold Drop Earrings", colorName: "Gold Crystal", hex: "#F2C96B", fabric: "Vermeil" }
    ],
    styling_tip: "Siluet column lurus memanjangkan figur tubuh sekaligus memberi panggung penuh pada warna Poppy Red yang jernih."
  },

  // Light Summer
  {
    id: "out-lsu-1",
    season_id: "light-summer",
    title: "Powder Blue Cloud",
    occasion: "Casual Harian",
    body_harmony: "Proporsi Petite & Elongating",
    color_formula: "Airy Cool Pastel",
    palette: ["#A6C8E8", "#F7F8FA", "#D5D9E0", "#E8A6BD"],
    pieces: [
      { slot: "Atasan", item: "Soft Knit Cardigan", colorName: "Powder Blue", hex: "#A6C8E8", fabric: "Cashmere Blend" },
      { slot: "Bawahan", item: "High-Rise Wide Jeans / Pants", colorName: "Soft Milk White", hex: "#F7F8FA", fabric: "Soft Denim" },
      { slot: "Sepatu", item: "Minimalist Sneakers", colorName: "Dove Pearl Grey", hex: "#D5D9E0", fabric: "Suede & Mesh" },
      { slot: "Tas & Aksesori", item: "Hobo Bag + Anting Mutiara Silver", colorName: "Rose Petal", hex: "#E8A6BD", fabric: "Soft Leather" }
    ],
    styling_tip: "Kombinasi warna ringan dari atas ke bawah menjaga aliran visual tetap lembut tanpa memotong tinggi badan."
  },
  {
    id: "out-lsu-2",
    season_id: "light-summer",
    title: "Pearl Grey Minimalist",
    occasion: "Office & Kampus",
    body_harmony: "Balanced & Structured",
    color_formula: "Cool Monochrome + Lavender Hint",
    palette: ["#D5D9E0", "#F7F8FA", "#4D5F7D", "#C4B4DF"],
    pieces: [
      { slot: "Outerwear", item: "Tailored Double-Breasted Blazer", colorName: "Dove Pearl Grey", hex: "#D5D9E0", fabric: "Fine Wool Blend" },
      { slot: "Atasan", item: "Pleated Chiffon Blouse", colorName: "Soft Lavender", hex: "#C4B4DF", fabric: "Chiffon" },
      { slot: "Bawahan", item: "Ankle-Length Straight Trousers", colorName: "Soft Slate Navy", hex: "#4D5F7D", fabric: "Suiting Twill" },
      { slot: "Sepatu & Tas", item: "Silver Buckle Loafers + Milk White Tote", colorName: "Soft Milk White", hex: "#F7F8FA", fabric: "Leather" }
    ],
    styling_tip: "Soft slate navy jauh lebih harmonis daripada hitam pekat untuk tampilan kantor Light Summer yang segar."
  },
  {
    id: "out-lsu-3",
    season_id: "light-summer",
    title: "Rosewater Garden Party",
    occasion: "Date & Brunch",
    body_harmony: "Tall & Flowing",
    color_formula: "Romantic Analogous Cool",
    palette: ["#F0C2D1", "#C4B4DF", "#F7F8FA", "#D6DCE6"],
    pieces: [
      { slot: "Dress", item: "Tiered Midi Chiffon Dress", colorName: "Blush Pink", hex: "#F0C2D1", fabric: "Silk Georgette" },
      { slot: "Outerwear", item: "Cropped Bolero Knit", colorName: "Soft Milk White", hex: "#F7F8FA", fabric: "Fine Knit" },
      { slot: "Sepatu", item: "Silver Satin Slingback", colorName: "Silver Pearl", hex: "#D6DCE6", fabric: "Satin" },
      { slot: "Tas & Aksesori", item: "Mini Quilted Bag + White Gold Studs", colorName: "Soft Lavender", hex: "#C4B4DF", fabric: "Lambskin" }
    ],
    styling_tip: "Pilih kain yang ringan dan flowy seperti chiffon atau silk untuk menggemakan kelembutan palet Light Summer."
  },

  // Cool Summer
  {
    id: "out-csu-1",
    season_id: "cool-summer",
    title: "Slate & Roseberry Smart",
    occasion: "Office & Kampus",
    body_harmony: "Balanced & Structured",
    color_formula: "Cool Neutral + Berry Accent",
    palette: ["#5C80A8", "#F3F5F8", "#2F3A4D", "#C95D82"],
    pieces: [
      { slot: "Atasan", item: "Crisp Striped Poplin Shirt", colorName: "Slate Blue", hex: "#5C80A8", fabric: "Cotton Poplin" },
      { slot: "Bawahan", item: "Tailored High-Waist Trousers", colorName: "Cool Charcoal Navy", hex: "#2F3A4D", fabric: "Tropical Wool" },
      { slot: "Sepatu", item: "Pointed Loafers", colorName: "Silver Mist", hex: "#C4CAD3", fabric: "Leather" },
      { slot: "Tas & Aksesori", item: "Structured Top-Handle Bag + Silver Watch", colorName: "Cool Roseberry", hex: "#C95D82", fabric: "Saffiano" }
    ],
    styling_tip: "Sentuhan tas warna cool roseberry menghidupkan setelan biru-charcoal tanpa terlihat berlebihan."
  },
  {
    id: "out-csu-2",
    season_id: "cool-summer",
    title: "Denim Indigo Effortless",
    occasion: "Casual Harian",
    body_harmony: "Semua Siluet",
    color_formula: "Cool Blue Tonal Layering",
    palette: ["#455E8A", "#DE8CAA", "#F3F5F8", "#C4CAD3"],
    pieces: [
      { slot: "Atasan", item: "Boat-Neck Cotton Knit", colorName: "Cool Peony", hex: "#DE8CAA", fabric: "Fine Cotton" },
      { slot: "Bawahan", item: "Relaxed Straight Denim", colorName: "Denim Indigo", hex: "#455E8A", fabric: "Cool-Wash Denim" },
      { slot: "Outerwear", item: "Light Trench / Overshirt", colorName: "Silver Mist", hex: "#C4CAD3", fabric: "Cotton Blend" },
      { slot: "Sepatu & Aksesori", item: "Cool White Sneakers + Silver Hoops", colorName: "Cool Off-White", hex: "#F3F5F8", fabric: "Leather" }
    ],
    styling_tip: "Pastikan warna denim tidak memiliki wash kekuningan; pilih cool indigo atau blue-grey wash."
  },
  {
    id: "out-csu-3",
    season_id: "cool-summer",
    title: "Orchid Velvet Soiree",
    occasion: "Formal & Kondangan",
    body_harmony: "Tall & Flowing",
    color_formula: "Monokromatik Berry Mewah",
    palette: ["#B07AA8", "#B9446C", "#C4CAD3", "#2F3A4D"],
    pieces: [
      { slot: "Dress", item: "Bias-Cut Satin Midi Dress", colorName: "Orchid Mauve", hex: "#B07AA8", fabric: "Duchess Satin" },
      { slot: "Sepatu", item: "Metallic Silver Strappy Heels", colorName: "Sterling Silver", hex: "#C4CAD3", fabric: "Metallic Calfskin" },
      { slot: "Tas", item: "Velvet Envelope Clutch", colorName: "Raspberry Mist", hex: "#B9446C", fabric: "Silk Velvet" },
      { slot: "Aksesori", item: "Platinum Tennis Bracelet & Drop Earrings", colorName: "Silver Crystal", hex: "#E2E6EE", fabric: "Sterling Silver" }
    ],
    styling_tip: "Bias-cut satin mengikuti lekuk tubuh secara natural dan kilau sejuknya memantulkan rona cerah ke wajah."
  },

  // Soft Summer
  {
    id: "out-ssu-1",
    season_id: "soft-summer",
    title: "Sage & Greige Quiet Luxury",
    occasion: "Office & Kampus",
    body_harmony: "Balanced & Structured",
    color_formula: "Muted Earth-Cool Harmony",
    palette: ["#8FA89B", "#F2EFEF", "#8C8080", "#C48A95"],
    pieces: [
      { slot: "Outerwear", item: "Unstructured Linen-Blend Blazer", colorName: "Sage Mist", hex: "#8FA89B", fabric: "Linen Viscose" },
      { slot: "Atasan", item: "Soft Drape Blouse", colorName: "Soft Alabaster", hex: "#F2EFEF", fabric: "Tencel" },
      { slot: "Bawahan", item: "Wide Pleated Pants", colorName: "Mushroom Taupe", hex: "#8C8080", fabric: "Matte Crepe" },
      { slot: "Tas & Sepatu", item: "Suede Loafers + Dusty Rose Mini Bag", colorName: "Dusty Rose", hex: "#C48A95", fabric: "Soft Suede" }
    ],
    styling_tip: "Tekstur matte lembut seperti suede, tencel, dan linen sangat menyatu dengan estetika Soft Summer."
  },
  {
    id: "out-ssu-2",
    season_id: "soft-summer",
    title: "Chambray & Dusty Rose",
    occasion: "Casual Harian",
    body_harmony: "Semua Siluet",
    color_formula: "Low-Contrast Soft Tonal",
    palette: ["#768DA3", "#D4A5AD", "#BEB8B7", "#4B4D54"],
    pieces: [
      { slot: "Atasan", item: "Relaxed Chambray Shirt", colorName: "Slate Chambray", hex: "#768DA3", fabric: "Soft Tencel Denim" },
      { slot: "Inner", item: "Fitted Rib Tank", colorName: "Antique Pink", hex: "#D4A5AD", fabric: "Ribbed Modal" },
      { slot: "Bawahan", item: "Soft Straight Pants", colorName: "Soft Charcoal", hex: "#4B4D54", fabric: "Cotton Twill" },
      { slot: "Sepatu & Tas", item: "Greige Sneakers + Brushed Silver Jewelry", colorName: "Greige Mist", hex: "#BEB8B7", fabric: "Suede" }
    ],
    styling_tip: "Hindari perbedaan gelap-terang yang ekstrem antara atasan dan bawahan; jaga transisi warna tetap halus."
  },
  {
    id: "out-ssu-3",
    season_id: "soft-summer",
    title: "Smoky Mauve Romantic",
    occasion: "Date & Brunch",
    body_harmony: "Proporsi Petite & Elongating",
    color_formula: "Monokromatik Smoky Mauve",
    palette: ["#9E7E8F", "#C48A95", "#F2EFEF", "#BEB8B7"],
    pieces: [
      { slot: "Dress", item: "Draped Midi Wrap Dress", colorName: "Smoky Mauve", hex: "#9E7E8F", fabric: "Matte Jersey" },
      { slot: "Sepatu", item: "Suede Pointed Mules", colorName: "Greige Mist", hex: "#BEB8B7", fabric: "Micro-Suede" },
      { slot: "Tas", item: "Soft Slouchy Clutch", colorName: "Dusty Rose", hex: "#C48A95", fabric: "Soft Leather" },
      { slot: "Aksesori", item: "Brushed Rose-Silver Pendant", colorName: "Soft Rose Gold", hex: "#D4B3B0", fabric: "Brushed Metal" }
    ],
    styling_tip: "Tampilan satu warna smoky mauve dari bahu hingga lutut memberi efek tubuh lebih ramping dan tinggi."
  },

  // Soft Autumn
  {
    id: "out-sa-1",
    season_id: "soft-autumn",
    title: "Oatmeal & Sage Effortless",
    occasion: "Casual Harian",
    body_harmony: "Semua Siluet",
    color_formula: "Muted Warm Neutrals + Sage",
    palette: ["#8B9A7B", "#F2E9DC", "#CDBAA2", "#C67B5C"],
    pieces: [
      { slot: "Outerwear", item: "Oversized Utility Overshirt", colorName: "Warm Sage", hex: "#8B9A7B", fabric: "Washed Cotton" },
      { slot: "Atasan", item: "Knit Scoop-Neck Tee", colorName: "Warm Oat Cream", hex: "#F2E9DC", fabric: "Organic Cotton" },
      { slot: "Bawahan", item: "Relaxed Linen Trousers", colorName: "Latte Sand", hex: "#CDBAA2", fabric: "Linen Blend" },
      { slot: "Tas & Sepatu", item: "Suede Sneakers + Terracotta Crossbody", colorName: "Muted Terracotta", hex: "#C67B5C", fabric: "Suede Leather" }
    ],
    styling_tip: "Layering oat cream dan latte sand menciptakan fondasi quiet luxury yang cocok di hampir semua kesempatan."
  },
  {
    id: "out-sa-2",
    season_id: "soft-autumn",
    title: "Latte Suiting Chic",
    occasion: "Office & Kampus",
    body_harmony: "Balanced & Structured",
    color_formula: "Monokromatik Latte & Espresso",
    palette: ["#CDBAA2", "#F2E9DC", "#59473B", "#CCA35B"],
    pieces: [
      { slot: "Outerwear", item: "Relaxed Tailored Blazer", colorName: "Latte Sand", hex: "#CDBAA2", fabric: "Matte Wool Blend" },
      { slot: "Atasan", item: "Silk Satin Shell Top", colorName: "Warm Oat Cream", hex: "#F2E9DC", fabric: "Matte Silk" },
      { slot: "Bawahan", item: "High-Waist Wide Pants", colorName: "Soft Espresso", hex: "#59473B", fabric: "Crepe Suiting" },
      { slot: "Sepatu & Aksesori", item: "Espresso Loafers + Brushed Gold Earrings", colorName: "Antique Gold", hex: "#CCA35B", fabric: "Brushed Brass" }
    ],
    styling_tip: "Gunakan ikat pinggang soft espresso tipis agar garis pinggang terdefinisi rapi pada setelan longgar."
  },
  {
    id: "out-sa-3",
    season_id: "soft-autumn",
    title: "Terracotta Silk Evening",
    occasion: "Formal & Kondangan",
    body_harmony: "Tall & Flowing",
    color_formula: "Warm Muted Statement",
    palette: ["#C67B5C", "#F2E9DC", "#968270", "#D1A666"],
    pieces: [
      { slot: "Dress", item: "Cowl-Neck Slip Midi Dress", colorName: "Muted Terracotta", hex: "#C67B5C", fabric: "Washed Silk" },
      { slot: "Outerwear", item: "Lightweight Knit Wrap", colorName: "Warm Oat Cream", hex: "#F2E9DC", fabric: "Cashmere Gauze" },
      { slot: "Sepatu", item: "Strappy Suede Heels", colorName: "Warm Taupe", hex: "#968270", fabric: "Suede" },
      { slot: "Aksesori", item: "Hammered Gold Cuff & Clutch", colorName: "Brushed Gold", hex: "#D1A666", fabric: "Matte Gold" }
    ],
    styling_tip: "Logam emas bertekstur matte/hammered terlihat jauh lebih mewah pada Soft Autumn dibanding emas mengilap berlebihan."
  },

  // Warm Autumn
  {
    id: "out-wa-1",
    season_id: "warm-autumn",
    title: "Olive & Camel Safari Chic",
    occasion: "Casual Harian",
    body_harmony: "Balanced & Structured",
    color_formula: "Earthy Analogous Kaya",
    palette: ["#7A8239", "#EFE4D0", "#B98A56", "#7C4E32"],
    pieces: [
      { slot: "Atasan", item: "Fitted Ribbed Polo Knit", colorName: "Warm Ecru", hex: "#EFE4D0", fabric: "Cotton Knit" },
      { slot: "Outerwear", item: "Belted Safari Jacket", colorName: "Olive Gold", hex: "#7A8239", fabric: "Heavy Cotton Twill" },
      { slot: "Bawahan", item: "Tailored Wide Pants", colorName: "Rich Camel", hex: "#B98A56", fabric: "Linen Gabardine" },
      { slot: "Sepatu & Tas", item: "Leather Loafers + Saddle Bag", colorName: "Roasted Chestnut", hex: "#7C4E32", fabric: "Full-Grain Leather" }
    ],
    styling_tip: "Aksen ikat pinggang pada jaket safari membentuk siluet jam pasir alami sekaligus menyatukan palet olive dan camel."
  },
  {
    id: "out-wa-2",
    season_id: "warm-autumn",
    title: "Terracotta Studio Power",
    occasion: "Office & Kampus",
    body_harmony: "Proporsi Petite & Elongating",
    color_formula: "Rich Warm Contrast",
    palette: ["#BF5B3B", "#EFE4D0", "#3F2A1E", "#CFA036"],
    pieces: [
      { slot: "Atasan", item: "Draped Collar Blouse", colorName: "Burnt Terracotta", hex: "#BF5B3B", fabric: "Crepe Viscose" },
      { slot: "Bawahan", item: "High-Rise Straight Trousers", colorName: "Dark Chocolate", hex: "#3F2A1E", fabric: "Stretch Suiting" },
      { slot: "Sepatu", item: "Pointed Block Heels", colorName: "Dark Chocolate", hex: "#3F2A1E", fabric: "Leather" },
      { slot: "Tas & Aksesori", item: "Structured Tote + Gold Chunky Hoops", colorName: "Honey Mustard", hex: "#CFA036", fabric: "Gold Plated" }
    ],
    styling_tip: "Menyamakan warna celana dan sepatu dark chocolate membuat kaki terlihat jauh lebih panjang."
  },
  {
    id: "out-wa-3",
    season_id: "warm-autumn",
    title: "Peacock & Gold Festive",
    occasion: "Formal & Kondangan",
    body_harmony: "Tall & Flowing",
    color_formula: "Warm Complementary Jewel",
    palette: ["#2A7273", "#CFA036", "#3F2A1E", "#C98542"],
    pieces: [
      { slot: "Dress", item: "Flowing Satin / Kebaya Modern", colorName: "Deep Peacock Teal", hex: "#2A7273", fabric: "Silk Jacquard" },
      { slot: "Sepatu", item: "Bronze Metallic Heels", colorName: "Warm Amber", hex: "#C98542", fabric: "Metallic Leather" },
      { slot: "Tas", item: "Gold Beaded Clutch", colorName: "Honey Mustard", hex: "#CFA036", fabric: "Beaded Silk" },
      { slot: "Aksesori", item: "Statement Yellow Gold Earrings", colorName: "Rich Gold", hex: "#D4A136", fabric: "18K Gold Tone" }
    ],
    styling_tip: "Peacock teal yang hangat sangat kontras secara elegan dengan kulit Warm Autumn, memunculkan efek wajah glowing."
  },

  // Deep Autumn
  {
    id: "out-da-1",
    season_id: "deep-autumn",
    title: "Forest & Espresso Luxe",
    occasion: "Office & Kampus",
    body_harmony: "Balanced & Structured",
    color_formula: "Deep Warm Tonal",
    palette: ["#244D3A", "#EBE0CE", "#362319", "#B8842E"],
    pieces: [
      { slot: "Outerwear", item: "Tailored Double-Breasted Blazer", colorName: "Deep Forest Green", hex: "#244D3A", fabric: "Structured Wool" },
      { slot: "Atasan", item: "Fine Knit Turtleneck / Mock Neck", colorName: "Warm Parchment", hex: "#EBE0CE", fabric: "Merino Viscose" },
      { slot: "Bawahan", item: "Tailored Wide-Leg Trousers", colorName: "Deep Espresso", hex: "#362319", fabric: "Heavy Crepe" },
      { slot: "Sepatu & Aksesori", item: "Espresso Boots/Loafers + Burnished Gold Belt", colorName: "Antique Ochre", hex: "#B8842E", fabric: "Leather & Brass" }
    ],
    styling_tip: "Deep Autumn sangat bersinar dengan struktur bahan yang kokoh dan warna-warna gelap hangat bernuansa mewah."
  },
  {
    id: "out-da-2",
    season_id: "deep-autumn",
    title: "Mahogany Street Sophisticate",
    occasion: "Street & Chic",
    body_harmony: "Semua Siluet",
    color_formula: "Deep Contrast + Warm Neutral",
    palette: ["#7A2E2A", "#211B18", "#EBE0CE", "#A44A2C"],
    pieces: [
      { slot: "Outerwear", item: "Cropped Faux-Leather Jacket", colorName: "Spiced Mahogany", hex: "#7A2E2A", fabric: "Supple Leather" },
      { slot: "Atasan", item: "Fitted Ribbed Tee", colorName: "Warm Parchment", hex: "#EBE0CE", fabric: "Heavy Cotton" },
      { slot: "Bawahan", item: "Relaxed Straight Trousers", colorName: "Warm Obsidian", hex: "#211B18", fabric: "Cotton Twill" },
      { slot: "Sepatu & Tas", item: "Chunky Loafers + Gold Hardware Crossbody", colorName: "Burnt Sienna", hex: "#A44A2C", fabric: "Leather" }
    ],
    styling_tip: "Jaket cropped mahogany menarik titik pinggang ke atas, menciptakan proporsi kaki 2/3 yang sangat stylish."
  },
  {
    id: "out-da-3",
    season_id: "deep-autumn",
    title: "Velvet Wine Gala",
    occasion: "Formal & Kondangan",
    body_harmony: "Tall & Flowing",
    color_formula: "Opulent Deep Jewel",
    palette: ["#682B41", "#B8842E", "#362319", "#9E362C"],
    pieces: [
      { slot: "Dress", item: "Draped Velvet / Silk Gown", colorName: "Plum Wine Warm", hex: "#682B41", fabric: "Silk Velvet" },
      { slot: "Sepatu", item: "Burnished Gold Strappy Sandals", colorName: "Antique Ochre", hex: "#B8842E", fabric: "Metallic Leather" },
      { slot: "Tas", item: "Hardcase Metallic Clutch", colorName: "Deep Espresso", hex: "#362319", fabric: "Brass & Satin" },
      { slot: "Aksesori", item: "Sculptural Gold Choker / Earrings", colorName: "Burnished Gold", hex: "#C49238", fabric: "Gold Brass" }
    ],
    styling_tip: "Bahan velvet atau silk berat menangkap kedalaman warna Deep Autumn dengan dimensi bayangan yang dramatis."
  },

  // Bright Winter
  {
    id: "out-bw-1",
    season_id: "bright-winter",
    title: "Monochrome + Ruby Pop",
    occasion: "Street & Chic",
    body_harmony: "Proporsi Petite & Elongating",
    color_formula: "High-Contrast Black/White + Accent",
    palette: ["#101114", "#FFFFFF", "#D91E3A", "#D4DAE3"],
    pieces: [
      { slot: "Outerwear", item: "Cropped Tweed / Boucle Jacket", colorName: "Jet Black", hex: "#101114", fabric: "Crisp Tweed" },
      { slot: "Atasan", item: "Optic White Fitted Tee", colorName: "Pure Optic White", hex: "#FFFFFF", fabric: "Mercerized Cotton" },
      { slot: "Bawahan", item: "High-Waist Tailored Pants", colorName: "Jet Black", hex: "#101114", fabric: "Structured Crepe" },
      { slot: "Tas & Aksesori", item: "Mini Bag Ruby Red + Silver Chain", colorName: "True Ruby Red", hex: "#D91E3A", fabric: "Patent Leather" }
    ],
    styling_tip: "Kontras hitam-putih murni adalah kekuatan super Bright Winter; tambahkan satu aksesori Ruby Red untuk focal point instan."
  },
  {
    id: "out-bw-2",
    season_id: "bright-winter",
    title: "Electric Cobalt Executive",
    occasion: "Office & Kampus",
    body_harmony: "Balanced & Structured",
    color_formula: "Crisp Jewel Statement",
    palette: ["#1456D1", "#FFFFFF", "#142038", "#D4DAE3"],
    pieces: [
      { slot: "Outerwear", item: "Sharp Shoulder Blazer", colorName: "Electric Cobalt", hex: "#1456D1", fabric: "Structured Crepe" },
      { slot: "Atasan", item: "Crisp Button-Down Shirt", colorName: "Pure Optic White", hex: "#FFFFFF", fabric: "Cotton Poplin" },
      { slot: "Bawahan", item: "Slim Tapered Trousers", colorName: "Midnight Navy", hex: "#142038", fabric: "Fine Wool" },
      { slot: "Sepatu & Aksesori", item: "Black Pointed Heels + Silver Watch", colorName: "Icy Silver", hex: "#D4DAE3", fabric: "Stainless Steel" }
    ],
    styling_tip: "Garis bahu blazer yang tegas menyeimbangkan ketajaman warna Electric Cobalt dan menciptakan siluet profesional."
  },
  {
    id: "out-bw-3",
    season_id: "bright-winter",
    title: "Emerald Crystal Evening",
    occasion: "Formal & Kondangan",
    body_harmony: "Tall & Flowing",
    color_formula: "Clear Jewel + Diamond Silver",
    palette: ["#00996B", "#D4DAE3", "#101114", "#F2C6DE"],
    pieces: [
      { slot: "Dress", item: "Asymmetric Satin Midi Dress", colorName: "Bright Emerald", hex: "#00996B", fabric: "Liquid Satin" },
      { slot: "Sepatu", item: "Crystal Embellished Heels", colorName: "Icy Silver", hex: "#D4DAE3", fabric: "Silver Leather" },
      { slot: "Tas", item: "Mirror Silver Clutch", colorName: "Icy Silver", hex: "#D4DAE3", fabric: "Metallic" },
      { slot: "Aksesori", item: "Crystal Linear Drop Earrings", colorName: "Diamond Silver", hex: "#EEF2F8", fabric: "Rhodium Crystal" }
    ],
    styling_tip: "Potongan asimetris di bahu atau hemline menambah dinamika modern yang cocok dengan energi Bright Winter."
  },

  // Cool Winter
  {
    id: "out-cw-1",
    season_id: "cool-winter",
    title: "Glacier Blue & Ink Chic",
    occasion: "Office & Kampus",
    body_harmony: "Balanced & Structured",
    color_formula: "Icy Light + Deep Cool Contrast",
    palette: ["#CBE3F7", "#17233B", "#FCFDFF", "#8B95A5"],
    pieces: [
      { slot: "Atasan", item: "Crisp Tailored Shirt", colorName: "Icy Glacier Blue", hex: "#CBE3F7", fabric: "High-Count Poplin" },
      { slot: "Bawahan", item: "High-Waist Pleated Trousers", colorName: "Ink Navy", hex: "#17233B", fabric: "Fine Suiting" },
      { slot: "Outerwear", item: "Structured Wool Vest/Coat", colorName: "Cool Steel Grey", hex: "#8B95A5", fabric: "Smooth Wool" },
      { slot: "Sepatu & Aksesori", item: "Black Leather Loafers + Silver Studs", colorName: "True Black", hex: "#0E0F12", fabric: "Polished Leather" }
    ],
    styling_tip: "Kemeja icy blue di dekat wajah langsung memantulkan cahaya dingin yang membersihkan rona kulit Cool Winter."
  },
  {
    id: "out-cw-2",
    season_id: "cool-winter",
    title: "Cool Berry Weekend",
    occasion: "Casual Harian",
    body_harmony: "Semua Siluet",
    color_formula: "Crisp White + Magenta Berry",
    palette: ["#A8246D", "#FCFDFF", "#0E0F12", "#C4CAD3"],
    pieces: [
      { slot: "Atasan", item: "Fine Knit Cardigan", colorName: "Magenta Berry", hex: "#A8246D", fabric: "Smooth Viscose" },
      { slot: "Inner", item: "Clean Crewneck Tee", colorName: "Pure Snow White", hex: "#FCFDFF", fabric: "Combed Cotton" },
      { slot: "Bawahan", item: "Straight Black Jeans", colorName: "True Black", hex: "#0E0F12", fabric: "Clean Black Denim" },
      { slot: "Sepatu & Tas", item: "Crisp White Sneakers + Silver Hardware Bag", colorName: "Silver", hex: "#C4CAD3", fabric: "Smooth Leather" }
    ],
    styling_tip: "Tambahkan sedikit inner putih bersih di leher untuk menciptakan bingkai kontras tinggi khas Cool Winter."
  },
  {
    id: "out-cw-3",
    season_id: "cool-winter",
    title: "Sapphire Couture Gala",
    occasion: "Formal & Kondangan",
    body_harmony: "Tall & Flowing",
    color_formula: "Regal Sapphire + Platinum",
    palette: ["#1846A3", "#FCFDFF", "#D4DAE3", "#0E0F12"],
    pieces: [
      { slot: "Dress", item: "Structured Off-Shoulder Gown/Midi", colorName: "Sapphire Royal", hex: "#1846A3", fabric: "Mikado Silk" },
      { slot: "Sepatu", item: "Silver Pointed Slingbacks", colorName: "Platinum Silver", hex: "#D4DAE3", fabric: "Metallic Satin" },
      { slot: "Tas", item: "Crystal Clasp Clutch", colorName: "True Black", hex: "#0E0F12", fabric: "Satin & Crystal" },
      { slot: "Aksesori", item: "White Gold & Sapphire Earrings", colorName: "Platinum", hex: "#E5EAF2", fabric: "White Gold" }
    ],
    styling_tip: "Kain mikado atau satin terstruktur memamerkan warna Sapphire Royal dengan tampilan paling megah."
  },

  // Deep Winter
  {
    id: "out-dw-1",
    season_id: "deep-winter",
    title: "Black Cherry Power Suit",
    occasion: "Office & Kampus",
    body_harmony: "Proporsi Petite & Elongating",
    color_formula: "Deep Monochromatic Drama",
    palette: ["#6B162D", "#0D0D0F", "#F7F8FA", "#333740"],
    pieces: [
      { slot: "Outerwear", item: "Tailored Single-Breasted Blazer", colorName: "Pitch Black", hex: "#0D0D0F", fabric: "Structured Wool" },
      { slot: "Atasan", item: "Silk Satin Blouse", colorName: "Black Cherry", hex: "#6B162D", fabric: "Fluid Silk" },
      { slot: "Bawahan", item: "High-Waist Straight Pants", colorName: "Pitch Black", hex: "#0D0D0F", fabric: "Structured Wool" },
      { slot: "Sepatu & Aksesori", item: "Black Pointed Boots + Silver Pendant", colorName: "Dark Charcoal", hex: "#333740", fabric: "Polished Calfskin" }
    ],
    styling_tip: "Kolom hitam pekat di luar dengan pusat warna Black Cherry menciptakan siluet sangat ramping dan berwibawa."
  },
  {
    id: "out-dw-2",
    season_id: "deep-winter",
    title: "Midnight Teal Urban",
    occasion: "Street & Chic",
    body_harmony: "Semua Siluet",
    color_formula: "Deep Jewel + Crisp White Flash",
    palette: ["#0D5C66", "#0D0D0F", "#F7F8FA", "#333740"],
    pieces: [
      { slot: "Atasan", item: "Mock-Neck Ribbed Top", colorName: "Deep Teal Jewel", hex: "#0D5C66", fabric: "Fine Rib Knit" },
      { slot: "Outerwear", item: "Structured Trench / Moto Jacket", colorName: "Dark Charcoal", hex: "#333740", fabric: "Matte Leather" },
      { slot: "Bawahan", item: "Wide-Leg Tailored Pants", colorName: "Pitch Black", hex: "#0D0D0F", fabric: "Heavy Twill" },
      { slot: "Sepatu & Tas", item: "Crisp White Contrast Sneakers + Silver Stud Bag", colorName: "Crisp White", hex: "#F7F8FA", fabric: "Leather" }
    ],
    styling_tip: "Sepatu putih bersih memberi titik kontras segar agar outfit bernuansa gelap tetap terasa ringan dan modern."
  },
  {
    id: "out-dw-3",
    season_id: "deep-winter",
    title: "Midnight Emerald Velvet",
    occasion: "Formal & Kondangan",
    body_harmony: "Tall & Flowing",
    color_formula: "Deep Cool Jewel + Frost Accent",
    palette: ["#0C5749", "#0D0D0F", "#E8C5D6", "#D4DAE3"],
    pieces: [
      { slot: "Dress", item: "Pleated Silk / Velvet Evening Dress", colorName: "Midnight Emerald", hex: "#0C5749", fabric: "Heavy Silk Velvet" },
      { slot: "Sepatu", item: "Black Patent Strappy Heels", colorName: "Pitch Black", hex: "#0D0D0F", fabric: "Patent Leather" },
      { slot: "Tas", item: "Silver Rhinestone Pouch", colorName: "Silver Frost", hex: "#D4DAE3", fabric: "Crystal Mesh" },
      { slot: "Aksesori", item: "White Gold Chandelier Earrings", colorName: "Silver", hex: "#E6EBF5", fabric: "Rhodium" }
    ],
    styling_tip: "Deep Winter adalah satu-satunya season yang bisa mengenakan Midnight Emerald + Pitch Black dengan kesan super mewah tanpa terlihat tenggelam."
  }
];
