import json
import re

# Parfümleri cinsiyete göre sınıflandırma
# Fragrantica ve genel bilgiye dayanarak
perfume_gender = {
    # FRESH
    "Amouage Love Delight EDP 100ml": "unisex",
    "Armani Acqua Di Gio Elixir 50 ML": "erkek",
    "Armani Acqua di Gio Profondo EDP 100 ML": "erkek",
    "Armani Acqua di Gio Profumo Parfum 100 ML": "erkek",
    "Azzaro Forever Wanted Elixir 100ml": "erkek",
    "Boss Bottled Triumph Elixir 100 ML": "erkek",
    "Dior Sauvage EAU Forte 100 ML": "erkek",
    "Gucci Guilty Elixir 60 ML": "erkek",
    "Gucci Guilty Elixir Pour Femme 60ML": "kadın",
    "Hugo Boss The Scent Elixir 100ml": "erkek",
    "Jean Paul Gaultier Le Beau Le Parfum 120ML": "erkek",
    "Kay Ali Lemon Sugar 14 EDP 100ML": "unisex",
    "Louis Vuitton Dans La Peau EDP 100 ML": "unisex",
    "Paco Rabanne Phantom Elixir İntense 100ml": "erkek",
    "Parfums De Marley Greenly EDP 120 ML": "erkek",
    "Versace Man Eau Fraiche Extreme EDP 100 ML": "erkek",
    "Victorias Secret Tease Candy Noir EDP 50 ML": "kadın",
    "Victorias Secret Tease EDP 100ML": "kadın",
    "YSL Libre Parfum de Peau 90ML": "kadın",
    "YSL Y Elixir 100ml": "erkek",
    
    # FLORAL
    "Armaf Club de Nuit İntense Woman EDP 100 ML": "kadın",
    "Carolina Herrera Good Girl Blush EDP": "kadın",
    "Carolina Herrera Good Girl EDP": "kadın",
    "Creed Spring Flower EDP": "kadın",
    "Guccı Flora Gorgeus Magnolia EDP 100 ML": "kadın",
    "Gucci Flora Gorgeus Gardenia EDP 100 ML": "kadın",
    "Gucci Flora Gorgeus Jasmine EDP 100ml": "kadın",
    "Gucci Flora Gorgeus Orchid EDP 100 ML": "kadın",
    "Inito Atomic Rose EDP 90 ML": "kadın",
    "Kay Ali Fleur Majesty Rose Royale 31 EDP 100ml": "kadın",
    "Kay Ali Rose Royale 31 EDP 100 ML": "kadın",
    "Kilian Good Girl Gone Bad EDP 50 ML": "kadın",
    "Kilian Roses On İce EDP": "kadın",
    "Lancome  Idole Peachn Roses EDP 100ml": "kadın",
    "Narciso Rodriguez Musc Noir Rose For Her EDP 100 ML": "kadın",
    "Narciso Rodriguez Rose Epicee EDP 100 ML": "kadın",
    "Paco Rabanne Rose 1969": "unisex",
    "Penhaligons Duchess Rose EDP 75 ML": "kadın",
    "Tom Ford Rose Exposed EDP 100 ML": "unisex",
    "Versace Dylan Blush Pink EDP": "kadın",
    
    # WOODY
    "Bvlgari Man Glacial Essence": "erkek",
    "Bvlgari Man Wood Essence EDP 100 ML": "erkek",
    "Francis Kurdjian Oud EDP": "unisex",
    "Gucci İntense Oud EDP 90ml": "unisex",
    "Inito Oud For Greatness EDP 100 ML": "erkek",
    "Louis Vuitton Cosmic Cloud EDP 100 ML": "unisex",
    "Mancera Aoud Blue Notes EDP 120ML": "erkek",
    "Mancera Aoud Cafe EDP 120 ML": "erkek",
    "Mancera Aoud Vanille EDP 120 ML": "unisex",
    "Mancera kumkat Wood EDP 120 ML": "erkek",
    "Mancera Red Tobacco EDP 120ml": "erkek",
    "Mancera Sand Aoud EDP 120 ML": "erkek",
    "Miss Dior Essence EDP 80ml": "kadın",
    "Tom Ford Ombre Leather EDP 100 ML": "unisex",
    "Tom Ford Tobacco Vanille EDP 100 ML": "unisex",
    
    # AMBER
    "Armani Stronger With You İntensly EDP": "erkek",
    "Gıvenchy Lınterdit EDP Intense": "kadın",
    "Gucci Guilty Pour Homme": "erkek",
    "Kay Ali Amber 23 EDP 100ML": "unisex",
    "Matiere Premiere Vanilla Powder Extrait de Parfum 100ml": "unisex",
    "NYC Bond No9 New York Amber": "unisex",
    "NYC Bond No9 New York Musk": "unisex",
    "Stephane Ambert Lucas God Of Fire": "erkek",
    "Stephane Ambert Lucas Pink Boa": "kadın",
    "Stephane Ambert Lucas Sand Dance": "unisex",
    "Stephane Ambert Lucas Venom Incarnat": "kadın",
}

# Orijinal JSON'u oku
with open('/home/ubuntu/parfum-bulucu/client/src/products.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

# Yeni format oluştur: [name, link, gender]
new_data = {}
for category, perfumes in data.items():
    new_data[category] = []
    for name, link in perfumes:
        gender = perfume_gender.get(name, "unisex")
        new_data[category].append([name, link, gender])

# Yeni JSON'u yaz
with open('/home/ubuntu/parfum-bulucu/client/src/products.json', 'w', encoding='utf-8') as f:
    json.dump(new_data, f, ensure_ascii=False, indent=2)

print("✓ Parfümler cinsiyete göre sınıflandırıldı")
print(f"Toplam: {sum(len(v) for v in new_data.values())} parfüm")
