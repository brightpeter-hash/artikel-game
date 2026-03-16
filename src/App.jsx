import { useState, useEffect, useCallback, useRef } from "react";

const ALL_WORDS = [
  // ── FAMILY & PEOPLE ──
  { word: "Vater", article: "der", meaning: "father", category: "Familie" },
  { word: "Mutter", article: "die", meaning: "mother", category: "Familie" },
  { word: "Bruder", article: "der", meaning: "brother", category: "Familie" },
  { word: "Schwester", article: "die", meaning: "sister", category: "Familie" },
  { word: "Sohn", article: "der", meaning: "son", category: "Familie" },
  { word: "Tochter", article: "die", meaning: "daughter", category: "Familie" },
  { word: "Mann", article: "der", meaning: "man / husband", category: "Familie" },
  { word: "Frau", article: "die", meaning: "woman / wife", category: "Familie" },
  { word: "Kind", article: "das", meaning: "child", category: "Familie" },
  { word: "Baby", article: "das", meaning: "baby", category: "Familie" },
  { word: "Großvater", article: "der", meaning: "grandfather", category: "Familie" },
  { word: "Großmutter", article: "die", meaning: "grandmother", category: "Familie" },
  { word: "Enkel", article: "der", meaning: "grandson", category: "Familie" },
  { word: "Enkelin", article: "die", meaning: "granddaughter", category: "Familie" },
  { word: "Onkel", article: "der", meaning: "uncle", category: "Familie" },
  { word: "Tante", article: "die", meaning: "aunt", category: "Familie" },
  { word: "Cousin", article: "der", meaning: "male cousin", category: "Familie" },
  { word: "Cousine", article: "die", meaning: "female cousin", category: "Familie" },
  { word: "Freund", article: "der", meaning: "friend / boyfriend", category: "Familie" },
  { word: "Freundin", article: "die", meaning: "friend / girlfriend", category: "Familie" },
  { word: "Nachbar", article: "der", meaning: "neighbor (m)", category: "Familie" },
  { word: "Nachbarin", article: "die", meaning: "neighbor (f)", category: "Familie" },
  { word: "Zwilling", article: "der", meaning: "twin", category: "Familie" },
  { word: "Verwandte", article: "der", meaning: "relative", category: "Familie" },

  // ── PROFESSIONS ──
  { word: "Arzt", article: "der", meaning: "doctor (m)", category: "Berufe" },
  { word: "Ärztin", article: "die", meaning: "doctor (f)", category: "Berufe" },
  { word: "Lehrer", article: "der", meaning: "teacher (m)", category: "Berufe" },
  { word: "Lehrerin", article: "die", meaning: "teacher (f)", category: "Berufe" },
  { word: "Chef", article: "der", meaning: "boss (m)", category: "Berufe" },
  { word: "Chefin", article: "die", meaning: "boss (f)", category: "Berufe" },
  { word: "Kollege", article: "der", meaning: "colleague (m)", category: "Berufe" },
  { word: "Kollegin", article: "die", meaning: "colleague (f)", category: "Berufe" },
  { word: "Polizist", article: "der", meaning: "police officer (m)", category: "Berufe" },
  { word: "Polizistin", article: "die", meaning: "police officer (f)", category: "Berufe" },
  { word: "Feuerwehrmann", article: "der", meaning: "firefighter", category: "Berufe" },
  { word: "Krankenschwester", article: "die", meaning: "nurse (f)", category: "Berufe" },
  { word: "Krankenpfleger", article: "der", meaning: "nurse (m)", category: "Berufe" },
  { word: "Ingenieur", article: "der", meaning: "engineer (m)", category: "Berufe" },
  { word: "Ingenieurin", article: "die", meaning: "engineer (f)", category: "Berufe" },
  { word: "Anwalt", article: "der", meaning: "lawyer (m)", category: "Berufe" },
  { word: "Anwältin", article: "die", meaning: "lawyer (f)", category: "Berufe" },
  { word: "Richter", article: "der", meaning: "judge (m)", category: "Berufe" },
  { word: "Koch", article: "der", meaning: "cook / chef (m)", category: "Berufe" },
  { word: "Köchin", article: "die", meaning: "cook / chef (f)", category: "Berufe" },
  { word: "Kellner", article: "der", meaning: "waiter", category: "Berufe" },
  { word: "Kellnerin", article: "die", meaning: "waitress", category: "Berufe" },
  { word: "Verkäufer", article: "der", meaning: "salesperson (m)", category: "Berufe" },
  { word: "Verkäuferin", article: "die", meaning: "salesperson (f)", category: "Berufe" },
  { word: "Fahrer", article: "der", meaning: "driver (m)", category: "Berufe" },
  { word: "Fahrerin", article: "die", meaning: "driver (f)", category: "Berufe" },
  { word: "Bauer", article: "der", meaning: "farmer (m)", category: "Berufe" },
  { word: "Bäuerin", article: "die", meaning: "farmer (f)", category: "Berufe" },
  { word: "Künstler", article: "der", meaning: "artist (m)", category: "Berufe" },
  { word: "Schüler", article: "der", meaning: "pupil (m)", category: "Berufe" },
  { word: "Student", article: "der", meaning: "student (m)", category: "Berufe" },
  { word: "Studentin", article: "die", meaning: "student (f)", category: "Berufe" },

  // ── BODY ──
  { word: "Kopf", article: "der", meaning: "head", category: "Körper" },
  { word: "Gesicht", article: "das", meaning: "face", category: "Körper" },
  { word: "Auge", article: "das", meaning: "eye", category: "Körper" },
  { word: "Ohr", article: "das", meaning: "ear", category: "Körper" },
  { word: "Nase", article: "die", meaning: "nose", category: "Körper" },
  { word: "Mund", article: "der", meaning: "mouth", category: "Körper" },
  { word: "Lippe", article: "die", meaning: "lip", category: "Körper" },
  { word: "Zahn", article: "der", meaning: "tooth", category: "Körper" },
  { word: "Zunge", article: "die", meaning: "tongue", category: "Körper" },
  { word: "Kinn", article: "das", meaning: "chin", category: "Körper" },
  { word: "Stirn", article: "die", meaning: "forehead", category: "Körper" },
  { word: "Wange", article: "die", meaning: "cheek", category: "Körper" },
  { word: "Hals", article: "der", meaning: "neck / throat", category: "Körper" },
  { word: "Schulter", article: "die", meaning: "shoulder", category: "Körper" },
  { word: "Arm", article: "der", meaning: "arm", category: "Körper" },
  { word: "Ellbogen", article: "der", meaning: "elbow", category: "Körper" },
  { word: "Hand", article: "die", meaning: "hand", category: "Körper" },
  { word: "Finger", article: "der", meaning: "finger", category: "Körper" },
  { word: "Daumen", article: "der", meaning: "thumb", category: "Körper" },
  { word: "Nagel", article: "der", meaning: "nail", category: "Körper" },
  { word: "Brust", article: "die", meaning: "chest", category: "Körper" },
  { word: "Rücken", article: "der", meaning: "back", category: "Körper" },
  { word: "Bauch", article: "der", meaning: "stomach / belly", category: "Körper" },
  { word: "Hüfte", article: "die", meaning: "hip", category: "Körper" },
  { word: "Bein", article: "das", meaning: "leg", category: "Körper" },
  { word: "Knie", article: "das", meaning: "knee", category: "Körper" },
  { word: "Knöchel", article: "der", meaning: "ankle", category: "Körper" },
  { word: "Fuß", article: "der", meaning: "foot", category: "Körper" },
  { word: "Zehe", article: "die", meaning: "toe", category: "Körper" },
  { word: "Herz", article: "das", meaning: "heart", category: "Körper" },
  { word: "Lunge", article: "die", meaning: "lung", category: "Körper" },
  { word: "Magen", article: "der", meaning: "stomach", category: "Körper" },
  { word: "Leber", article: "die", meaning: "liver", category: "Körper" },
  { word: "Niere", article: "die", meaning: "kidney", category: "Körper" },
  { word: "Knochen", article: "der", meaning: "bone", category: "Körper" },
  { word: "Muskel", article: "der", meaning: "muscle", category: "Körper" },
  { word: "Haut", article: "die", meaning: "skin", category: "Körper" },
  { word: "Haar", article: "das", meaning: "hair", category: "Körper" },
  { word: "Blut", article: "das", meaning: "blood", category: "Körper" },
  { word: "Gehirn", article: "das", meaning: "brain", category: "Körper" },

  // ── FOOD ──
  { word: "Brot", article: "das", meaning: "bread", category: "Essen" },
  { word: "Brötchen", article: "das", meaning: "bread roll", category: "Essen" },
  { word: "Butter", article: "die", meaning: "butter", category: "Essen" },
  { word: "Käse", article: "der", meaning: "cheese", category: "Essen" },
  { word: "Ei", article: "das", meaning: "egg", category: "Essen" },
  { word: "Fleisch", article: "das", meaning: "meat", category: "Essen" },
  { word: "Wurst", article: "die", meaning: "sausage", category: "Essen" },
  { word: "Schinken", article: "der", meaning: "ham", category: "Essen" },
  { word: "Huhn", article: "das", meaning: "chicken", category: "Essen" },
  { word: "Fisch", article: "der", meaning: "fish", category: "Essen" },
  { word: "Lachs", article: "der", meaning: "salmon", category: "Essen" },
  { word: "Thunfisch", article: "der", meaning: "tuna", category: "Essen" },
  { word: "Reis", article: "der", meaning: "rice", category: "Essen" },
  { word: "Nudel", article: "die", meaning: "noodle / pasta", category: "Essen" },
  { word: "Suppe", article: "die", meaning: "soup", category: "Essen" },
  { word: "Salat", article: "der", meaning: "salad / lettuce", category: "Essen" },
  { word: "Sandwich", article: "das", meaning: "sandwich", category: "Essen" },
  { word: "Pizza", article: "die", meaning: "pizza", category: "Essen" },
  { word: "Kuchen", article: "der", meaning: "cake", category: "Essen" },
  { word: "Torte", article: "die", meaning: "tart / layer cake", category: "Essen" },
  { word: "Keks", article: "der", meaning: "biscuit / cookie", category: "Essen" },
  { word: "Schokolade", article: "die", meaning: "chocolate", category: "Essen" },
  { word: "Eis", article: "das", meaning: "ice cream", category: "Essen" },
  { word: "Marmelade", article: "die", meaning: "jam", category: "Essen" },
  { word: "Honig", article: "der", meaning: "honey", category: "Essen" },
  { word: "Zucker", article: "der", meaning: "sugar", category: "Essen" },
  { word: "Salz", article: "das", meaning: "salt", category: "Essen" },
  { word: "Pfeffer", article: "der", meaning: "pepper", category: "Essen" },
  { word: "Öl", article: "das", meaning: "oil", category: "Essen" },
  { word: "Essig", article: "der", meaning: "vinegar", category: "Essen" },
  { word: "Senf", article: "der", meaning: "mustard", category: "Essen" },
  { word: "Soße", article: "die", meaning: "sauce / gravy", category: "Essen" },

  // ── VEGETABLES & FRUIT ──
  { word: "Apfel", article: "der", meaning: "apple", category: "Obst & Gemüse" },
  { word: "Banane", article: "die", meaning: "banana", category: "Obst & Gemüse" },
  { word: "Orange", article: "die", meaning: "orange", category: "Obst & Gemüse" },
  { word: "Zitrone", article: "die", meaning: "lemon", category: "Obst & Gemüse" },
  { word: "Erdbeere", article: "die", meaning: "strawberry", category: "Obst & Gemüse" },
  { word: "Trauben", article: "die", meaning: "grapes", category: "Obst & Gemüse" },
  { word: "Kirsche", article: "die", meaning: "cherry", category: "Obst & Gemüse" },
  { word: "Birne", article: "die", meaning: "pear", category: "Obst & Gemüse" },
  { word: "Pfirsich", article: "der", meaning: "peach", category: "Obst & Gemüse" },
  { word: "Melone", article: "die", meaning: "melon", category: "Obst & Gemüse" },
  { word: "Ananas", article: "die", meaning: "pineapple", category: "Obst & Gemüse" },
  { word: "Mango", article: "die", meaning: "mango", category: "Obst & Gemüse" },
  { word: "Tomate", article: "die", meaning: "tomato", category: "Obst & Gemüse" },
  { word: "Kartoffel", article: "die", meaning: "potato", category: "Obst & Gemüse" },
  { word: "Karotte", article: "die", meaning: "carrot", category: "Obst & Gemüse" },
  { word: "Zwiebel", article: "die", meaning: "onion", category: "Obst & Gemüse" },
  { word: "Knoblauch", article: "der", meaning: "garlic", category: "Obst & Gemüse" },
  { word: "Paprika", article: "die", meaning: "bell pepper", category: "Obst & Gemüse" },
  { word: "Gurke", article: "die", meaning: "cucumber", category: "Obst & Gemüse" },
  { word: "Zucchini", article: "die", meaning: "zucchini", category: "Obst & Gemüse" },
  { word: "Kohl", article: "der", meaning: "cabbage", category: "Obst & Gemüse" },
  { word: "Spinat", article: "der", meaning: "spinach", category: "Obst & Gemüse" },
  { word: "Pilz", article: "der", meaning: "mushroom", category: "Obst & Gemüse" },
  { word: "Mais", article: "der", meaning: "corn", category: "Obst & Gemüse" },
  { word: "Erbse", article: "die", meaning: "pea", category: "Obst & Gemüse" },
  { word: "Bohne", article: "die", meaning: "bean", category: "Obst & Gemüse" },

  // ── DRINKS ──
  { word: "Wasser", article: "das", meaning: "water", category: "Getränke" },
  { word: "Milch", article: "die", meaning: "milk", category: "Getränke" },
  { word: "Saft", article: "der", meaning: "juice", category: "Getränke" },
  { word: "Kaffee", article: "der", meaning: "coffee", category: "Getränke" },
  { word: "Tee", article: "der", meaning: "tea", category: "Getränke" },
  { word: "Wein", article: "der", meaning: "wine", category: "Getränke" },
  { word: "Bier", article: "das", meaning: "beer", category: "Getränke" },
  { word: "Sekt", article: "der", meaning: "sparkling wine", category: "Getränke" },
  { word: "Schnaps", article: "der", meaning: "schnapps", category: "Getränke" },
  { word: "Limonade", article: "die", meaning: "lemonade / soda", category: "Getränke" },
  { word: "Smoothie", article: "der", meaning: "smoothie", category: "Getränke" },
  { word: "Kakao", article: "der", meaning: "hot chocolate", category: "Getränke" },

  // ── KITCHEN ──
  { word: "Küche", article: "die", meaning: "kitchen", category: "Küche" },
  { word: "Herd", article: "der", meaning: "stove / cooker", category: "Küche" },
  { word: "Backofen", article: "der", meaning: "oven", category: "Küche" },
  { word: "Kühlschrank", article: "der", meaning: "fridge", category: "Küche" },
  { word: "Gefrierschrank", article: "der", meaning: "freezer", category: "Küche" },
  { word: "Spüle", article: "die", meaning: "kitchen sink", category: "Küche" },
  { word: "Spülmaschine", article: "die", meaning: "dishwasher", category: "Küche" },
  { word: "Mikrowelle", article: "die", meaning: "microwave", category: "Küche" },
  { word: "Toaster", article: "der", meaning: "toaster", category: "Küche" },
  { word: "Wasserkocher", article: "der", meaning: "kettle", category: "Küche" },
  { word: "Mixer", article: "der", meaning: "blender / mixer", category: "Küche" },
  { word: "Kaffeemaschine", article: "die", meaning: "coffee machine", category: "Küche" },
  { word: "Pfanne", article: "die", meaning: "frying pan", category: "Küche" },
  { word: "Topf", article: "der", meaning: "pot", category: "Küche" },
  { word: "Messer", article: "das", meaning: "knife", category: "Küche" },
  { word: "Gabel", article: "die", meaning: "fork", category: "Küche" },
  { word: "Löffel", article: "der", meaning: "spoon", category: "Küche" },
  { word: "Teller", article: "der", meaning: "plate", category: "Küche" },
  { word: "Schüssel", article: "die", meaning: "bowl", category: "Küche" },
  { word: "Glas", article: "das", meaning: "glass", category: "Küche" },
  { word: "Tasse", article: "die", meaning: "cup / mug", category: "Küche" },
  { word: "Flasche", article: "die", meaning: "bottle", category: "Küche" },
  { word: "Dose", article: "die", meaning: "can / tin", category: "Küche" },
  { word: "Schneidebrett", article: "das", meaning: "chopping board", category: "Küche" },
  { word: "Küchenrolle", article: "die", meaning: "kitchen roll", category: "Küche" },

  // ── HOME ──
  { word: "Haus", article: "das", meaning: "house", category: "Zuhause" },
  { word: "Wohnung", article: "die", meaning: "apartment / flat", category: "Zuhause" },
  { word: "Zimmer", article: "das", meaning: "room", category: "Zuhause" },
  { word: "Schlafzimmer", article: "das", meaning: "bedroom", category: "Zuhause" },
  { word: "Wohnzimmer", article: "das", meaning: "living room", category: "Zuhause" },
  { word: "Badezimmer", article: "das", meaning: "bathroom", category: "Zuhause" },
  { word: "Esszimmer", article: "das", meaning: "dining room", category: "Zuhause" },
  { word: "Flur", article: "der", meaning: "hallway", category: "Zuhause" },
  { word: "Keller", article: "der", meaning: "basement / cellar", category: "Zuhause" },
  { word: "Dachboden", article: "der", meaning: "attic", category: "Zuhause" },
  { word: "Dach", article: "das", meaning: "roof", category: "Zuhause" },
  { word: "Wand", article: "die", meaning: "wall", category: "Zuhause" },
  { word: "Boden", article: "der", meaning: "floor", category: "Zuhause" },
  { word: "Decke", article: "die", meaning: "ceiling", category: "Zuhause" },
  { word: "Tür", article: "die", meaning: "door", category: "Zuhause" },
  { word: "Fenster", article: "das", meaning: "window", category: "Zuhause" },
  { word: "Treppe", article: "die", meaning: "stairs", category: "Zuhause" },
  { word: "Aufzug", article: "der", meaning: "elevator / lift", category: "Zuhause" },
  { word: "Balkon", article: "der", meaning: "balcony", category: "Zuhause" },
  { word: "Garten", article: "der", meaning: "garden", category: "Zuhause" },
  { word: "Garage", article: "die", meaning: "garage", category: "Zuhause" },
  { word: "Briefkasten", article: "der", meaning: "letterbox", category: "Zuhause" },
  { word: "Schlüssel", article: "der", meaning: "key", category: "Zuhause" },
  { word: "Schloss", article: "das", meaning: "lock / castle", category: "Zuhause" },
  { word: "Klingel", article: "die", meaning: "doorbell", category: "Zuhause" },

  // ── FURNITURE ──
  { word: "Bett", article: "das", meaning: "bed", category: "Möbel" },
  { word: "Sofa", article: "das", meaning: "sofa", category: "Möbel" },
  { word: "Couch", article: "die", meaning: "couch", category: "Möbel" },
  { word: "Stuhl", article: "der", meaning: "chair", category: "Möbel" },
  { word: "Sessel", article: "der", meaning: "armchair", category: "Möbel" },
  { word: "Tisch", article: "der", meaning: "table", category: "Möbel" },
  { word: "Schrank", article: "der", meaning: "wardrobe / cupboard", category: "Möbel" },
  { word: "Regal", article: "das", meaning: "shelf / bookcase", category: "Möbel" },
  { word: "Kommode", article: "die", meaning: "chest of drawers", category: "Möbel" },
  { word: "Schreibtisch", article: "der", meaning: "desk", category: "Möbel" },
  { word: "Spiegel", article: "der", meaning: "mirror", category: "Möbel" },
  { word: "Lampe", article: "die", meaning: "lamp", category: "Möbel" },
  { word: "Teppich", article: "der", meaning: "carpet / rug", category: "Möbel" },
  { word: "Vorhang", article: "der", meaning: "curtain", category: "Möbel" },
  { word: "Kissen", article: "das", meaning: "pillow / cushion", category: "Möbel" },
  { word: "Decke", article: "die", meaning: "blanket", category: "Möbel" },
  { word: "Bücherregal", article: "das", meaning: "bookshelf", category: "Möbel" },
  { word: "Nachttisch", article: "der", meaning: "bedside table", category: "Möbel" },

  // ── BATHROOM ──
  { word: "Badewanne", article: "die", meaning: "bathtub", category: "Badezimmer" },
  { word: "Dusche", article: "die", meaning: "shower", category: "Badezimmer" },
  { word: "Toilette", article: "die", meaning: "toilet", category: "Badezimmer" },
  { word: "Waschbecken", article: "das", meaning: "washbasin / sink", category: "Badezimmer" },
  { word: "Handtuch", article: "das", meaning: "towel", category: "Badezimmer" },
  { word: "Seife", article: "die", meaning: "soap", category: "Badezimmer" },
  { word: "Shampoo", article: "das", meaning: "shampoo", category: "Badezimmer" },
  { word: "Zahnbürste", article: "die", meaning: "toothbrush", category: "Badezimmer" },
  { word: "Zahnpasta", article: "die", meaning: "toothpaste", category: "Badezimmer" },
  { word: "Kamm", article: "der", meaning: "comb", category: "Badezimmer" },
  { word: "Bürste", article: "die", meaning: "brush", category: "Badezimmer" },
  { word: "Rasierapparat", article: "der", meaning: "razor / shaver", category: "Badezimmer" },
  { word: "Parfüm", article: "das", meaning: "perfume", category: "Badezimmer" },
  { word: "Creme", article: "die", meaning: "cream / lotion", category: "Badezimmer" },
  { word: "Spiegel", article: "der", meaning: "mirror", category: "Badezimmer" },

  // ── CLOTHING ──
  { word: "Hemd", article: "das", meaning: "shirt", category: "Kleidung" },
  { word: "Bluse", article: "die", meaning: "blouse", category: "Kleidung" },
  { word: "T-Shirt", article: "das", meaning: "T-shirt", category: "Kleidung" },
  { word: "Pullover", article: "der", meaning: "sweater / jumper", category: "Kleidung" },
  { word: "Jacke", article: "die", meaning: "jacket", category: "Kleidung" },
  { word: "Mantel", article: "der", meaning: "coat", category: "Kleidung" },
  { word: "Hose", article: "die", meaning: "trousers / pants", category: "Kleidung" },
  { word: "Jeans", article: "die", meaning: "jeans", category: "Kleidung" },
  { word: "Shorts", article: "die", meaning: "shorts", category: "Kleidung" },
  { word: "Rock", article: "der", meaning: "skirt", category: "Kleidung" },
  { word: "Kleid", article: "das", meaning: "dress", category: "Kleidung" },
  { word: "Anzug", article: "der", meaning: "suit", category: "Kleidung" },
  { word: "Unterwäsche", article: "die", meaning: "underwear", category: "Kleidung" },
  { word: "Socke", article: "die", meaning: "sock", category: "Kleidung" },
  { word: "Strumpfhose", article: "die", meaning: "tights / pantyhose", category: "Kleidung" },
  { word: "Schuh", article: "der", meaning: "shoe", category: "Kleidung" },
  { word: "Stiefel", article: "der", meaning: "boot", category: "Kleidung" },
  { word: "Sandalen", article: "die", meaning: "sandals", category: "Kleidung" },
  { word: "Turnschuh", article: "der", meaning: "sneaker / trainer", category: "Kleidung" },
  { word: "Mütze", article: "die", meaning: "beanie / cap", category: "Kleidung" },
  { word: "Hut", article: "der", meaning: "hat", category: "Kleidung" },
  { word: "Schal", article: "der", meaning: "scarf", category: "Kleidung" },
  { word: "Handschuh", article: "der", meaning: "glove", category: "Kleidung" },
  { word: "Gürtel", article: "der", meaning: "belt", category: "Kleidung" },
  { word: "Krawatte", article: "die", meaning: "tie / necktie", category: "Kleidung" },
  { word: "Brille", article: "die", meaning: "glasses", category: "Kleidung" },
  { word: "Tasche", article: "die", meaning: "bag / handbag", category: "Kleidung" },
  { word: "Rucksack", article: "der", meaning: "backpack", category: "Kleidung" },
  { word: "Reißverschluss", article: "der", meaning: "zip / zipper", category: "Kleidung" },
  { word: "Knopf", article: "der", meaning: "button", category: "Kleidung" },
  { word: "Badeanzug", article: "der", meaning: "swimsuit", category: "Kleidung" },
  { word: "Pyjama", article: "der", meaning: "pyjamas", category: "Kleidung" },

  // ── TECHNOLOGY ──
  { word: "Handy", article: "das", meaning: "mobile phone", category: "Technik" },
  { word: "Telefon", article: "das", meaning: "telephone", category: "Technik" },
  { word: "Computer", article: "der", meaning: "computer", category: "Technik" },
  { word: "Laptop", article: "der", meaning: "laptop", category: "Technik" },
  { word: "Tablet", article: "das", meaning: "tablet", category: "Technik" },
  { word: "Bildschirm", article: "der", meaning: "screen / monitor", category: "Technik" },
  { word: "Tastatur", article: "die", meaning: "keyboard", category: "Technik" },
  { word: "Maus", article: "die", meaning: "mouse", category: "Technik" },
  { word: "Drucker", article: "der", meaning: "printer", category: "Technik" },
  { word: "Kopfhörer", article: "der", meaning: "headphones", category: "Technik" },
  { word: "Lautsprecher", article: "der", meaning: "speaker", category: "Technik" },
  { word: "Kamera", article: "die", meaning: "camera", category: "Technik" },
  { word: "Fernseher", article: "der", meaning: "television", category: "Technik" },
  { word: "Radio", article: "das", meaning: "radio", category: "Technik" },
  { word: "Akku", article: "der", meaning: "battery (rechargeable)", category: "Technik" },
  { word: "Ladekabel", article: "das", meaning: "charging cable", category: "Technik" },
  { word: "Stecker", article: "der", meaning: "plug", category: "Technik" },
  { word: "Steckdose", article: "die", meaning: "socket / outlet", category: "Technik" },
  { word: "Internet", article: "das", meaning: "internet", category: "Technik" },
  { word: "Passwort", article: "das", meaning: "password", category: "Technik" },
  { word: "App", article: "die", meaning: "app", category: "Technik" },
  { word: "E-Mail", article: "die", meaning: "email", category: "Technik" },
  { word: "Nachricht", article: "die", meaning: "message", category: "Technik" },

  // ── TRANSPORT ──
  { word: "Auto", article: "das", meaning: "car", category: "Verkehr" },
  { word: "Fahrrad", article: "das", meaning: "bicycle", category: "Verkehr" },
  { word: "Motorrad", article: "das", meaning: "motorcycle", category: "Verkehr" },
  { word: "Bus", article: "der", meaning: "bus", category: "Verkehr" },
  { word: "Zug", article: "der", meaning: "train", category: "Verkehr" },
  { word: "U-Bahn", article: "die", meaning: "subway / underground", category: "Verkehr" },
  { word: "Straßenbahn", article: "die", meaning: "tram", category: "Verkehr" },
  { word: "Flugzeug", article: "das", meaning: "airplane", category: "Verkehr" },
  { word: "Hubschrauber", article: "der", meaning: "helicopter", category: "Verkehr" },
  { word: "Schiff", article: "das", meaning: "ship", category: "Verkehr" },
  { word: "Boot", article: "das", meaning: "boat", category: "Verkehr" },
  { word: "Taxi", article: "das", meaning: "taxi / cab", category: "Verkehr" },
  { word: "LKW", article: "der", meaning: "truck / lorry", category: "Verkehr" },
  { word: "Bahnhof", article: "der", meaning: "train station", category: "Verkehr" },
  { word: "Flughafen", article: "der", meaning: "airport", category: "Verkehr" },
  { word: "Haltestelle", article: "die", meaning: "bus/tram stop", category: "Verkehr" },
  { word: "Straße", article: "die", meaning: "street / road", category: "Verkehr" },
  { word: "Autobahn", article: "die", meaning: "motorway / highway", category: "Verkehr" },
  { word: "Ampel", article: "die", meaning: "traffic light", category: "Verkehr" },
  { word: "Parkplatz", article: "der", meaning: "car park / parking lot", category: "Verkehr" },
  { word: "Führerschein", article: "der", meaning: "driving licence", category: "Verkehr" },
  { word: "Benzin", article: "das", meaning: "petrol / gasoline", category: "Verkehr" },
  { word: "Reifen", article: "der", meaning: "tyre / tire", category: "Verkehr" },
  { word: "Motor", article: "der", meaning: "engine / motor", category: "Verkehr" },
  { word: "Sicherheitsgurt", article: "der", meaning: "seatbelt", category: "Verkehr" },
  { word: "Brücke", article: "die", meaning: "bridge", category: "Verkehr" },
  { word: "Tunnel", article: "der", meaning: "tunnel", category: "Verkehr" },

  // ── NATURE & WEATHER ──
  { word: "Sonne", article: "die", meaning: "sun", category: "Natur" },
  { word: "Mond", article: "der", meaning: "moon", category: "Natur" },
  { word: "Stern", article: "der", meaning: "star", category: "Natur" },
  { word: "Himmel", article: "der", meaning: "sky / heaven", category: "Natur" },
  { word: "Wolke", article: "die", meaning: "cloud", category: "Natur" },
  { word: "Regen", article: "der", meaning: "rain", category: "Natur" },
  { word: "Schnee", article: "der", meaning: "snow", category: "Natur" },
  { word: "Eis", article: "das", meaning: "ice", category: "Natur" },
  { word: "Wind", article: "der", meaning: "wind", category: "Natur" },
  { word: "Sturm", article: "der", meaning: "storm", category: "Natur" },
  { word: "Gewitter", article: "das", meaning: "thunderstorm", category: "Natur" },
  { word: "Blitz", article: "der", meaning: "lightning", category: "Natur" },
  { word: "Donner", article: "der", meaning: "thunder", category: "Natur" },
  { word: "Nebel", article: "der", meaning: "fog / mist", category: "Natur" },
  { word: "Regenbogen", article: "der", meaning: "rainbow", category: "Natur" },
  { word: "Berg", article: "der", meaning: "mountain", category: "Natur" },
  { word: "Tal", article: "das", meaning: "valley", category: "Natur" },
  { word: "Hügel", article: "der", meaning: "hill", category: "Natur" },
  { word: "Fluss", article: "der", meaning: "river", category: "Natur" },
  { word: "See", article: "der", meaning: "lake", category: "Natur" },
  { word: "Meer", article: "das", meaning: "sea", category: "Natur" },
  { word: "Ozean", article: "der", meaning: "ocean", category: "Natur" },
  { word: "Insel", article: "die", meaning: "island", category: "Natur" },
  { word: "Strand", article: "der", meaning: "beach", category: "Natur" },
  { word: "Wald", article: "der", meaning: "forest / woods", category: "Natur" },
  { word: "Wiese", article: "die", meaning: "meadow", category: "Natur" },
  { word: "Feld", article: "das", meaning: "field", category: "Natur" },
  { word: "Wüste", article: "die", meaning: "desert", category: "Natur" },
  { word: "Baum", article: "der", meaning: "tree", category: "Natur" },
  { word: "Blume", article: "die", meaning: "flower", category: "Natur" },
  { word: "Gras", article: "das", meaning: "grass", category: "Natur" },
  { word: "Pflanze", article: "die", meaning: "plant", category: "Natur" },
  { word: "Stein", article: "der", meaning: "stone / rock", category: "Natur" },
  { word: "Erde", article: "die", meaning: "earth / soil", category: "Natur" },
  { word: "Sand", article: "der", meaning: "sand", category: "Natur" },
  { word: "Feuer", article: "das", meaning: "fire", category: "Natur" },
  { word: "Luft", article: "die", meaning: "air", category: "Natur" },

  // ── ANIMALS ──
  { word: "Hund", article: "der", meaning: "dog", category: "Tiere" },
  { word: "Katze", article: "die", meaning: "cat", category: "Tiere" },
  { word: "Pferd", article: "das", meaning: "horse", category: "Tiere" },
  { word: "Kuh", article: "die", meaning: "cow", category: "Tiere" },
  { word: "Schwein", article: "das", meaning: "pig", category: "Tiere" },
  { word: "Schaf", article: "das", meaning: "sheep", category: "Tiere" },
  { word: "Ziege", article: "die", meaning: "goat", category: "Tiere" },
  { word: "Huhn", article: "das", meaning: "chicken", category: "Tiere" },
  { word: "Hahn", article: "der", meaning: "rooster", category: "Tiere" },
  { word: "Ente", article: "die", meaning: "duck", category: "Tiere" },
  { word: "Kaninchen", article: "das", meaning: "rabbit", category: "Tiere" },
  { word: "Maus", article: "die", meaning: "mouse", category: "Tiere" },
  { word: "Ratte", article: "die", meaning: "rat", category: "Tiere" },
  { word: "Vogel", article: "der", meaning: "bird", category: "Tiere" },
  { word: "Adler", article: "der", meaning: "eagle", category: "Tiere" },
  { word: "Eule", article: "die", meaning: "owl", category: "Tiere" },
  { word: "Papagei", article: "der", meaning: "parrot", category: "Tiere" },
  { word: "Fisch", article: "der", meaning: "fish", category: "Tiere" },
  { word: "Hai", article: "der", meaning: "shark", category: "Tiere" },
  { word: "Delfin", article: "der", meaning: "dolphin", category: "Tiere" },
  { word: "Wal", article: "der", meaning: "whale", category: "Tiere" },
  { word: "Frosch", article: "der", meaning: "frog", category: "Tiere" },
  { word: "Schlange", article: "die", meaning: "snake", category: "Tiere" },
  { word: "Eidechse", article: "die", meaning: "lizard", category: "Tiere" },
  { word: "Schildkröte", article: "die", meaning: "turtle / tortoise", category: "Tiere" },
  { word: "Biene", article: "die", meaning: "bee", category: "Tiere" },
  { word: "Schmetterling", article: "der", meaning: "butterfly", category: "Tiere" },
  { word: "Spinne", article: "die", meaning: "spider", category: "Tiere" },
  { word: "Ameise", article: "die", meaning: "ant", category: "Tiere" },
  { word: "Löwe", article: "der", meaning: "lion", category: "Tiere" },
  { word: "Tiger", article: "der", meaning: "tiger", category: "Tiere" },
  { word: "Bär", article: "der", meaning: "bear", category: "Tiere" },
  { word: "Wolf", article: "der", meaning: "wolf", category: "Tiere" },
  { word: "Fuchs", article: "der", meaning: "fox", category: "Tiere" },
  { word: "Hirsch", article: "der", meaning: "deer / stag", category: "Tiere" },
  { word: "Affe", article: "der", meaning: "monkey / ape", category: "Tiere" },
  { word: "Elefant", article: "der", meaning: "elephant", category: "Tiere" },
  { word: "Giraffe", article: "die", meaning: "giraffe", category: "Tiere" },
  { word: "Krokodil", article: "das", meaning: "crocodile", category: "Tiere" },
  { word: "Zebra", article: "das", meaning: "zebra", category: "Tiere" },
  { word: "Pinguin", article: "der", meaning: "penguin", category: "Tiere" },

  // ── SCHOOL & WORK ──
  { word: "Schule", article: "die", meaning: "school", category: "Schule & Arbeit" },
  { word: "Universität", article: "die", meaning: "university", category: "Schule & Arbeit" },
  { word: "Klasse", article: "die", meaning: "class / classroom", category: "Schule & Arbeit" },
  { word: "Unterricht", article: "der", meaning: "lesson / class", category: "Schule & Arbeit" },
  { word: "Hausaufgabe", article: "die", meaning: "homework", category: "Schule & Arbeit" },
  { word: "Prüfung", article: "die", meaning: "exam / test", category: "Schule & Arbeit" },
  { word: "Note", article: "die", meaning: "grade / mark", category: "Schule & Arbeit" },
  { word: "Zeugnis", article: "das", meaning: "report card", category: "Schule & Arbeit" },
  { word: "Buch", article: "das", meaning: "book", category: "Schule & Arbeit" },
  { word: "Heft", article: "das", meaning: "exercise book", category: "Schule & Arbeit" },
  { word: "Stift", article: "der", meaning: "pen", category: "Schule & Arbeit" },
  { word: "Bleistift", article: "der", meaning: "pencil", category: "Schule & Arbeit" },
  { word: "Lineal", article: "das", meaning: "ruler", category: "Schule & Arbeit" },
  { word: "Schere", article: "die", meaning: "scissors", category: "Schule & Arbeit" },
  { word: "Kleber", article: "der", meaning: "glue", category: "Schule & Arbeit" },
  { word: "Tafel", article: "die", meaning: "blackboard / board", category: "Schule & Arbeit" },
  { word: "Arbeit", article: "die", meaning: "work / job", category: "Schule & Arbeit" },
  { word: "Büro", article: "das", meaning: "office", category: "Schule & Arbeit" },
  { word: "Besprechung", article: "die", meaning: "meeting", category: "Schule & Arbeit" },
  { word: "Gehalt", article: "das", meaning: "salary", category: "Schule & Arbeit" },
  { word: "Vertrag", article: "der", meaning: "contract", category: "Schule & Arbeit" },
  { word: "Bewerbung", article: "die", meaning: "job application", category: "Schule & Arbeit" },
  { word: "Beruf", article: "der", meaning: "profession / career", category: "Schule & Arbeit" },
  { word: "Pause", article: "die", meaning: "break / pause", category: "Schule & Arbeit" },

  // ── SHOPPING & MONEY ──
  { word: "Geld", article: "das", meaning: "money", category: "Einkaufen" },
  { word: "Münze", article: "die", meaning: "coin", category: "Einkaufen" },
  { word: "Schein", article: "der", meaning: "banknote", category: "Einkaufen" },
  { word: "Kreditkarte", article: "die", meaning: "credit card", category: "Einkaufen" },
  { word: "Rechnung", article: "die", meaning: "bill / invoice", category: "Einkaufen" },
  { word: "Preis", article: "der", meaning: "price", category: "Einkaufen" },
  { word: "Rabatt", article: "der", meaning: "discount", category: "Einkaufen" },
  { word: "Angebot", article: "das", meaning: "offer / deal", category: "Einkaufen" },
  { word: "Supermarkt", article: "der", meaning: "supermarket", category: "Einkaufen" },
  { word: "Markt", article: "der", meaning: "market", category: "Einkaufen" },
  { word: "Laden", article: "der", meaning: "shop / store", category: "Einkaufen" },
  { word: "Einkaufswagen", article: "der", meaning: "shopping cart / trolley", category: "Einkaufen" },
  { word: "Kasse", article: "die", meaning: "checkout / cash register", category: "Einkaufen" },
  { word: "Tüte", article: "die", meaning: "bag / carrier bag", category: "Einkaufen" },
  { word: "Quittung", article: "die", meaning: "receipt", category: "Einkaufen" },
  { word: "Bank", article: "die", meaning: "bank", category: "Einkaufen" },
  { word: "Konto", article: "das", meaning: "bank account", category: "Einkaufen" },

  // ── HEALTH ──
  { word: "Krankenhaus", article: "das", meaning: "hospital", category: "Gesundheit" },
  { word: "Arztpraxis", article: "die", meaning: "doctor's surgery", category: "Gesundheit" },
  { word: "Apotheke", article: "die", meaning: "pharmacy", category: "Gesundheit" },
  { word: "Medizin", article: "die", meaning: "medicine", category: "Gesundheit" },
  { word: "Tablette", article: "die", meaning: "tablet / pill", category: "Gesundheit" },
  { word: "Pflaster", article: "das", meaning: "plaster / bandage", category: "Gesundheit" },
  { word: "Verband", article: "der", meaning: "bandage / dressing", category: "Gesundheit" },
  { word: "Spritze", article: "die", meaning: "injection / syringe", category: "Gesundheit" },
  { word: "Fieber", article: "das", meaning: "fever", category: "Gesundheit" },
  { word: "Husten", article: "der", meaning: "cough", category: "Gesundheit" },
  { word: "Erkältung", article: "die", meaning: "cold", category: "Gesundheit" },
  { word: "Schmerz", article: "der", meaning: "pain", category: "Gesundheit" },
  { word: "Wunde", article: "die", meaning: "wound", category: "Gesundheit" },
  { word: "Allergie", article: "die", meaning: "allergy", category: "Gesundheit" },
  { word: "Termin", article: "der", meaning: "appointment", category: "Gesundheit" },
  { word: "Versicherung", article: "die", meaning: "insurance", category: "Gesundheit" },
  { word: "Krankenversicherung", article: "die", meaning: "health insurance", category: "Gesundheit" },
  { word: "Operation", article: "die", meaning: "operation / surgery", category: "Gesundheit" },
  { word: "Impfung", article: "die", meaning: "vaccination", category: "Gesundheit" },

  // ── LEISURE & CULTURE ──
  { word: "Kino", article: "das", meaning: "cinema / movie theater", category: "Freizeit" },
  { word: "Theater", article: "das", meaning: "theater", category: "Freizeit" },
  { word: "Museum", article: "das", meaning: "museum", category: "Freizeit" },
  { word: "Konzert", article: "das", meaning: "concert", category: "Freizeit" },
  { word: "Ausstellung", article: "die", meaning: "exhibition", category: "Freizeit" },
  { word: "Party", article: "die", meaning: "party", category: "Freizeit" },
  { word: "Fest", article: "das", meaning: "festival / celebration", category: "Freizeit" },
  { word: "Urlaub", article: "der", meaning: "holiday / vacation", category: "Freizeit" },
  { word: "Reise", article: "die", meaning: "trip / journey", category: "Freizeit" },
  { word: "Hotel", article: "das", meaning: "hotel", category: "Freizeit" },
  { word: "Restaurant", article: "das", meaning: "restaurant", category: "Freizeit" },
  { word: "Café", article: "das", meaning: "café", category: "Freizeit" },
  { word: "Bar", article: "die", meaning: "bar", category: "Freizeit" },
  { word: "Park", article: "der", meaning: "park", category: "Freizeit" },
  { word: "Zoo", article: "der", meaning: "zoo", category: "Freizeit" },
  { word: "Spielzeug", article: "das", meaning: "toy", category: "Freizeit" },
  { word: "Spiel", article: "das", meaning: "game", category: "Freizeit" },
  { word: "Film", article: "der", meaning: "film / movie", category: "Freizeit" },
  { word: "Musik", article: "die", meaning: "music", category: "Freizeit" },
  { word: "Lied", article: "das", meaning: "song", category: "Freizeit" },
  { word: "Gitarre", article: "die", meaning: "guitar", category: "Freizeit" },
  { word: "Klavier", article: "das", meaning: "piano", category: "Freizeit" },
  { word: "Geige", article: "die", meaning: "violin", category: "Freizeit" },
  { word: "Trommel", article: "die", meaning: "drum", category: "Freizeit" },
  { word: "Bild", article: "das", meaning: "picture / painting", category: "Freizeit" },
  { word: "Foto", article: "das", meaning: "photo", category: "Freizeit" },
  { word: "Zeitung", article: "die", meaning: "newspaper", category: "Freizeit" },
  { word: "Zeitschrift", article: "die", meaning: "magazine", category: "Freizeit" },
  { word: "Roman", article: "der", meaning: "novel", category: "Freizeit" },
  { word: "Gedicht", article: "das", meaning: "poem", category: "Freizeit" },

  // ── SPORTS ──
  { word: "Sport", article: "der", meaning: "sport", category: "Sport" },
  { word: "Fußball", article: "der", meaning: "football / soccer", category: "Sport" },
  { word: "Basketball", article: "der", meaning: "basketball", category: "Sport" },
  { word: "Tennis", article: "das", meaning: "tennis", category: "Sport" },
  { word: "Schwimmbad", article: "das", meaning: "swimming pool", category: "Sport" },
  { word: "Stadion", article: "das", meaning: "stadium", category: "Sport" },
  { word: "Sportplatz", article: "der", meaning: "sports ground", category: "Sport" },
  { word: "Mannschaft", article: "die", meaning: "team", category: "Sport" },
  { word: "Tor", article: "das", meaning: "goal", category: "Sport" },
  { word: "Ball", article: "der", meaning: "ball", category: "Sport" },
  { word: "Schläger", article: "der", meaning: "racket / bat", category: "Sport" },
  { word: "Lauf", article: "der", meaning: "run / race", category: "Sport" },
  { word: "Rennen", article: "das", meaning: "race", category: "Sport" },
  { word: "Medaille", article: "die", meaning: "medal", category: "Sport" },
  { word: "Pokal", article: "der", meaning: "trophy / cup", category: "Sport" },
  { word: "Fitness", article: "die", meaning: "fitness", category: "Sport" },
  { word: "Training", article: "das", meaning: "training", category: "Sport" },

  // ── CITY & PLACES ──
  { word: "Stadt", article: "die", meaning: "city / town", category: "Orte" },
  { word: "Dorf", article: "das", meaning: "village", category: "Orte" },
  { word: "Hauptstadt", article: "die", meaning: "capital city", category: "Orte" },
  { word: "Rathaus", article: "das", meaning: "town hall", category: "Orte" },
  { word: "Kirche", article: "die", meaning: "church", category: "Orte" },
  { word: "Moschee", article: "die", meaning: "mosque", category: "Orte" },
  { word: "Bibliothek", article: "die", meaning: "library", category: "Orte" },
  { word: "Post", article: "die", meaning: "post office", category: "Orte" },
  { word: "Polizei", article: "die", meaning: "police station", category: "Orte" },
  { word: "Feuerwehr", article: "die", meaning: "fire station", category: "Orte" },
  { word: "Schule", article: "die", meaning: "school", category: "Orte" },
  { word: "Platz", article: "der", meaning: "square / place", category: "Orte" },
  { word: "Straße", article: "die", meaning: "street", category: "Orte" },
  { word: "Kreuzung", article: "die", meaning: "crossroads / junction", category: "Orte" },
  { word: "Bürgersteig", article: "der", meaning: "pavement / sidewalk", category: "Orte" },
  { word: "Friedhof", article: "der", meaning: "cemetery", category: "Orte" },
  { word: "Krankenhaus", article: "das", meaning: "hospital", category: "Orte" },
  { word: "Land", article: "das", meaning: "country / countryside", category: "Orte" },
  { word: "Grenze", article: "die", meaning: "border", category: "Orte" },

  // ── TIME ──
  { word: "Zeit", article: "die", meaning: "time", category: "Zeit" },
  { word: "Sekunde", article: "die", meaning: "second", category: "Zeit" },
  { word: "Minute", article: "die", meaning: "minute", category: "Zeit" },
  { word: "Stunde", article: "die", meaning: "hour", category: "Zeit" },
  { word: "Tag", article: "der", meaning: "day", category: "Zeit" },
  { word: "Woche", article: "die", meaning: "week", category: "Zeit" },
  { word: "Monat", article: "der", meaning: "month", category: "Zeit" },
  { word: "Jahr", article: "das", meaning: "year", category: "Zeit" },
  { word: "Morgen", article: "der", meaning: "morning", category: "Zeit" },
  { word: "Mittag", article: "der", meaning: "noon", category: "Zeit" },
  { word: "Nachmittag", article: "der", meaning: "afternoon", category: "Zeit" },
  { word: "Abend", article: "der", meaning: "evening", category: "Zeit" },
  { word: "Nacht", article: "die", meaning: "night", category: "Zeit" },
  { word: "Mitternacht", article: "die", meaning: "midnight", category: "Zeit" },
  { word: "Frühling", article: "der", meaning: "spring", category: "Zeit" },
  { word: "Sommer", article: "der", meaning: "summer", category: "Zeit" },
  { word: "Herbst", article: "der", meaning: "autumn / fall", category: "Zeit" },
  { word: "Winter", article: "der", meaning: "winter", category: "Zeit" },
  { word: "Uhr", article: "die", meaning: "clock / watch", category: "Zeit" },
  { word: "Kalender", article: "der", meaning: "calendar", category: "Zeit" },
  { word: "Geburtstag", article: "der", meaning: "birthday", category: "Zeit" },
  { word: "Feiertag", article: "der", meaning: "public holiday", category: "Zeit" },
  { word: "Vergangenheit", article: "die", meaning: "past", category: "Zeit" },
  { word: "Zukunft", article: "die", meaning: "future", category: "Zeit" },

  // ── ABSTRACT & EVERYDAY ──
  { word: "Problem", article: "das", meaning: "problem", category: "Alltag" },
  { word: "Lösung", article: "die", meaning: "solution", category: "Alltag" },
  { word: "Frage", article: "die", meaning: "question", category: "Alltag" },
  { word: "Antwort", article: "die", meaning: "answer", category: "Alltag" },
  { word: "Idee", article: "die", meaning: "idea", category: "Alltag" },
  { word: "Gedanke", article: "der", meaning: "thought", category: "Alltag" },
  { word: "Gefühl", article: "das", meaning: "feeling / emotion", category: "Alltag" },
  { word: "Liebe", article: "die", meaning: "love", category: "Alltag" },
  { word: "Freude", article: "die", meaning: "joy", category: "Alltag" },
  { word: "Trauer", article: "die", meaning: "sadness / grief", category: "Alltag" },
  { word: "Angst", article: "die", meaning: "fear / anxiety", category: "Alltag" },
  { word: "Mut", article: "der", meaning: "courage", category: "Alltag" },
  { word: "Hoffnung", article: "die", meaning: "hope", category: "Alltag" },
  { word: "Traum", article: "der", meaning: "dream", category: "Alltag" },
  { word: "Ziel", article: "das", meaning: "goal / aim", category: "Alltag" },
  { word: "Meinung", article: "die", meaning: "opinion", category: "Alltag" },
  { word: "Rat", article: "der", meaning: "advice", category: "Alltag" },
  { word: "Wissen", article: "das", meaning: "knowledge", category: "Alltag" },
  { word: "Erfahrung", article: "die", meaning: "experience", category: "Alltag" },
  { word: "Wahrheit", article: "die", meaning: "truth", category: "Alltag" },
  { word: "Lüge", article: "die", meaning: "lie", category: "Alltag" },
  { word: "Geheimnis", article: "das", meaning: "secret", category: "Alltag" },
  { word: "Fehler", article: "der", meaning: "mistake / error", category: "Alltag" },
  { word: "Erfolg", article: "der", meaning: "success", category: "Alltag" },
  { word: "Glück", article: "das", meaning: "luck / happiness", category: "Alltag" },
  { word: "Gelegenheit", article: "die", meaning: "opportunity / chance", category: "Alltag" },
  { word: "Entscheidung", article: "die", meaning: "decision", category: "Alltag" },
  { word: "Gespräch", article: "das", meaning: "conversation", category: "Alltag" },
  { word: "Sprache", article: "die", meaning: "language / speech", category: "Alltag" },
  { word: "Wort", article: "das", meaning: "word", category: "Alltag" },
  { word: "Satz", article: "der", meaning: "sentence", category: "Alltag" },
  { word: "Brief", article: "der", meaning: "letter", category: "Alltag" },
  { word: "Nachricht", article: "die", meaning: "message / news", category: "Alltag" },
  { word: "Name", article: "der", meaning: "name", category: "Alltag" },
  { word: "Adresse", article: "die", meaning: "address", category: "Alltag" },
  { word: "Nummer", article: "die", meaning: "number", category: "Alltag" },
  { word: "Farbe", article: "die", meaning: "color", category: "Alltag" },
  { word: "Form", article: "die", meaning: "shape / form", category: "Alltag" },
  { word: "Größe", article: "die", meaning: "size", category: "Alltag" },
  { word: "Gewicht", article: "das", meaning: "weight", category: "Alltag" },
  { word: "Temperatur", article: "die", meaning: "temperature", category: "Alltag" },
];

const ARTICLE_CONFIG = {
  der: { color: "#2563eb", glow: "#2563eb44", label: "maskulin" },
  die: { color: "#dc2626", glow: "#dc262644", label: "feminin" },
  das: { color: "#16a34a", glow: "#16a34a44", label: "neutrum" },
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const CATEGORIES = ["Alle", ...Array.from(new Set(ALL_WORDS.map(w => w.category)))];

export default function ArtikelGame() {
  const [filterCategory, setFilterCategory] = useState("Alle");
  const [queue, setQueue] = useState(() => shuffle(ALL_WORDS));
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [total, setTotal] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [showMeaning, setShowMeaning] = useState(false);
  const [shake, setShake] = useState(false);
  const [bounce, setBounce] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [cardKey, setCardKey] = useState(0);

  const filteredWords = filterCategory === "Alle" ? ALL_WORDS : ALL_WORDS.filter(w => w.category === filterCategory);
  const word = queue[current % queue.length] || ALL_WORDS[0];

  const handleGuess = useCallback((article) => {
    if (feedback !== null) return;
    setSelectedArticle(article);
    setTotal(t => t + 1);

    if (article === word.article) {
      setFeedback("correct");
      setBounce(true);
      setCorrect(c => c + 1);
      const newStreak = streak + 1;
      setStreak(newStreak);
      setBestStreak(b => Math.max(b, newStreak));
      const pts = newStreak >= 5 ? 3 : newStreak >= 3 ? 2 : 1;
      setScore(s => s + pts);
      setTimeout(() => setBounce(false), 600);
    } else {
      setFeedback("wrong");
      setShake(true);
      setStreak(0);
      setTimeout(() => setShake(false), 500);
    }
  }, [feedback, word, streak]);

  const nextWord = useCallback(() => {
    setFeedback(null);
    setSelectedArticle(null);
    setShowMeaning(false);
    setCardKey(k => k + 1);
    if (current + 1 >= queue.length) {
      setQueue(shuffle(filteredWords));
      setCurrent(0);
    } else {
      setCurrent(c => c + 1);
    }
  }, [current, queue.length, filteredWords]);

  const resetGame = () => {
    setQueue(shuffle(filteredWords));
    setCurrent(0);
    setScore(0); setStreak(0); setBestStreak(0);
    setTotal(0); setCorrect(0);
    setFeedback(null); setSelectedArticle(null); setShowMeaning(false);
    setCardKey(k => k + 1);
  };

  useEffect(() => {
    resetGame();
  }, [filterCategory]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.target.tagName === "INPUT") return;
      if (e.key === "1") handleGuess("der");
      if (e.key === "2") handleGuess("die");
      if (e.key === "3") handleGuess("das");
      if ((e.key === "Enter" || e.key === " ") && feedback !== null) nextWord();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleGuess, nextWord, feedback]);

  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 100;
  const cfg = ARTICLE_CONFIG[word.article];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#09090b",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "24px 16px 40px",
      fontFamily: "'Palatino Linotype', 'Book Antiqua', Palatino, serif",
      position: "relative",
      overflowX: "hidden",
    }}>
      {/* Subtle background pattern */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: "radial-gradient(circle at 20% 20%, #1a1a2e22 0%, transparent 50%), radial-gradient(circle at 80% 80%, #1a2e1a22 0%, transparent 50%)",
      }} />

      {/* Header */}
      <header style={{ width: "100%", maxWidth: "600px", zIndex: 1, marginBottom: "20px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: "10px", letterSpacing: "5px", color: "#52525b", textTransform: "uppercase", marginBottom: "4px" }}>
              Deutsch lernen
            </div>
            <h1 style={{
              margin: 0, fontSize: "clamp(22px,5vw,36px)", fontWeight: "400",
              color: "#fafafa", letterSpacing: "3px",
            }}>
              DER · DIE · DAS
            </h1>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button onClick={() => setShowCategories(s => !s)} style={{
              background: showCategories ? "#27272a" : "transparent",
              border: "1px solid #27272a", borderRadius: "8px",
              color: "#a1a1aa", fontSize: "11px", letterSpacing: "1px",
              padding: "8px 12px", cursor: "pointer", textTransform: "uppercase",
            }}>
              {filterCategory === "Alle" ? "Thema" : filterCategory}
            </button>
            <button onClick={() => setShowStats(s => !s)} style={{
              background: showStats ? "#27272a" : "transparent",
              border: "1px solid #27272a", borderRadius: "8px",
              color: "#a1a1aa", fontSize: "11px", letterSpacing: "1px",
              padding: "8px 12px", cursor: "pointer", textTransform: "uppercase",
            }}>
              Stats
            </button>
            <button onClick={resetGame} style={{
              background: "transparent", border: "1px solid #27272a", borderRadius: "8px",
              color: "#a1a1aa", fontSize: "18px", padding: "6px 11px",
              cursor: "pointer",
            }} title="Reset">↺</button>
          </div>
        </div>

        {/* Category filter */}
        {showCategories && (
          <div style={{
            marginTop: "12px", display: "flex", flexWrap: "wrap", gap: "6px",
            animation: "slideDown 0.2s ease",
          }}>
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => { setFilterCategory(cat); setShowCategories(false); }}
                style={{
                  background: filterCategory === cat ? "#fafafa" : "transparent",
                  border: "1px solid #27272a", borderRadius: "20px",
                  color: filterCategory === cat ? "#09090b" : "#71717a",
                  fontSize: "10px", letterSpacing: "1px", padding: "5px 12px",
                  cursor: "pointer", textTransform: "uppercase",
                  transition: "all 0.15s",
                }}>
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Stats panel */}
        {showStats && (
          <div style={{
            marginTop: "12px", background: "#111113", border: "1px solid #1f1f23",
            borderRadius: "12px", padding: "16px 20px",
            display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "12px",
            animation: "slideDown 0.2s ease",
          }}>
            {[
              { label: "Punkte", val: score, color: "#fafafa" },
              { label: "Richtig", val: `${correct}/${total}`, color: "#fafafa" },
              { label: "Genauigkeit", val: `${accuracy}%`, color: accuracy >= 80 ? "#16a34a" : accuracy >= 60 ? "#ca8a04" : "#dc2626" },
              { label: "Beste Serie", val: bestStreak, color: bestStreak >= 5 ? "#f59e0b" : "#fafafa" },
            ].map(({ label, val, color }) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "clamp(16px,3vw,22px)", fontWeight: "700", color }}>{val}</div>
                <div style={{ fontSize: "9px", letterSpacing: "1.5px", color: "#52525b", textTransform: "uppercase", marginTop: "2px" }}>{label}</div>
              </div>
            ))}
          </div>
        )}
      </header>

      {/* Score bar */}
      <div style={{
        width: "100%", maxWidth: "600px", display: "flex",
        gap: "12px", marginBottom: "20px", zIndex: 1,
      }}>
        {[
          { label: "Punkte", val: score, icon: "★" },
          { label: "Serie", val: streak, icon: streak >= 3 ? "🔥" : "⚡", highlight: streak >= 3 },
          { label: "Gespielt", val: total, icon: "◈" },
          { label: "Korrekt", val: `${accuracy}%`, icon: "✓" },
        ].map(({ label, val, icon, highlight }) => (
          <div key={label} style={{
            flex: 1, background: "#111113", border: "1px solid #1f1f23",
            borderRadius: "10px", padding: "10px 8px", textAlign: "center",
          }}>
            <div style={{ fontSize: "10px", color: "#52525b", marginBottom: "3px" }}>{icon}</div>
            <div style={{
              fontSize: "clamp(14px,3vw,20px)", fontWeight: "700",
              color: highlight ? "#f59e0b" : "#fafafa",
              transition: "color 0.3s",
            }}>{val}</div>
            <div style={{ fontSize: "9px", letterSpacing: "1px", color: "#3f3f46", textTransform: "uppercase" }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Category & word count indicator */}
      <div style={{
        marginBottom: "16px", fontSize: "10px", letterSpacing: "2px",
        color: "#3f3f46", textTransform: "uppercase", zIndex: 1,
      }}>
        {word.category} · {filteredWords.length} Wörter
      </div>

      {/* Streak celebration */}
      {streak >= 3 && feedback === null && (
        <div style={{
          marginBottom: "12px", fontSize: "11px", letterSpacing: "2px",
          color: "#f59e0b", textTransform: "uppercase", zIndex: 1,
          animation: "pulse 1.2s infinite",
        }}>
          🔥 {streak} in Folge — {streak >= 5 ? "+3 Punkte!" : "+2 Punkte!"}
        </div>
      )}

      {/* Main Card */}
      <div key={cardKey} style={{
        background: "#111113",
        border: `1px solid ${feedback === "correct" ? cfg.color + "66" : feedback === "wrong" ? "#7f1d1d66" : "#1f1f23"}`,
        borderRadius: "20px",
        padding: "clamp(28px,5vw,52px) clamp(28px,8vw,72px)",
        textAlign: "center",
        width: "100%",
        maxWidth: "520px",
        zIndex: 1,
        transition: "border-color 0.3s, box-shadow 0.3s",
        animation: shake ? "shake 0.4s ease" : bounce ? "cardBounce 0.5s ease" : "cardIn 0.25s ease",
        boxShadow: feedback === "correct"
          ? `0 0 60px ${cfg.glow}, 0 8px 40px #00000099`
          : feedback === "wrong" ? "0 0 40px #7f1d1d33, 0 8px 40px #00000099"
          : "0 8px 40px #00000099",
      }}>
        {/* Status line */}
        <div style={{ height: "22px", marginBottom: "14px" }}>
          {feedback === "wrong" && (
            <div style={{
              fontSize: "11px", letterSpacing: "3px", color: cfg.color,
              textTransform: "uppercase", animation: "fadeUp 0.3s ease",
            }}>
              Es heißt → <strong>{word.article.toUpperCase()} {word.word}</strong>
            </div>
          )}
          {feedback === "correct" && (
            <div style={{
              fontSize: "11px", letterSpacing: "3px", color: cfg.color,
              textTransform: "uppercase", animation: "fadeUp 0.3s ease",
            }}>
              ✓ Richtig!
            </div>
          )}
        </div>

        {/* The Noun */}
        <div style={{
          fontSize: "clamp(38px,10vw,76px)",
          fontWeight: "400",
          color: feedback ? cfg.color : "#fafafa",
          letterSpacing: "1px",
          lineHeight: 1.1,
          marginBottom: "6px",
          transition: "color 0.3s",
        }}>
          {feedback && (
            <span style={{ opacity: 0.6, marginRight: "10px", fontSize: "0.65em" }}>
              {word.article}
            </span>
          )}
          {word.word}
        </div>

        {/* Meaning */}
        <div style={{ height: "26px", marginBottom: "32px" }}>
          {!showMeaning ? (
            <button onClick={() => setShowMeaning(true)} style={{
              background: "none", border: "none", color: "#3f3f46",
              fontSize: "11px", letterSpacing: "2px", cursor: "pointer",
              textTransform: "uppercase", borderBottom: "1px solid #27272a",
              paddingBottom: "1px",
            }}>
              Bedeutung zeigen
            </button>
          ) : (
            <span style={{
              color: "#71717a", fontSize: "15px", fontStyle: "italic",
              animation: "fadeUp 0.2s ease",
            }}>
              {word.meaning}
            </span>
          )}
        </div>

        {/* Article Buttons / Result */}
        {feedback === null ? (
          <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
            {["der", "die", "das"].map((art, i) => {
              const c = ARTICLE_CONFIG[art];
              return (
                <button key={art} onClick={() => handleGuess(art)} style={{
                  flex: 1, maxWidth: "110px", height: "58px",
                  background: "transparent",
                  border: `2px solid ${c.color}55`,
                  borderRadius: "12px",
                  color: c.color,
                  fontSize: "clamp(15px,3vw,20px)",
                  fontFamily: "inherit",
                  fontWeight: "700",
                  letterSpacing: "1px",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                  textTransform: "uppercase",
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = c.color + "22";
                    e.currentTarget.style.borderColor = c.color;
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.boxShadow = `0 8px 20px ${c.glow}`;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.borderColor = c.color + "55";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}>
                  {art}
                </button>
              );
            })}
          </div>
        ) : (
          <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
            {["der", "die", "das"].map((art) => {
              const c = ARTICLE_CONFIG[art];
              const isCorrect = art === word.article;
              const isWrong = art === selectedArticle && !isCorrect;
              return (
                <div key={art} style={{
                  flex: 1, maxWidth: "110px", height: "58px",
                  background: isCorrect ? c.color + "22" : isWrong ? "#7f1d1d22" : "transparent",
                  border: `2px solid ${isCorrect ? c.color : isWrong ? "#dc2626" : "#27272a"}`,
                  borderRadius: "12px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: isCorrect ? c.color : isWrong ? "#dc2626" : "#27272a",
                  fontSize: "clamp(14px,2.5vw,18px)", fontWeight: "700",
                  letterSpacing: "1px", textTransform: "uppercase",
                  transition: "all 0.2s",
                }}>
                  {isCorrect ? "✓ " : isWrong ? "✗ " : ""}{art}
                </div>
              );
            })}
          </div>
        )}

        {/* Next button */}
        {feedback !== null && (
          <button onClick={nextWord} style={{
            marginTop: "24px",
            background: "#fafafa",
            border: "none",
            borderRadius: "10px",
            color: "#09090b",
            fontSize: "12px",
            letterSpacing: "3px",
            textTransform: "uppercase",
            padding: "14px 44px",
            cursor: "pointer",
            fontFamily: "inherit",
            fontWeight: "700",
            animation: "fadeUp 0.35s ease",
            transition: "opacity 0.15s, transform 0.15s",
          }}
            onMouseEnter={e => { e.currentTarget.style.opacity = "0.85"; e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            Weiter →
          </button>
        )}
      </div>

      {/* Article legend */}
      <div style={{
        marginTop: "24px", display: "flex", gap: "24px",
        zIndex: 1, flexWrap: "wrap", justifyContent: "center",
      }}>
        {Object.entries(ARTICLE_CONFIG).map(([art, c]) => (
          <div key={art} style={{ display: "flex", alignItems: "center", gap: "7px" }}>
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: c.color }} />
            <span style={{ fontSize: "11px", color: "#3f3f46", letterSpacing: "1px" }}>
              <strong style={{ color: c.color }}>{art}</strong> = {c.label}
            </span>
          </div>
        ))}
      </div>

      {/* Keyboard hint */}
      <div style={{
        marginTop: "14px", fontSize: "10px", color: "#27272a",
        letterSpacing: "2px", textTransform: "uppercase", zIndex: 1, textAlign: "center",
      }}>
        1 = der · 2 = die · 3 = das · Eingabe = weiter
      </div>

      <div style={{ marginTop: "10px", fontSize: "10px", color: "#27272a", zIndex: 1 }}>
        {ALL_WORDS.length}+ Wörter · unbegrenzt spielbar
      </div>

      <style>{`
        @keyframes shake {
          0%,100%{transform:translateX(0)}
          20%{transform:translateX(-9px)}
          40%{transform:translateX(9px)}
          60%{transform:translateX(-5px)}
          80%{transform:translateX(5px)}
        }
        @keyframes cardBounce {
          0%,100%{transform:translateY(0) scale(1)}
          35%{transform:translateY(-12px) scale(1.03)}
          65%{transform:translateY(-4px) scale(1.01)}
        }
        @keyframes cardIn {
          from{opacity:0;transform:translateY(12px)}
          to{opacity:1;transform:translateY(0)}
        }
        @keyframes fadeUp {
          from{opacity:0;transform:translateY(6px)}
          to{opacity:1;transform:translateY(0)}
        }
        @keyframes slideDown {
          from{opacity:0;transform:translateY(-8px)}
          to{opacity:1;transform:translateY(0)}
        }
        @keyframes pulse {
          0%,100%{opacity:1} 50%{opacity:0.55}
        }
        *{box-sizing:border-box}
        button:focus{outline:none}
      `}</style>
    </div>
  );
}

