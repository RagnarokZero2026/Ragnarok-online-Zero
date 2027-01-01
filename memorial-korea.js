// Vorschau vom koreanischen Server (noch nicht auf Global): Essenzen für spätere Rüstungen. Angezeigt in memorial.html.
// Quellen: inven.co.kr/board/ro/5165/91159 (Old Glast Heim, 28.08.2019) und /103672 (Himmelmez, 20.03.2024; eingetragen sind nur die dort blau markierten, final eingeführten Werte).
// Partner-Verzauberungen: Kürzel -> [Name, Wirkung]
const KR_GH_WITH = {
  bear: ["Kraft des Bären", "ATK +40 und ATK +3 %"],
  hawk: ["Auge des Falken", "Physischer Fernkampf-Waffenschaden +20 %"],
  magic: ["Tobende Magie", "MATK +40 und MATK +3 %"],
  light: ["Lichtgeschwindigkeit", "ASPD +1 und ASPD −10 %"],
  muscle: ["Muskelprotz", "MHP +700 und MHP +3 %"],
  lucky: ["Glückstag", "Kritischer Schaden +15 %, CRIT +15"],
};
const KR_HM_WITH = {
  nimble: ["Flinke Bewegung", "Perfect Dodge +5"],
  eyes: ["Blutunterlaufene Augen", "MHP und MSP +10 %"],
  hands: ["Schnelle Hände", "ASPD −10 %"],
  weak: ["Schwachstelle erkannt", "Kritischer Schaden +5 %, CRIT +5"],
  madMagic: ["Magie des Wahnsinns", "MATK +10 %"],
  madPower: ["Kraft des Wahnsinns", "ATK +10 %"],
};
const krR = x => `Je 2 Verfeinerungen: ${x}`, krMore = n => `Je 2 Verfeinerungen weitere +${n} %`;
const krNinja = "Dragon Fire Formation, Ice Meteor und First Wind";
// [Gruppe, Klasse, Grundbonus, [[Partner, Boni], …], Klassenbonus (nur Himmelmez)]
const KR_GH = [
  ["Swordsman", "Lord Knight", "ATK +25", [["bear", ["Bowling-Bash-Schaden +25 %", krR("ATK +1 %")]], ["hawk", ["Brandish-Spear-Schaden +25 %", krR("physischer Fernkampf-Waffenschaden +1 %")]], ["lucky", ["Spiral-Pierce-Schaden +25 %", krR("ATK +10")]]]],
  ["Swordsman", "Paladin", "MHP +500", [["bear", ["Holy-Cross-Schaden +20 %", krR("ATK +1 %")]], ["muscle", ["MHP +10 %, VIT +7", krR("MHP +100")]], ["magic", ["Pressure-Schaden +25 %", krMore(3)]]]],
  ["Merchant", "Whitesmith", "ATK +25", [["bear", ["Schaden gegen alle Größen +15 %", krR("ATK +1 %")]], ["light", ["Kritischer Schaden +20 %", krR("ASPD −3 %")]], ["hawk", ["Cart-Termination-Schaden +25 %", krMore(3)]]]],
  ["Merchant", "Creator", "MSP +200", [["bear", ["Physischer Schaden gegen alle Elemente +15 %", krR("ATK +1 %")]], ["hawk", ["Acid-Terror-Schaden +25 %", krR("ATK +10")]], ["magic", ["Acid-Demonstration-Schaden +25 %", krMore(3)]]]],
  ["Thief", "Assassin Cross", "CRIT +10", [["light", ["Kritischer Schaden +20 %", krR("ASPD −3 %")]], ["hawk", ["Sonic-Blow-Schaden +25 %", krR("ATK +1 %")]], ["muscle", ["Meteor-Assault-Schaden +25 %", krMore(3)]]]],
  ["Thief", "Stalker", "ATK +25", [["bear", ["Sightless-Mind-Schaden +25 %", krR("ATK +1 %")]], ["light", ["Back-Stab-Schaden +25 %", krR("ASPD −3 %")]], ["hawk", ["Double-Strafe-Schaden +25 %", krR("physischer Fernkampf-Waffenschaden +1 %")]]]],
  ["Mage", "High Wizard", "Variable Zauberzeit −10 %", [["magic", ["Meteor-Storm-Schaden +25 %", krR("Feuer-Magieschaden +1 %")]], ["muscle", ["Storm-Gust-Schaden +25 %", krR("Wasser-Magieschaden +1 %")]], ["lucky", ["Gravitation-Field-Schaden +25 %", krMore(3)]]]],
  ["Mage", "Professor", "MHP +500", [["magic", ["Magieschaden gegen alle Größen +15 %", krR("MATK +1 %")]], ["hawk", ["Heaven's-Drive-Schaden +35 %", krR("Erd-Magieschaden +1 %")]], ["muscle", ["MHP +700, VIT +7", krR("MHP +100")]]]],
  ["Acolyte", "High Priest", "Variable Zauberzeit −10 %", [["magic", ["Magnus-Exorcismus-Schaden +25 %", krR("Heilig-Magieschaden +1 %")]], ["muscle", ["MHP +700, VIT +7", krR("MHP +100")]], ["lucky", ["Kritischer Schaden +20 %", krR("ATK +1 %")]]]],
  ["Acolyte", "Champion", "ATK +25", [["bear", ["Chain-Crush-Combo-Schaden +35 %", krMore(3)]], ["light", ["Raging-Quadruple-Blow-Schaden +35 %", krR("Raging-Thrust-Schaden +7 %")]], ["muscle", ["MSP +5 %, INT +7", krR("MSP +50")]]]],
  ["Archer", "Sniper", "ATK +25", [["hawk", ["Blitz-Beat-Schaden +40 %", krMore(3)]], ["light", ["Sharp-Shooting-Schaden +40 %", krR("Sharp Shooting: SP-Kosten −3 %")]], ["lucky", ["Bogenschaden +25 %", krR("physischer Fernkampf-Waffenschaden +1 %")]]]],
  ["Archer", "Clown & Gypsy", "ATK +25", [["hawk", ["Schaden von Melody Strike und Slinging Arrow +30 %", krMore(3)]], ["light", ["Arrow-Vulcan-Schaden +30 %", krR("Arrow Vulcan: Abklingzeit −0,3 Sek.")]], ["bear", ["Physischer Schaden gegen alle Größen +15 %", krR("physischer Fernkampf-Waffenschaden +1 %")]]]],
  ["Weitere", "Kagerou & Oboro", "MHP +500", [["hawk", ["Schaden von Throw Kunai und Kunai Splash +30 %", krR("Schaden von Throw Huuma Shuriken und Swirling Petal +7 %")]], ["magic", [`Schaden von ${krNinja} +30 %`, krR("Schaden von Flaming Petals, Spear of Ice und Wind Blade +5 %")]], ["lucky", ["Physischer und magischer Schaden gegen alle Größen +10 %", krR("ATK und MATK +1 %")]]]],
];
const krBard = ["Ab +11: physischer Fernkampf-Waffenschaden +20 %"];
const KR_HM = [
  ["Swordsman", "Lord Knight", "ATK +45", [["madPower", ["Schaden von Spear Boomerang und Brandish Spear +30 %", krMore(2)]], ["weak", ["Bowling-Bash-Schaden +50 %", krMore(3)]]], ["Ab +11: physischer und magischer Schaden gegen alle Größen +10 %", krR("ATK und MATK +1 %")]],
  ["Swordsman", "Paladin", "MHP +10 %", [["eyes", ["Schaden von Pressure, Holy Cross und Grand Cross +45 %", krMore(2)]], ["nimble", ["Schaden von Shield Boomerang und Cannon Spear +30 %", krMore(2)]]], ["Ab +11: Heilig-Magieschaden +30 %", krMore(2)]],
  ["Merchant", "Whitesmith", "ATK +45", [["hands", ["Schaden von Power Swing, Acid Terror und Cart Termination +40 %", krMore(2)]], ["weak", ["Kritischer Schaden +20 %", "Physische Angriffe lösen Power Swing Lv. 1 aus (oder dein höheres gelerntes Level)"]]], ["Ab +11: ignoriert 30 % der physischen Verteidigung normaler Gegner, CRIT +15"]],
  ["Merchant", "Creator", "CRIT +10", [["hands", ["Physischer Schaden gegen alle Größen +10 %", krR("ATK und MATK +1 %")]], ["nimble", ["Acid-Demonstration-Schaden +35 %", krMore(2)]]], ["Ab +11: MHP und MSP +5 %, FLEE +10"]],
  ["Thief", "Assassin Cross", "CRIT +10", [["hands", ["Schaden von Sonic Blow und Grimtooth +35 %", krMore(2)]], ["nimble", ["Schaden von 기공포 (englischer Name unklar) und Meteor Assault +45 %", krMore(2)]]], ["Ab +11: kritischer Schaden +10 %; bei physischen Angriffen ATK und MATK +5 %"]],
  ["Thief", "Stalker", "ASPD −10 %", [["eyes", ["Schaden von Sightless Mind und Back Stab +35 %", krMore(2)]], ["madPower", ["Schaden von Double Strafe und Triangle Shot +45 %", krMore(2)]]], ["Ab +11: Double Attack Lv. 5 mit jeder Waffe"]],
  ["Mage", "High Wizard", "Variable Zauberzeit −10 %", [["nimble", ["Schaden von Lord of Vermilion und Storm Gust +50 %", krMore(3)]], ["madMagic", ["Schaden von Meteor Storm und Gravitation Field +55 %", krMore(3)]]], ["Ab +11: Magieschaden aller Elemente +10 %, FLEE +10"]],
  ["Mage", "Professor", "MATK +45", [["madMagic", ["Schaden von Heaven's Drive und Thunderstorm +55 %", krMore(3)]], ["nimble", ["Schaden von Fire Bolt, Cold Bolt und Lightning Bolt +60 %", krMore(3)]]], ["Ab +11: Wasser-, Wind-, Erd- und Feuer-Magieschaden +20 %"]],
  ["Acolyte", "High Priest", "Heilmenge +25 %", [["nimble", ["Magnus-Exorcismus-Schaden +45 %", krMore(3)]], ["madMagic", ["Heilig-Magieschaden +40 %", krMore(2)]]], ["Ab +11: physische Angriffe lösen Turn Undead Lv. 1 aus (oder dein höheres gelerntes Level)"]],
  ["Acolyte", "Champion", "ATK +45", [["madPower", ["Schaden von Glacier Fist und Chain Crush Combo +45 %", krMore(2)]], ["weak", ["Schaden von Raging Quadruple Blow und Raging Thrust +55 %", krMore(3)]]], ["Ab +11: Chance auf zielsuchende Angriffe +10 %; physische Angriffe lösen manchmal 광축기 (englischer Name unklar) aus: physischer Schaden gegen alle Größen +15 %"]],
  ["Archer", "Sniper", "ATK +35", [["weak", ["Schaden von Falcon Assault und Claymore Trap +80 %", krMore(3)]], ["nimble", ["Kritischer Schaden +15 %", "Sharp-Shooting-Schaden +30 %", krR("Sharp-Shooting-Schaden +2 %")]]], ["Bogenschaden +25 %"]],
  ["Archer", "Clown", "ATK +35", [["eyes", ["Arrow Vulcan: Abklingzeit −0,5 Sek.", krR("physischer Fernkampf-Waffenschaden +1 %")]], ["nimble", ["Schaden von Melody Strike und Arrow Vulcan +50 %", krMore(2)]]], krBard],
  ["Archer", "Gypsy", "ATK +35", [["eyes", ["Arrow Vulcan: Abklingzeit −0,5 Sek.", krR("physischer Fernkampf-Waffenschaden +1 %")]], ["nimble", ["Schaden von Slinging Arrow und Arrow Vulcan +50 %", krMore(2)]]], krBard],
  ["Weitere", "Kagerou", "Physischer und magischer Schaden gegen alle Größen +10 %", [["hands", ["Schaden von Throw Huuma Shuriken und Swirling Petal +45 %", krMore(2)]], ["madPower", ["Schaden von Kunai Explosion, Kunai Splash und Cross Slash +50 %", krMore(2)]]], ["Ab +11: Swirling Petal: variable Zauberzeit −60 %"], "Ninja"],
  ["Weitere", "Oboro", "Physischer und magischer Schaden gegen alle Größen +10 %", [["nimble", [`Feste Zauberzeit von Blaze Shield, Watery Evasion, Lightning Jolt, ${krNinja} −70 %`]], ["madMagic", [`Schaden von ${krNinja} +60 %`, krMore(3)]]], [`Ab +11: feste Zauberzeit von Flaming Petals, Spear of Ice, Wind Blade, Blaze Shield, Watery Evasion, Lightning Jolt, ${krNinja} −50 %`], "Ninja"],
  ["Weitere", "Rebellion", "ATK +45", [["weak", ["Schaden von Dragon Tail und Round Trip +40 %", krMore(2)]], ["madPower", ["Schaden von Anti-Material Blast und Fire Dance +45 %", krMore(3)]]], ["Ab +11: physischer Fernkampf-Waffenschaden +30 %"], "Gunslinger"],
  ["Weitere", "Super Novice", "ATK und MATK +25", [["weak", ["Schaden von Sightless Mind, Bash und Magnum Break +40 %", krMore(3)]], ["madMagic", ["Magieschaden aller Elemente +30 %", "Variable Zauberzeit −10 %"]]], ["Ab +11: ATK und MATK +15 %"], "Novice"],
];
