// ============================================================
//  INHERENT B2B — 제품 데이터
//  soldOutItems, products 를 여기서만 수정하세요.
// ============================================================

// ── Sold-Out 설정 ────────────────────────────────────────────
// { "제품명": ["색상1", "색상2", ...] }
const soldOutItems = {
    "Oreo Table (Tall Small)":    ["White", "Black", "Wood Beige", "Jade Green"],
    "Oreo Table (Tall Medium)":   ["White", "Black", "Wood Beige", "Jade Green"],
    "Oreo Chu (Tall + Chu)":      ["Grey", "White", "Black", "Wood Beige", "Jade Green"],
    "Oreo Table 2 T (Walnut)":    ["Dark Green"],
    "Oreo Table 2 T (Beech wood)":["Dark Green"],
    "Oreo Table 2 S (Walnut)":    ["Dark Green"],
    "Oreo Table 2 S (Beech wood)":["Dark Green"],
    "Oreo Ceramic T (Walnut)":    ["White"],
    "Oreo Ceramic T (Beech Wood)":["White"],
    "Oreo Ceramic S (Walnut)":    ["White"],
    "Oreo Ceramic S (Beech Wood)":["White"],
    "CatNut ( Catnip toy )":      ["Watermelon", "Cheeze", "Daisy", "Bear"],
    "Ceramic Bowl (Small)":       ["Wood Beige"],
};

// ── 색상 팔레트 (CSS 클래스 매핑) ────────────────────────────
const colorPalette = {
    "Grey": "c-grey", "Natural Beige": "c-natural-beige", "Pink": "c-pink",
    "Soft Khaki": "c-soft-khaki", "Brown": "c-brown",
    "White": "c-white", "Black": "c-black", "Lemon": "c-lemon",
    "Wood Beige": "c-wood-beige", "Jade Green": "c-jade-green",
    "Dark Green": "c-dark-green", "Lavender": "c-lavender",
    "New Green": "c-new-green", "Sky Blue": "c-sky-blue", "Navy": "c-navy",
    "Deep Green": "c-deep-green", "Apricot": "c-apricot", "Coral": "c-coral",
    "Walnut Brown": "c-walnut", "Stripe": "c-white", "Plain": "c-white",
    "Glass": "c-white", "Transparent": "c-transparent", "Light Gray": "c-light-gray",
};

// 흰색 텍스트가 필요한 어두운 색상
const darkColorNames = new Set(["Black", "Brown", "Dark Green", "Navy", "Deep Green", "Walnut Brown"]);

// ── 제품 목록 ─────────────────────────────────────────────────
// 필드: cat(카테고리), name(제품명), hs(HS코드), origin(원산지),
//       desc(설명), price(단가 USD), opts(색상 배열), img(이미지 URL)
const products = [
    // ── TENT ──────────────────────────────────────────────────
    { cat: "TENT", name: "Choco Tent (Cushion included)", hs: "6307909000", origin: "Korea", desc: "Material: Wood+Fabric+PP+Metal. 600*600*665mm", price: 105, opts: ["Grey", "Natural Beige", "Pink", "Soft Khaki", "Brown"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/ECB488ECBD94ED8590ED8AB8_1000x1000_01.jpg" },
    { cat: "TENT", name: "Choco Cushion (Single Item)", hs: "6307909000", origin: "Korea", desc: "Material: Fabric+Cotton. 560*560*30mm", price: 13, opts: ["Grey", "Natural Beige", "Pink", "Soft Khaki", "Brown"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/15ecb63b3f85e52ceee1dbc442d66e1f.jpg" },

    // ── TENT PARTS ────────────────────────────────────────────
    { cat: "TENT PARTS", name: "Choco Tent Parts - Rubber ring", hs: "Rubber ring", origin: "Korea", desc: "Replacement Part for Tent Structure", price: 1.0, opts: ["White"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/7f6f533dda559e0cd4fc6a5a1fa18720.jpg" },
    { cat: "TENT PARTS", name: "Choco Tent Parts - Rope", hs: "Rope", origin: "Korea", desc: "Replacement Cotton Rope for Tent", price: 0.5, opts: ["Grey", "Natural Beige", "Pink", "Soft Khaki", "Brown"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/176c7a8f818d447b7064eb95a37b42b0.jpg" },

    // ── OREO TABLE ────────────────────────────────────────────
    { cat: "OREO TABLE", name: "Oreo Table (Tall Small)", hs: "6911901000", origin: "Korea", desc: "Metal Plate/Ceramic. Ceramic 125mm, H:130mm", price: 19, opts: ["Grey", "White", "Black", "Lemon", "Pink", "Wood Beige", "Jade Green"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A41_1540x1540_24.jpg" },
    { cat: "OREO TABLE", name: "Oreo Table (Tall Medium)", hs: "6911901000", origin: "Korea", desc: "Metal Plate/Ceramic. Ceramic 142mm, H:150mm", price: 20.5, opts: ["Grey", "White", "Black", "Lemon", "Pink", "Wood Beige", "Jade Green"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A41_1540x1540_23.jpg" },
    { cat: "OREO TABLE", name: "Oreo Table (Short Small)", hs: "6911901000", origin: "Korea", desc: "Metal Plate/Ceramic. Ceramic 125mm, H:85mm", price: 19, opts: ["Grey", "White", "Black", "Lemon", "Pink", "Wood Beige", "Jade Green"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A41_1540x1540_22.jpg" },
    { cat: "OREO TABLE", name: "Oreo Table (Short Medium)", hs: "6911901000", origin: "Korea", desc: "Metal Plate/Ceramic. Ceramic 142mm, H:105mm", price: 20.5, opts: ["Grey", "White", "Black", "Lemon", "Pink", "Wood Beige", "Jade Green"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A41_1540x1540_21.jpg" },

    // ── BOWL ──────────────────────────────────────────────────
    { cat: "BOWL", name: "Ceramic Bowl (Small)", hs: "6914909000", origin: "Korea", desc: "Diameter: 125mm, Height: 30mm", price: 3.4, opts: ["White", "Lemon", "Pink", "Wood Beige", "Jade Green"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A41EAB7B8EBA687_1027x1027_04.jpg" },
    { cat: "BOWL", name: "Ceramic Bowl (Medium)", hs: "6914909000", origin: "Korea", desc: "Diameter: 142mm, Height: 50mm", price: 4.5, opts: ["White", "Lemon", "Pink", "Wood Beige", "Jade Green"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EB8F84EC9E90EAB8B0_M_l.jpg" },

    // ── OREO CHU ──────────────────────────────────────────────
    { cat: "OREO CHU", name: "Oreo Chu (Tall + Chu)", hs: "6911901000", origin: "Korea", desc: "Gold Rim Design. Total height: 137.5mm", price: 20.5, opts: ["Grey", "White", "Black", "Lemon", "Pink", "Wood Beige", "Jade Green"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A4ECB884_1500x1500_03.jpg" },
    { cat: "OREO CHU", name: "Oreo Chu (Short + Chu)", hs: "6911901000", origin: "Korea", desc: "Gold Rim Design. Total height: 92.5mm", price: 20.5, opts: ["Grey", "White", "Black", "Lemon", "Pink", "Wood Beige", "Jade Green"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A4ECB884_1500x1500_13.jpg" },
    { cat: "OREO CHU", name: "Ceramic Bowl (Chu)", hs: "6911901000", origin: "Korea", desc: "Ceramic. D:136mm, H:34.5mm", price: 4.5, opts: ["White", "Lemon", "Pink", "Wood Beige", "Jade Green"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A4ECB884EAB7B8EBA687_1500x1500_05.jpg" },

    // ── NEW OREO ──────────────────────────────────────────────
    { cat: "NEW OREO", name: "NEW Oreo Table (Tall Small)", hs: "6911901000", origin: "Korea", price: 19, opts: ["White", "Black", "Lemon"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EB89B4EC98A4EBA088EC98A4_1000x1000_06.jpg" },
    { cat: "NEW OREO", name: "NEW Oreo Table (Tall Medium)", hs: "6911901000", origin: "Korea", price: 20.5, opts: ["White", "Black", "Lemon"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EB89B4EC98A4EBA088EC98A4_1000x1000_05.jpg" },
    { cat: "NEW OREO", name: "NEW Oreo Table (Short Small)", hs: "6911901000", origin: "Korea", price: 19, opts: ["White", "Black", "Lemon"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EB89B4EC98A4EBA088EC98A4_1000x1000_04.jpg" },
    { cat: "NEW OREO", name: "NEW Oreo Table (Short Medium)", hs: "6911901000", origin: "Korea", price: 20.5, opts: ["White", "Black", "Lemon"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EB89B4EC98A4EBA088EC98A4_1000x1000_03.jpg" },

    // ── NEW BOWL ──────────────────────────────────────────────
    { cat: "NEW BOWL", name: "NEW Ceramic Bowl (Small)", hs: "6914909000", origin: "Korea", price: 4.0, opts: ["White", "Black", "Lemon"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EB89B4EC98A4EBA088EC98A4_1000x1000_02.jpg" },
    { cat: "NEW BOWL", name: "NEW Ceramic Bowl (Medium)", hs: "6914909000", origin: "Korea", price: 5.4, opts: ["White", "Black", "Lemon"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EB89B4EC98A4EBA088EC98A4_1000x1000_01.jpg" },

    // ── WOOD SERIES ───────────────────────────────────────────
    { cat: "WOOD SERIES", name: "Oreo Table 2 T (Walnut)", hs: "6911901000", origin: "Korea", price: 34, opts: ["White", "Wood Beige", "Dark Green"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A42_1500x1500_15.jpg" },
    { cat: "WOOD SERIES", name: "Oreo Table 2 T (Beech wood)", hs: "6911901000", origin: "Korea", price: 30, opts: ["White", "Wood Beige", "Dark Green"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A42_1500x1500_13.jpg" },
    { cat: "WOOD SERIES", name: "Oreo Table 2 S (Walnut)", hs: "6911901000", origin: "Korea", price: 34, opts: ["White", "Wood Beige", "Dark Green"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A42_1500x1500_14.jpg" },
    { cat: "WOOD SERIES", name: "Oreo Table 2 S (Beech wood)", hs: "6911901000", origin: "Korea", price: 30, opts: ["White", "Wood Beige", "Dark Green"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A42_1500x1500_12.jpg" },
    { cat: "WOOD SERIES", name: "Ceramic Bowl 2", hs: "6914909000", origin: "Korea", price: 7.0, opts: ["White", "Wood Beige", "Dark Green"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A42_1500x1500_01.jpg" },

    // ── WOOD PARTS ────────────────────────────────────────────
    { cat: "WOOD PARTS", name: "Wood parts T (Walnut)", hs: "4421999000", origin: "China", price: 15.5, opts: ["Walnut"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EB8298EBACB4EB8BA4EBA6AC_1000x1000_04.jpg" },
    { cat: "WOOD PARTS", name: "Wood parts T (Beech wood)", hs: "4421999000", origin: "China", price: 11.5, opts: ["Beech"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EB8298EBACB4EB8BA4EBA6AC_1000x1000_01.jpg" },
    { cat: "WOOD PARTS", name: "Wood parts S (Walnut)", hs: "4421999000", origin: "China", price: 15.5, opts: ["Walnut"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EB8298EBACB4EB8BA4EBA6AC_1000x1000_03.jpg" },
    { cat: "WOOD PARTS", name: "Wood parts S (Beech wood)", hs: "4421999000", origin: "China", price: 11.5, opts: ["Beech"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EB8298EBACB4EB8BA4EBA6AC_1000x1000_02.jpg" },

    // ── CERAMIC STAND ─────────────────────────────────────────
    { cat: "CERAMIC STAND", name: "Oreo Ceramic T (Walnut)", hs: "6911901000", origin: "China", price: 25.5, opts: ["White"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/b3eb7dbcc9d47ea1de7a7a57951504c4.jpg" },
    { cat: "CERAMIC STAND", name: "Oreo Ceramic T (Beech Wood)", hs: "6911901000", origin: "China", price: 22.0, opts: ["White"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/469ed9eb71f64f856f66dfefad72ccaa.jpg" },
    { cat: "CERAMIC STAND", name: "Oreo Ceramic S (Walnut)", hs: "6911901000", origin: "China", price: 25.5, opts: ["White"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/ee0bcd95d21a37302ec835e34f089190.jpg" },
    { cat: "CERAMIC STAND", name: "Oreo Ceramic S (Beech Wood)", hs: "6911901000", origin: "China", price: 22.0, opts: ["White"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/675add918999c0496ec7eda8e2251650.jpg" },
    { cat: "CERAMIC STAND", name: "Oreo Ceramic Bowl", hs: "6911900000", origin: "Korea", price: 6.8, opts: ["White"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/c57d034263b002765c7bbcbcec75f50b.jpg" },

    // ── GLASS STAND ───────────────────────────────────────────
    { cat: "GLASS STAND", name: "Oreo Glass T (Walnut)", hs: "6911901000", origin: "China", price: 24.5, opts: ["Glass"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A4EAB880EB9DBCEC8AA4_1000x1000_05.jpg" },
    { cat: "GLASS STAND", name: "Oreo Glass T (Beech wood)", hs: "6911901000", origin: "China", price: 21.5, opts: ["Glass"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A4EAB880EB9DBCEC8AA4_1000x1000_03.jpg" },
    { cat: "GLASS STAND", name: "Oreo Glass S (Walnut)", hs: "6911901000", origin: "China", price: 24.5, opts: ["Glass"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A4EAB880EB9DBCEC8AA4_1000x1000_04.jpg" },
    { cat: "GLASS STAND", name: "Oreo Glass S (Beech wood)", hs: "6911901000", origin: "China", price: 21.5, opts: ["Glass"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A4EAB880EB9DBCEC8AA4_1000x1000_02.jpg" },
    { cat: "GLASS STAND", name: "Glass Bowl 2", hs: "6914909000", origin: "China", price: 5.8, opts: ["Glass"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A4EAB880EB9DBCEC8AA4_1000x1000_01.jpg" },
    { cat: "GLASS STAND", name: "Glass, Ceramic Plastic Stand", hs: "3926909000", origin: "China", price: 6.0, opts: ["Transparent"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260323/Gemini_Generated_Image_jc81tcjc81tcjc81.jpg" },

    // ── MATS ──────────────────────────────────────────────────
    { cat: "MATS", name: "Oreo Mat 2 (Small)", hs: "3926909000", origin: "China", price: 7.5, opts: ["Wood Beige", "Walnut Brown"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A4EBA7A4ED8AB82_1500x1500_02.jpg" },
    { cat: "MATS", name: "Oreo Mat 2 (Medium)", hs: "3926909000", origin: "China", price: 10.8, opts: ["Wood Beige", "Walnut Brown"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A4EBA7A4ED8AB82_1500x1500_01.jpg" },
    { cat: "MATS", name: "Oreo Mat (Small)", hs: "3926909000", origin: "China", price: 5.8, opts: ["Grey", "White", "Black", "Lemon", "Pink", "Wood Beige", "Jade Green"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A4EBA7A4ED8AB81_680x680_01.jpg" },
    { cat: "MATS", name: "Oreo Mat", hs: "3926909000", origin: "China", price: 6.8, opts: ["Grey", "White", "Black", "Lemon", "Pink", "Wood Beige", "Jade Green"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC98A4EBA088EC98A4EBA7A4ED8AB81_1540x1540_13.jpg" },
    { cat: "MATS", name: "Oreo Bowl Pad (New)", hs: "3926909000", origin: "China", price: 1.4, opts: ["Grey", "White", "Black", "Lemon", "Pink", "Wood Beige", "Jade Green"], img: "https://inherent.co.kr/web/product/big/202401/55453d6f41df9e631a544cdf70e39347.jpg" },
    { cat: "MATS", name: "New Oreo Bowl Pad", hs: "3926909000", origin: "China", price: 1.8, opts: ["White", "Black", "Lemon"], img: "https://inherent.co.kr/web/product/big/202412/b0c7ce340f48b84de93ea01bfab5d0e2.jpg" },

    // ── MACARON ───────────────────────────────────────────────
    { cat: "MACARON", name: "Macaron ( Collar ) - S", hs: "4201009090", origin: "Korea", price: 4.8, opts: ["Natural Beige", "Lavender", "New Green", "Pink", "Lemon", "Sky Blue", "Navy", "Deep Green", "Apricot", "Coral"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EBA788ECB9B4EBA1B1EBAAA9ECA484_1500x1500_02.jpg" },
    { cat: "MACARON", name: "Macaron ( Collar ) - M", hs: "4201009090", origin: "Korea", price: 4.8, opts: ["Natural Beige", "Lavender", "New Green", "Pink", "Lemon", "Sky Blue", "Navy", "Deep Green", "Apricot", "Coral"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EBA788ECB9B4EBA1B1EBAAA9ECA484_1500x1500_02.jpg" },
    { cat: "MACARON", name: "Macaron ( Collar ) - L", hs: "4201009090", origin: "Korea", price: 5.5, opts: ["Natural Beige", "Lavender", "New Green", "Pink", "Lemon", "Sky Blue", "Navy", "Deep Green", "Apricot", "Coral"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EBA788ECB9B4EBA1B1EBAAA9ECA484_1500x1500_02.jpg" },
    { cat: "MACARON", name: "Macaron ( Harness ) - S", hs: "4201009090", origin: "Korea", price: 9.7, opts: ["Natural Beige", "Lavender", "New Green", "Pink", "Lemon", "Sky Blue", "Navy", "Deep Green", "Apricot", "Coral"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EBA788ECB9B4EBA1B120ED9598EB84A4EC8AA4_1500x1500_09.jpg" },
    { cat: "MACARON", name: "Macaron ( Harness ) - M", hs: "4201009090", origin: "Korea", price: 9.7, opts: ["Natural Beige", "Lavender", "New Green", "Pink", "Lemon", "Sky Blue", "Navy", "Deep Green", "Apricot", "Coral"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EBA788ECB9B4EBA1B120ED9598EB84A4EC8AA4_1500x1500_09.jpg" },
    { cat: "MACARON", name: "Macaron ( Harness ) - L", hs: "4201009090", origin: "Korea", price: 11.0, opts: ["Natural Beige", "Lavender", "New Green", "Pink", "Lemon", "Sky Blue", "Navy", "Deep Green", "Apricot", "Coral"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EBA788ECB9B4EBA1B120ED9598EB84A4EC8AA4_1500x1500_09.jpg" },
    { cat: "MACARON", name: "Macaron ( Leash )", hs: "4201009090", origin: "Korea", price: 6.8, opts: ["Natural Beige", "Lavender", "New Green", "Pink", "Lemon", "Sky Blue", "Navy", "Deep Green", "Apricot", "Coral"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EBA788ECB9B4EBA1B1EBA6ACEB939CECA484_1500x1500_04.jpg" },

    // ── HANDS FREE ────────────────────────────────────────────
    { cat: "HANDS FREE", name: "Hands Free Leash - SS", hs: "4201002000", origin: "Korea", price: 5.2, opts: ["Natural Beige", "Lavender", "New Green", "Pink", "Lemon", "Sky Blue", "Navy", "Deep Green", "Apricot", "Coral"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EBA788ECB9B4EBA1B120ED95B8ECA688ED9484EBA6AC_1500x1500_08.jpg" },
    { cat: "HANDS FREE", name: "Hands Free Leash - SM", hs: "4201002000", origin: "Korea", price: 6.2, opts: ["Natural Beige", "Lavender", "New Green", "Pink", "Lemon", "Sky Blue", "Navy", "Deep Green", "Apricot", "Coral"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EBA788ECB9B4EBA1B120ED95B8ECA688ED9484EBA6AC_1500x1500_08.jpg" },
    { cat: "HANDS FREE", name: "Hands Free Leash - MS", hs: "4201002000", origin: "Korea", price: 6.2, opts: ["Natural Beige", "Lavender", "New Green", "Pink", "Lemon", "Sky Blue", "Navy", "Deep Green", "Apricot", "Coral"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EBA788ECB9B4EBA1B120ED95B8ECA688ED9484EBA6AC_1500x1500_08.jpg" },
    { cat: "HANDS FREE", name: "Hands Free Leash - MM", hs: "4201002000", origin: "Korea", price: 7.6, opts: ["Natural Beige", "Lavender", "New Green", "Pink", "Lemon", "Sky Blue", "Navy", "Deep Green", "Apricot", "Coral"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EBA788ECB9B4EBA1B120ED95B8ECA688ED9484EBA6AC_1500x1500_08.jpg" },

    // ── ACCESSORY ─────────────────────────────────────────────
    { cat: "ACCESSORY", name: "Macaron Necklace (Without Pendant) - S", hs: "4201002000", origin: "Korea", price: 3.5, opts: ["Natural Beige", "Lavender", "New Green", "Pink", "Lemon"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EBA788ECB9B4EBA1B1EBAAA9EAB1B8EC9DB4_1500x1500_01.jpg" },
    { cat: "ACCESSORY", name: "Macaron Necklace (Without Pendant) - M", hs: "4201002000", origin: "Korea", price: 3.5, opts: ["Natural Beige", "Lavender", "New Green", "Pink", "Lemon"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EBA788ECB9B4EBA1B1EBAAA9EAB1B8EC9DB4_1500x1500_01.jpg" },
    { cat: "ACCESSORY", name: "Poop bag Case", hs: "3923210000", origin: "China", price: 4.8, opts: ["Natural Beige", "Lavender", "New Green", "Pink", "Lemon", "Sky Blue", "Navy", "Deep Green", "Apricot", "Coral"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EBA788ECB9B4EBA1B1EB98A5ECB884_1500x1500_07.jpg" },
    { cat: "ACCESSORY", name: "Poop bag (8ea)", hs: "3923210000", origin: "China", price: 4.8, opts: ["Black"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EBA788ECB9B4EBA1B1EBB0B0EBB380EBB489ED88AC_1000x1000_01.jpg" },
    { cat: "ACCESSORY", name: "Silicone water bowl", hs: "3926909000", origin: "China", price: 2.8, opts: ["Natural Beige", "Lavender", "New Green", "Pink", "Lemon", "Sky Blue", "Navy", "Deep Green", "Apricot", "Coral"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EBA788ECB9B4EBA1B1EBACBCECBBB5_1500x1500_07.jpg" },

    // ── BAGS ──────────────────────────────────────────────────
    { cat: "BAGS", name: "Walking cross Bag", hs: "4202322000", origin: "China", price: 7.5, opts: ["Natural Beige", "Lemon", "Navy"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EC82B0ECB185EAB080EBB0A9_1500x1500_02.jpg" },

    // ── TOYS ──────────────────────────────────────────────────
    { cat: "TOYS", name: "Mungffin (Nose-work toy)", hs: "6307909000", origin: "China", price: 5.0, opts: ["Plain", "Strawberry", "Choco"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EBA8B8ED9580_1500x1500_04.jpg" },
    { cat: "TOYS", name: "CatNut ( Catnip toy )", hs: "6307909000", origin: "China", price: 3.2, opts: ["Grey", "Stripe", "Watermelon", "Love", "Oreo", "Cheeze", "Peel", "Daisy", "Bear", "Tennis"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/ECBAA3EB849B_700x700_04.jpg" },

    // ── FOUNTAIN ──────────────────────────────────────────────
    { cat: "FOUNTAIN", name: "Mug 2 ( Cat water fountain)", hs: "8543709090", origin: "Korea", price: 36.0, opts: ["White", "Lemon", "Pink"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EBA8B8EAB7B82_1000x1000_03.jpg" },
    { cat: "FOUNTAIN", name: "Form filter 1*3 (Mug Cat fountain)", hs: "3921130000", origin: "China", price: 0.4, opts: ["White"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/ECBAA1ECB298.JPG" },
    { cat: "FOUNTAIN", name: "active carbon bag + biosure bag", hs: "3802100000", origin: "Korea", price: 1.6, opts: ["Black"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/d4c52dd4a818ec48d51cc45c44fc9aaa.jpg" },
    { cat: "FOUNTAIN", name: "USB Water Pump", hs: "-", origin: "China", price: 4.7, opts: ["White"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/866fafd868332363da43f1d49595e2bb.jpg" },
    { cat: "FOUNTAIN", name: "Mug Mat", hs: "3926909000", origin: "China", price: 4.7, opts: ["Natural Beige", "Lemon", "Pink"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260318/EBA8B8EAB7B8EBA7A4ED8AB8_1500x1500_02.jpg" },

    // ── FOUNTAIN PARTS ────────────────────────────────────────
    { cat: "FOUNTAIN PARTS", name: "Mug 2 Ceramic Upper Part", hs: "6911901000", origin: "Korea", price: 8.0, opts: ["White", "Lemon", "Pink"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260323/copy-1774230107-ceramic_top.png" },
    { cat: "FOUNTAIN PARTS", name: "Mug 2 Ceramic Lower Part (Updated 2023.06.14)", hs: "6911901000", origin: "Korea", price: 14.0, opts: ["White", "Lemon", "Pink"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260323/copy-1774230107-ceramic_bottom.png" },
    { cat: "FOUNTAIN PARTS", name: "Mug 2 Silicone Upper+Lower Part", hs: "3926909000", origin: "China", price: 8.0, opts: ["White", "Lemon", "Pink"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260323/copy-1774230107-silicone_top.png" },
    { cat: "FOUNTAIN PARTS", name: "Mug 2 Silicone Cap", hs: "3926909000", origin: "China", price: 1.2, opts: ["White", "Lemon", "Pink"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260323/copy-1774230107-cap.png" },
    { cat: "FOUNTAIN PARTS", name: "Mug 2 Silicone Ring", hs: "3926909000", origin: "China", price: 4.0, opts: ["White", "Lemon", "Pink"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260323/copy-1774230107-ring.png" },
    { cat: "FOUNTAIN PARTS", name: "Mug Power Cord Silicone Logo", hs: "3926909000", origin: "China", price: 0.8, opts: ["Light Gray", "Pink"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260323/copy-1774230107-logo.png" },
    { cat: "FOUNTAIN PARTS", name: "Mug Adapter", hs: "8504403000", origin: "China", price: 7.0, opts: ["White"], img: "https://inherent02.cafe24.com/web/upload/NNEditor/20260323/copy-1774230107-adapter.png" },
];
