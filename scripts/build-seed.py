"""Regenerates src/data/products.json and supabase/seed.sql from the list below.
All prices are unverified sample estimates in TT$."""
import json, re

P = []
W = "https://commons.wikimedia.org/wiki/Special:FilePath/"
F = "https://commons.wikimedia.org/wiki/File:"


def add(name, cat, sub, brand, model, price, cond="new", disc=0, specs=None, desc="", colour=None,
        storage=None, featured=False, popular=False, new=False, photo=None, demo=5):
    slug = re.sub(r"[^a-z0-9]+", "-", (name if cond == "new" else f"{name} {cond}").lower()).strip("-")
    P.append(dict(slug=slug, name=name, category=cat, subcategory=sub, brand=brand, model=model,
                  condition=cond, price=price, discountPercent=disc, demoStock=demo, colour=colour,
                  storage=storage, batteryHealth=None, description=desc, specs=specs or {},
                  images=[W + photo] if photo else [], imageCredit=F + photo if photo else None,
                  featured=featured, popular=popular, isNew=new))


# name, family, brand, model, price
def console(name, fam, brand, model, price, specs, desc, **k):
    add(name, "consoles", fam, brand, model, price, specs=specs, desc=desc, **k)


console("PlayStation 4 Slim 500GB", "PlayStation", "Sony", "PS4 Slim", 1700, {"Storage": "500 GB HDD", "Media": "Blu-ray disc"}, "Pre-owned PS4 Slim. Confirm accessories per unit.", cond="used", storage="500GB")
console("PlayStation 4 Pro 1TB", "PlayStation", "Sony", "PS4 Pro", 2300, {"Storage": "1 TB HDD", "Output": "Up to 4K"}, "Refurbished PS4 Pro. Confirm checks and warranty.", cond="refurbished", storage="1TB", photo="Sony-PlayStation4-Pro-Console-FL.png")
console("PlayStation 5 Slim Digital Edition", "PlayStation", "Sony", "PS5 Slim Digital", 4300, {"Drive": "None (digital only)", "Output": "Up to 4K"}, "The slimmer PS5 without a disc drive.", disc=5, popular=True)
console("PlayStation 5 Slim Disc Edition 1TB", "PlayStation", "Sony", "PS5 Slim Disc", 5200, {"Drive": "Ultra HD Blu-ray", "Storage": "1 TB SSD"}, "The slimmer PS5 with a disc drive.", disc=4, storage="1TB", featured=True, popular=True)
console("PlayStation 5 Standard Edition 825GB", "PlayStation", "Sony", "PS5 Standard", 3900, {"Drive": "Ultra HD Blu-ray", "Storage": "825 GB SSD"}, "Pre-owned original-design PS5.", cond="used", storage="825GB", photo="Black_and_white_Playstation_5_base_edition_with_controller.png")
console("PlayStation 5 Pro 2TB", "PlayStation", "Sony", "PS5 Pro", 8200, {"Drive": "None (sold separately)", "Storage": "2 TB SSD"}, "Sony's higher-performance PS5.", storage="2TB", featured=True, new=True)
console("Xbox Series S 512GB", "Xbox", "Microsoft", "Xbox Series S", 3200, {"Drive": "None (digital only)", "Storage": "512 GB SSD"}, "Compact all-digital Xbox.", disc=5, storage="512GB")
console("Xbox Series X 1TB", "Xbox", "Microsoft", "Xbox Series X", 5600, {"Drive": "Ultra HD Blu-ray", "Storage": "1 TB SSD"}, "Full-size Series console.", storage="1TB", featured=True)
console("Nintendo Switch", "Nintendo", "Nintendo", "Nintendo Switch", 2400, {"Screen": "6.2-inch LCD", "Storage": "32 GB"}, "Pre-owned original Switch.", cond="used", storage="32GB", photo="Nintendo-Switch-Console-Docked-wJoyConRB.jpg")
console("Nintendo Switch OLED", "Nintendo", "Nintendo", "Nintendo Switch OLED", 3300, {"Screen": "7-inch OLED", "Storage": "64 GB"}, "Switch with a larger OLED screen.", disc=6, storage="64GB", popular=True)
console("Nintendo Switch 2", "Nintendo", "Nintendo", "Nintendo Switch 2", 4700, {"Screen": "7.9-inch LCD, up to 120 Hz", "Storage": "256 GB"}, "Nintendo's newer hybrid console.", storage="256GB", featured=True, new=True)


def iphone(m, price, cond, storage, colour, screen, chip, cam, **k):
    add(f"Apple {m} {storage}", "phones", "Apple", "Apple", m, price, cond,
        specs={"Display": screen, "Chip": chip, "Rear cameras": cam, "Storage": storage},
        storage=storage, colour=colour, desc=f"{m}. Confirm colour, network status and box contents before listing.", **k)


iphone("iPhone XR", 1300, "used", "64GB", "Black", "6.1-inch LCD", "A12 Bionic", "Single 12 MP")
iphone("iPhone 11", 1700, "used", "64GB", "White", "6.1-inch LCD", "A13 Bionic", "Dual 12 MP", popular=True)
iphone("iPhone 11 Pro", 2200, "refurbished", "64GB", "Silver", "5.8-inch OLED", "A13 Bionic", "Triple 12 MP")
iphone("iPhone 12", 2300, "refurbished", "128GB", "Blue", "6.1-inch OLED", "A14 Bionic", "Dual 12 MP")
iphone("iPhone 12 Pro", 2900, "used", "128GB", "Graphite", "6.1-inch OLED", "A14 Bionic", "Triple 12 MP")
iphone("iPhone 13", 3000, "refurbished", "128GB", "Midnight", "6.1-inch OLED", "A15 Bionic", "Dual 12 MP", disc=5, popular=True)
iphone("iPhone 13 Pro", 3600, "used", "128GB", "Sierra Blue", "6.1-inch OLED 120 Hz", "A15 Bionic", "Triple 12 MP")
iphone("iPhone 14", 3800, "refurbished", "128GB", "Starlight", "6.1-inch OLED", "A15 Bionic", "Dual 12 MP")
iphone("iPhone 14 Pro Max", 5600, "used", "256GB", "Deep Purple", "6.7-inch OLED 120 Hz", "A16 Bionic", "Triple, 48 MP main")
iphone("iPhone 15", 4900, "new", "128GB", "Pink", "6.1-inch OLED", "A16 Bionic", "Dual, 48 MP main", disc=7)
iphone("iPhone 15 Pro", 5800, "used", "128GB", "Natural Titanium", "6.1-inch OLED 120 Hz", "A17 Pro", "Triple, 48 MP main")
iphone("iPhone 15 Pro Max", 6600, "refurbished", "256GB", "Black Titanium", "6.7-inch OLED 120 Hz", "A17 Pro", "Triple, 48 MP main")
iphone("iPhone 16", 6200, "new", "128GB", "Ultramarine", "6.1-inch OLED", "A18", "Dual, 48 MP main", disc=5)
iphone("iPhone 16 Pro", 8000, "new", "128GB", "Desert Titanium", "6.3-inch OLED 120 Hz", "A18 Pro", "Triple, 48 MP main")
iphone("iPhone 16 Pro Max", 9200, "new", "256GB", "Black Titanium", "6.9-inch OLED 120 Hz", "A18 Pro", "Triple, 48 MP main", disc=4)
iphone("iPhone 17", 7200, "new", "256GB", "Lavender", "6.3-inch OLED 120 Hz", "A19", "Dual 48 MP", featured=True, new=True)
iphone("iPhone 17 Pro", 10500, "new", "256GB", "Deep Blue", "6.3-inch OLED 120 Hz", "A19 Pro", "Triple 48 MP", new=True)
iphone("iPhone 17 Pro Max", 11800, "new", "256GB", "Cosmic Orange", "6.9-inch OLED 120 Hz", "A19 Pro", "Triple 48 MP", featured=True, new=True)


def samsung(m, series, price, storage, screen, cond="new", **k):
    add(f"Samsung {m} {storage}", "phones", "Samsung", "Samsung", m, price, cond,
        specs={"Series": series, "Display": screen, "Storage": storage}, storage=storage,
        desc=f"{m}. Confirm colour and regional model before listing.", **k)


samsung("Galaxy S24", "Galaxy S", 4400, "128GB", "6.2-inch AMOLED 120 Hz", cond="refurbished")
samsung("Galaxy S25", "Galaxy S", 6200, "128GB", "6.2-inch AMOLED 120 Hz", disc=8, popular=True)
samsung("Galaxy S25 Ultra", "Galaxy S", 9500, "256GB", "6.9-inch AMOLED 120 Hz", featured=True, disc=5)
samsung("Galaxy Z Fold7", "Galaxy Z Fold", 13500, "256GB", "8.0-inch inner AMOLED", new=True)
samsung("Galaxy Z Flip7", "Galaxy Z Flip", 7800, "256GB", "6.9-inch inner AMOLED", new=True, disc=6)
samsung("Galaxy A16", "Galaxy A", 1300, "128GB", "6.7-inch AMOLED", popular=True)
samsung("Galaxy A36 5G", "Galaxy A", 2500, "128GB", "6.7-inch AMOLED 120 Hz", disc=4)
samsung("Galaxy A56 5G", "Galaxy A", 3200, "256GB", "6.7-inch AMOLED 120 Hz")


def pc(name, tier, price, parts, **k):
    keys = ["CPU", "GPU", "RAM", "Storage", "Motherboard", "PSU", "Case", "Cooling"]
    specs = dict(zip(keys, parts))
    specs["Operating system"] = "Windows 11 Home (licence to be confirmed)"
    add(name, "gaming-pcs", tier, "Custom Build", name, price, specs=specs, demo=2,
        desc="Example build. Confirm parts and price with your supplier before sale.", **k)


pc("Ember Budget Gaming PC", "Budget", 5200, ["AMD Ryzen 5 5600", "AMD Radeon RX 6600 8GB", "16GB DDR4-3200", "1TB NVMe SSD", "MSI B550M PRO-VDH WiFi", "Corsair CX550", "Montech AIR 100", "Thermalright Assassin X 120"])
pc("Forge Entry Gaming PC", "Entry-level", 7200, ["AMD Ryzen 5 7600", "NVIDIA GeForce RTX 5060 8GB", "16GB DDR5-6000", "1TB NVMe SSD", "Gigabyte B650M Gaming WiFi", "Corsair CX650", "Montech AIR 903", "Thermalright Peerless Assassin 120"], popular=True)
pc("Vector Mid-Range Gaming PC", "Mid-range", 11500, ["AMD Ryzen 7 7700X", "NVIDIA GeForce RTX 5070 12GB", "32GB DDR5-6000", "1TB NVMe SSD", "MSI B650 Tomahawk WiFi", "Corsair RM750e", "Corsair 4000D Airflow", "DeepCool AK620"], featured=True, disc=5)
pc("Titan High-Performance Gaming PC", "High-performance", 17500, ["AMD Ryzen 7 7800X3D", "NVIDIA GeForce RTX 5070 Ti 16GB", "32GB DDR5-6000", "2TB NVMe SSD", "ASUS TUF Gaming B650-Plus WiFi", "Corsair RM850x", "NZXT H7 Flow", "Arctic Liquid Freezer III 360"], featured=True)
pc("Zenith Enthusiast Gaming PC", "Enthusiast", 36000, ["AMD Ryzen 7 9800X3D", "NVIDIA GeForce RTX 5090 32GB", "64GB DDR5-6000", "4TB NVMe SSD", "ASUS ROG Strix X870E-E Gaming WiFi", "Corsair HX1200i", "Lian Li O11 Dynamic EVO", "Arctic Liquid Freezer III 360"], new=True)


def game(title, platform, price, brand, **k):
    add(f"{title} ({platform})", "games", platform, brand, title, price,
        specs={"Platform": platform, "Format": "Physical; confirm edition and region"}, desc=f"{title} for {platform}.", **k)


game("God of War Ragnarök", "PS4", 350, "Sony")
game("The Last of Us Part II", "PS4", 250, "Sony", cond="used")
game("Marvel's Spider-Man 2", "PS5", 450, "Sony", popular=True, disc=10)
game("Astro Bot", "PS5", 420, "Sony", popular=True)
game("EA Sports FC 26", "PS5", 450, "Electronic Arts", new=True)
game("Forza Horizon 5", "Xbox", 350, "Xbox Game Studios", popular=True)
game("Halo Infinite", "Xbox", 250, "Xbox Game Studios", disc=10)
game("Mario Kart World", "Nintendo", 550, "Nintendo", featured=True, new=True)
game("The Legend of Zelda: Tears of the Kingdom", "Nintendo", 500, "Nintendo", popular=True)
game("Super Mario Bros. Wonder", "Nintendo", 420, "Nintendo")


def gear(name, sub, brand, price, specs, **k):
    add(name, "electronics", sub, brand, name.replace(brand, "").strip(), price, specs=specs,
        desc=f"{name}. Confirm the exact variant with your supplier.", **k)


gear("LG UltraGear 27GS75Q Monitor", "Gaming monitors", "LG", 2300, {"Size": "27-inch", "Resolution": "2560 x 1440"}, disc=8, featured=True)
gear("Samsung Odyssey G5 32-inch Monitor", "Gaming monitors", "Samsung", 2800, {"Size": "32-inch", "Resolution": "2560 x 1440"})
gear("Redragon K552 Keyboard", "Keyboards", "Redragon", 350, {"Type": "Mechanical, tenkeyless"})
gear("Logitech G502 HERO Mouse", "Gaming mice", "Logitech", 420, {"Connection": "Wired USB"}, disc=10, popular=True)
gear("Logitech G305 Wireless Mouse", "Gaming mice", "Logitech", 380, {"Connection": "2.4 GHz wireless"})
gear("HyperX Cloud III Headset", "Headsets", "HyperX", 750, {"Type": "Over-ear, wired"}, disc=5)
gear("Sony DualSense Wireless Controller", "Controllers", "Sony", 650, {"Compatibility": "PS5"}, popular=True)
gear("Xbox Wireless Controller", "Controllers", "Microsoft", 550, {"Compatibility": "Xbox, Windows"})
gear("JBL Flip 6 Speaker", "Speakers", "JBL", 850, {"Type": "Portable Bluetooth"}, disc=7)
gear("Samsung 990 EVO Plus 1TB SSD", "SSDs", "Samsung", 850, {"Capacity": "1 TB", "Interface": "NVMe M.2"})
gear("Corsair Vengeance 32GB DDR5 Kit", "Computer components", "Corsair", 1400, {"Capacity": "32 GB (2 x 16 GB)"})
gear("Anker 20W USB-C Charger", "Chargers", "Anker", 140, {"Output": "20 W USB-C"})
gear("Anker USB-C to USB-C Cable", "Cables", "Anker", 90, {"Connectors": "USB-C to USB-C"})
gear("SanDisk Ultra 128GB microSD Card", "Storage devices", "SanDisk", 130, {"Capacity": "128 GB"})
gear("TP-Link Archer AX23 Router", "Other electronics", "TP-Link", 600, {"Standard": "Wi-Fi 6"})

json.dump(P, open("src/data/products.json", "w"), indent=1, ensure_ascii=False)


def q(v):
    if v is None:
        return "null"
    if isinstance(v, bool):
        return str(v).lower()
    if isinstance(v, int):
        return str(v)
    return "'" + str(v).replace("'", "''") + "'"


out = ["-- SAMPLE catalogue. Prices are unverified estimates. Stock is 0 and unverified on purpose:",
       "-- nothing can be bought until you confirm stock in the admin dashboard. Run after schema.sql."]
for p in P:
    cols = dict(slug=p["slug"], name=p["name"], category=p["category"], subcategory=p["subcategory"],
                brand=p["brand"], model=p["model"], condition=p["condition"], price_cents=p["price"] * 100,
                discount_percent=p["discountPercent"], colour=p["colour"], storage=p["storage"],
                description=p["description"], image_credit=p["imageCredit"], featured=p["featured"],
                popular=p["popular"], is_new=p["isNew"])
    values = [q(v) for v in cols.values()]
    values.append(q(json.dumps(p["specs"], ensure_ascii=False)) + "::jsonb")
    values.append("array[" + ",".join(map(q, p["images"])) + "]::text[]" if p["images"] else "'{}'::text[]")
    out.append(f"insert into public.products ({','.join(cols)},specs,images) values ({','.join(values)}) on conflict (slug) do nothing;")
open("supabase/seed.sql", "w").write("\n".join(out) + "\n")
print(len(P), "products,", len({p["slug"] for p in P}), "unique")
