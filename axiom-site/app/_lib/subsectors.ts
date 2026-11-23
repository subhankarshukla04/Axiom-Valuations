// Generated from valuation/config/subsector_tags.json and terminal_growth.json (2026-11-23).
export const TICKER_COUNT = 285
export const TAG_COUNT = 54
export const DEFAULT_G = 2.5
export const G_MIN = 0.5
export const G_MAX = 3.0
export type SubSector = { tag: string; g: number; n: number; ex: string[] }
export const SUBSECTORS: SubSector[] = [
 {
  "tag": "cloud_saas",
  "g": 3.0,
  "n": 9,
  "ex": [
   "ZS",
   "ORCL",
   "CRM",
   "ADBE"
  ]
 },
 {
  "tag": "music_platform",
  "g": 3.0,
  "n": 1,
  "ex": [
   "SPOT"
  ]
 },
 {
  "tag": "security_cloud",
  "g": 3.0,
  "n": 7,
  "ex": [
   "CRWD",
   "PANW",
   "FTNT",
   "NET"
  ]
 },
 {
  "tag": "cloud_software",
  "g": 2.8,
  "n": 1,
  "ex": [
   "MSFT"
  ]
 },
 {
  "tag": "consumer_hardware",
  "g": 2.5,
  "n": 1,
  "ex": [
   "AAPL"
  ]
 },
 {
  "tag": "digital_platform",
  "g": 2.8,
  "n": 5,
  "ex": [
   "GOOGL",
   "GOOG",
   "META",
   "SNAP"
  ]
 },
 {
  "tag": "ecommerce_cloud",
  "g": 2.8,
  "n": 1,
  "ex": [
   "AMZN"
  ]
 },
 {
  "tag": "fabless_semi",
  "g": 2.8,
  "n": 4,
  "ex": [
   "NVDA",
   "AMD",
   "AVGO",
   "MRVL"
  ]
 },
 {
  "tag": "rule40_saas",
  "g": 2.8,
  "n": 5,
  "ex": [
   "BILL",
   "HUBS",
   "ZI",
   "BRZE"
  ]
 },
 {
  "tag": "biotech_device",
  "g": 2.5,
  "n": 6,
  "ex": [
   "ISRG",
   "MDT",
   "ABT",
   "SYK"
  ]
 },
 {
  "tag": "data_analytics",
  "g": 2.5,
  "n": 4,
  "ex": [
   "SPGI",
   "MCO",
   "MSCI",
   "TTD"
  ]
 },
 {
  "tag": "exchange",
  "g": 2.5,
  "n": 5,
  "ex": [
   "CME",
   "CBOE",
   "ICE",
   "NDAQ"
  ]
 },
 {
  "tag": "growth_loss",
  "g": 2.5,
  "n": 9,
  "ex": [
   "RIVN",
   "PATH"
  ]
 },
 {
  "tag": "luxury_brand",
  "g": 2.5,
  "n": 3,
  "ex": [
   "TPR",
   "CPRI",
   "RH"
  ]
 },
 {
  "tag": "mature_semi",
  "g": 2.5,
  "n": 5,
  "ex": [
   "QCOM",
   "TXN",
   "ADI",
   "MCHP"
  ]
 },
 {
  "tag": "membership_retail",
  "g": 2.5,
  "n": 1,
  "ex": [
   "COST"
  ]
 },
 {
  "tag": "payment_net",
  "g": 2.5,
  "n": 6,
  "ex": [
   "V",
   "MA",
   "AXP",
   "PYPL"
  ]
 },
 {
  "tag": "semi_equipment",
  "g": 2.5,
  "n": 5,
  "ex": [
   "KLAC",
   "LRCX",
   "AMAT",
   "ASML"
  ]
 },
 {
  "tag": "streaming_media",
  "g": 2.5,
  "n": 2,
  "ex": [
   "NFLX",
   "ROKU"
  ]
 },
 {
  "tag": "apparel_brand",
  "g": 2.2,
  "n": 5,
  "ex": [
   "NKE",
   "LULU",
   "RL",
   "PVH"
  ]
 },
 {
  "tag": "asset_mgmt",
  "g": 2.2,
  "n": 3,
  "ex": [
   "BLK",
   "BX",
   "APO"
  ]
 },
 {
  "tag": "commercial_bank",
  "g": 2.2,
  "n": 8,
  "ex": [
   "JPM",
   "BAC",
   "WFC",
   "C"
  ]
 },
 {
  "tag": "defense",
  "g": 2.2,
  "n": 6,
  "ex": [
   "LMT",
   "RTX",
   "NOC",
   "GD"
  ]
 },
 {
  "tag": "franchise_rest",
  "g": 2.2,
  "n": 6,
  "ex": [
   "MCD",
   "SBUX",
   "YUM",
   "CMG"
  ]
 },
 {
  "tag": "health_insurance",
  "g": 2.2,
  "n": 6,
  "ex": [
   "UNH",
   "CVS",
   "CI",
   "ELV"
  ]
 },
 {
  "tag": "heavy_machinery",
  "g": 2.2,
  "n": 3,
  "ex": [
   "CAT",
   "DE",
   "PCAR"
  ]
 },
 {
  "tag": "hospital_operator",
  "g": 2.2,
  "n": 5,
  "ex": [
   "HCA",
   "THC",
   "UHS",
   "CYH"
  ]
 },
 {
  "tag": "hotel_resort",
  "g": 2.2,
  "n": 5,
  "ex": [
   "HLT",
   "MAR",
   "H",
   "IHG"
  ]
 },
 {
  "tag": "industrial_cong",
  "g": 2.2,
  "n": 10,
  "ex": [
   "EMR",
   "ETN",
   "PH",
   "ROK"
  ]
 },
 {
  "tag": "industrial_dist",
  "g": 2.2,
  "n": 4,
  "ex": [
   "MSC",
   "GWW",
   "FAST",
   "TSCO"
  ]
 },
 {
  "tag": "invest_bank",
  "g": 2.2,
  "n": 3,
  "ex": [
   "GS",
   "MS",
   "SCHW"
  ]
 },
 {
  "tag": "logistics_ltl",
  "g": 2.2,
  "n": 3,
  "ex": [
   "ODFL",
   "SAIA",
   "XPO"
  ]
 },
 {
  "tag": "pc_insurance",
  "g": 2.2,
  "n": 9,
  "ex": [
   "TRV",
   "HIG",
   "AFL",
   "ALL"
  ]
 },
 {
  "tag": "pharma",
  "g": 2.2,
  "n": 12,
  "ex": [
   "LLY",
   "MRK",
   "AMGN",
   "BMY"
  ]
 },
 {
  "tag": "retail_bigbox",
  "g": 2.2,
  "n": 4,
  "ex": [
   "WMT",
   "TGT",
   "HD",
   "LOW"
  ]
 },
 {
  "tag": "IDM_semi",
  "g": 2.0,
  "n": 2,
  "ex": [
   "INTC",
   "STM"
  ]
 },
 {
  "tag": "consumer_staples",
  "g": 2.0,
  "n": 9,
  "ex": [
   "PG",
   "KO",
   "PEP",
   "CL"
  ]
 },
 {
  "tag": "gaming",
  "g": 2.0,
  "n": 5,
  "ex": [
   "LVS",
   "WYNN",
   "MGM",
   "CZR"
  ]
 },
 {
  "tag": "reit",
  "g": 2.0,
  "n": 9,
  "ex": [
   "PLD",
   "AMT",
   "O",
   "WELL"
  ]
 },
 {
  "tag": "story_auto",
  "g": 2.0,
  "n": 2,
  "ex": [
   "TSLA",
   "LCID"
  ]
 },
 {
  "tag": "utility_regulated",
  "g": 2.0,
  "n": 23,
  "ex": [
   "NEE",
   "DUK",
   "SO",
   "D"
  ]
 },
 {
  "tag": "airline",
  "g": 1.8,
  "n": 8,
  "ex": [
   "DAL",
   "UAL",
   "LUV",
   "AAL"
  ]
 },
 {
  "tag": "auto_legacy",
  "g": 1.8,
  "n": 5,
  "ex": [
   "F",
   "GM",
   "STLA",
   "TM"
  ]
 },
 {
  "tag": "logistics_parcel",
  "g": 1.8,
  "n": 3,
  "ex": [
   "UPS",
   "FDX",
   "CHRW"
  ]
 },
 {
  "tag": "packaging",
  "g": 1.8,
  "n": 8,
  "ex": [
   "IP",
   "PKG",
   "SEE",
   "CCK"
  ]
 },
 {
  "tag": "distressed_industrial",
  "g": 1.5,
  "n": 1,
  "ex": [
   "BA"
  ]
 },
 {
  "tag": "legacy_tech",
  "g": 1.5,
  "n": 6,
  "ex": [
   "HPE",
   "HPQ",
   "IBM",
   "STX"
  ]
 },
 {
  "tag": "telecom_carrier",
  "g": 1.5,
  "n": 4,
  "ex": [
   "T",
   "VZ",
   "TMUS",
   "LUMN"
  ]
 },
 {
  "tag": "oilfield_svc",
  "g": 1.2,
  "n": 3,
  "ex": [
   "SLB",
   "HAL",
   "BKR"
  ]
 },
 {
  "tag": "crypto_proxy",
  "g": 1.0,
  "n": 5,
  "ex": [
   "MSTR",
   "RIOT",
   "MARA",
   "CLSK"
  ]
 },
 {
  "tag": "energy_ep",
  "g": 1.0,
  "n": 6,
  "ex": [
   "COP",
   "EOG",
   "PXD",
   "DVN"
  ]
 },
 {
  "tag": "energy_major",
  "g": 1.0,
  "n": 5,
  "ex": [
   "XOM",
   "CVX",
   "BP",
   "SHEL"
  ]
 },
 {
  "tag": "tobacco",
  "g": 1.0,
  "n": 3,
  "ex": [
   "PM",
   "MO",
   "BTI"
  ]
 },
 {
  "tag": "media_cable",
  "g": 0.5,
  "n": 6,
  "ex": [
   "CHTR",
   "CMCSA",
   "DIS",
   "WBD"
  ]
 }
]

const TAG_LABELS: Record<string, string> = {
  cloud_saas: "Cloud SaaS",
  music_platform: "Music platforms",
  security_cloud: "Cloud security",
  cloud_software: "Cloud software",
  consumer_hardware: "Consumer hardware",
  digital_platform: "Digital platforms",
  ecommerce_cloud: "E-commerce + cloud",
  fabless_semi: "Fabless chip designers",
  rule40_saas: "Rule of 40 SaaS",
  biotech_device: "Biotech + medical devices",
  data_analytics: "Data + analytics",
  exchange: "Exchanges",
  growth_loss: "Loss-making growth (a DCF once profitable)",
  luxury_brand: "Luxury brands",
  mature_semi: "Mature chipmakers",
  membership_retail: "Membership retail",
  payment_net: "Payment networks",
  semi_equipment: "Chip equipment",
  streaming_media: "Streaming media",
  apparel_brand: "Apparel brands",
  asset_mgmt: "Asset management",
  commercial_bank: "Commercial banks",
  defense: "Defense",
  franchise_rest: "Franchise restaurants",
  health_insurance: "Health insurance",
  heavy_machinery: "Heavy machinery",
  hospital_operator: "Hospital operators",
  hotel_resort: "Hotels + resorts",
  industrial_cong: "Industrial conglomerates",
  industrial_dist: "Industrial distribution",
  invest_bank: "Investment banks + brokers",
  logistics_ltl: "LTL trucking",
  pc_insurance: "P&C insurance",
  pharma: "Pharma",
  retail_bigbox: "Big-box retail",
  IDM_semi: "Integrated chipmakers (IDM)",
  consumer_staples: "Consumer staples",
  gaming: "Casinos + gaming",
  reit: "REIT",
  story_auto: "Story-stock autos",
  utility_regulated: "Regulated utilities",
  airline: "Airlines",
  auto_legacy: "Legacy autos",
  logistics_parcel: "Parcel + freight logistics",
  packaging: "Packaging",
  distressed_industrial: "Distressed industrials",
  legacy_tech: "Legacy tech",
  telecom_carrier: "Telecom carriers",
  oilfield_svc: "Oilfield services",
  crypto_proxy: "Crypto proxies",
  energy_ep: "Oil & gas E&P",
  energy_major: "Integrated oil majors",
  tobacco: "Tobacco",
  media_cable: "Media + cable",
}
export const tagLabel = (t: string) => TAG_LABELS[t] ?? t.replace(/_/g, ' ')
