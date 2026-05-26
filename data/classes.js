// Auto-generated from data/classes.json.
// Source of truth remains the JSON file.
window.ADND_DEFAULT_CLASSES = [
  {
    "name": "Fighter",
    "startingGold": "5d4x10",
    "allowedArmour": "all",
    "weaponGroups": [
      "all"
    ],
    "thac0": [
      20,
      19,
      18,
      17,
      16,
      15,
      14,
      13,
      12,
      11,
      10,
      9,
      8,
      7,
      6,
      5,
      4,
      3,
      2,
      1,
      0,
      -1,
      -2,
      -3,
      -4,
      -5,
      -6,
      -7,
      -8,
      -9
    ],
    "saves": {
      "paralyzePoisonDeath": [
        14,
        13,
        13,
        12,
        12,
        11,
        11,
        10,
        10,
        9,
        9,
        8,
        8,
        7,
        7,
        6,
        6,
        5,
        5,
        4
      ],
      "rodStaffWand": [
        16,
        15,
        15,
        14,
        14,
        13,
        13,
        12,
        12,
        11,
        11,
        10,
        10,
        9,
        9,
        8,
        8,
        7,
        7,
        6
      ],
      "petrificationPolymorph": [
        15,
        14,
        14,
        13,
        13,
        12,
        12,
        11,
        11,
        10,
        10,
        9,
        9,
        8,
        8,
        7,
        7,
        6,
        6,
        5
      ],
      "breathWeapon": [
        17,
        16,
        16,
        15,
        15,
        14,
        14,
        13,
        13,
        12,
        12,
        11,
        11,
        10,
        10,
        9,
        9,
        8,
        8,
        7
      ],
      "spell": [
        18,
        17,
        17,
        16,
        16,
        15,
        15,
        14,
        14,
        13,
        13,
        12,
        12,
        11,
        11,
        10,
        10,
        9,
        9,
        8
      ]
    },
    "weaponProficiencies": [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    "nonweaponProficiencies": [
      3,
      3,
      3,
      4,
      4,
      4,
      5,
      5,
      5,
      6,
      6,
      6,
      7,
      7,
      7,
      8,
      8,
      8,
      9,
      9
    ],
    "spellSlots": [],
    "turnTable": null,
    "thiefBase": null,
    "classTraits": [
      {
        "tag": "identity",
        "text": "Fighter core class identity and advancement profile.",
        "sourceBook": "books/FullTextSearch.txt",
        "sourcePage": "",
        "sourceSnippet": "Class Ability Score Requirements Class Descriptions Watrior Fighter Paladin Ranger Wizard Mage Schools of Magic Specialist Wizards Illusionist Priest Cleric Pri"
      },
      {
        "tag": "armour",
        "text": "Allowed armour: all.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Allowed armour record for Fighter."
      },
      {
        "tag": "starting-gold",
        "text": "Starting gold: 5d4x10.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Starting gold record for Fighter."
      },
      {
        "tag": "weapon-groups",
        "text": "Weapon groups: all.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Weapon group record for Fighter."
      },
      {
        "tag": "thac0",
        "text": "THAC0 advancement table present with 30 entries.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "THAC0 table for Fighter."
      }
    ],
    "kits": [
      {
        "name": "Kit 0",
        "parentClass": "Fighter",
        "benefits": "No effect.",
        "restrictions": "None.",
        "specialAbilities": "None.",
        "note": "Default fallback kit; no mechanical effects.",
        "kitTraits": [
          {
            "tag": "default",
            "text": "Default no-effect kit kept on all classes.",
            "sourceBook": "data/classes.json",
            "sourcePage": "",
            "sourceSnippet": "Neutral default kit."
          }
        ]
      },
      {
        "name": "Myrmidon",
        "parentClass": "Fighter",
        "benefits": "Specializes in a single weapon gaining +1 bonus at 3rd level, +2 at 6th, +3 at 9th, +4 at 12th, +5 at 15th. Weapon specialization provides bonuses to attack rolls, damage rolls, and can grant additional attacks.",
        "restrictions": "Must specialize in single weapon choice and cannot effectively use other weapons. Must pledge loyalty to a cause, lord, or organization. Loss of weapon specialty causes severe combat penalty.",
        "specialAbilities": "Weapon specialization with progressive bonuses; can spend proficiency slots to advance specialization to mastery",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Specializes in a single weapon gaining +1 bonus at 3rd level, +2 at 6th, +3 at 9th, +4 at 12th, +5 at 15th. Weapon specialization provides bonuses to attack rolls, damage rolls, and can grant additional attacks.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "Amazon Barbarian Beast- Rider Berserker Cavalier Gladiator Myrmidon Noble Warrior Peasant Hero Pirate/Outlaw Samurai Savage Swashbuckler Wilderness Warrior Rec"
          },
          {
            "tag": "restriction",
            "text": "Must specialize in single weapon choice and cannot effectively use other weapons. Must pledge loyalty to a cause, lord, or organization. Loss of weapon specialty causes severe combat penalty.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "Amazon Barbarian Beast- Rider Berserker Cavalier Gladiator Myrmidon Noble Warrior Peasant Hero Pirate/Outlaw Samurai Savage Swashbuckler Wilderness Warrior Rec"
          },
          {
            "tag": "ability",
            "text": "Weapon specialization with progressive bonuses; can spend proficiency slots to advance specialization to mastery",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "Amazon Barbarian Beast- Rider Berserker Cavalier Gladiator Myrmidon Noble Warrior Peasant Hero Pirate/Outlaw Samurai Savage Swashbuckler Wilderness Warrior Rec"
          }
        ]
      },
      {
        "name": "Swashbuckler",
        "parentClass": "Fighter",
        "benefits": "When unarmored or in leather receives +1 to AC. Can perform acrobatic maneuvers like swinging from ropes, vaulting over obstacles, and theatrical combat moves. Natural charisma gains +1 bonus.",
        "restrictions": "Cannot wear armor heavier than chain mail or shields. Chaotic or neutral alignment required. Must maintain swashbuckling persona and avoid heavy, cumbersome tactics.",
        "specialAbilities": "Acrobatics, enhanced climbing, showmanship, dramatic combat techniques",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "When unarmored or in leather receives +1 to AC. Can perform acrobatic maneuvers like swinging from ropes, vaulting over obstacles, and theatrical combat moves. Natural charisma gains +1 bonus.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "l character kits that work very well for elves (such as the Swashbuckler and the Cavalier), suiting elf temperaments and preferences. Other kits are less elven,"
          },
          {
            "tag": "restriction",
            "text": "Cannot wear armor heavier than chain mail or shields. Chaotic or neutral alignment required. Must maintain swashbuckling persona and avoid heavy, cumbersome tactics.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "l character kits that work very well for elves (such as the Swashbuckler and the Cavalier), suiting elf temperaments and preferences. Other kits are less elven,"
          },
          {
            "tag": "ability",
            "text": "Acrobatics, enhanced climbing, showmanship, dramatic combat techniques",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "l character kits that work very well for elves (such as the Swashbuckler and the Cavalier), suiting elf temperaments and preferences. Other kits are less elven,"
          }
        ]
      },
      {
        "name": "Gladiator",
        "parentClass": "Fighter",
        "benefits": "Receives bonus proficiency slot and +1 HP per level for crowd appeal. Master of exotic crowd-pleasing weapons (scimitars, tridents, nets). +2 morale bonus when fighting before audience. Can feint opponent for AC bonus.",
        "restrictions": "Often indebted or enslaved, fighting in arenas for entertainment. Cannot refuse fights when prestige is at stake. Must maintain public image and combat reputation.",
        "specialAbilities": "Performance combat, weapon expertise (exotic), feinting, crowd manipulation",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Receives bonus proficiency slot and +1 HP per level for crowd appeal. Master of exotic crowd-pleasing weapons (scimitars, tridents, nets). +2 morale bonus when fighting before audience. Can feint opponent for AC bonus.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "inflict pain on their captives and force slaves to fight in gladiatorial games. Mind flayers are arrogant, viewing all other species only as cattle to be fed up"
          },
          {
            "tag": "restriction",
            "text": "Often indebted or enslaved, fighting in arenas for entertainment. Cannot refuse fights when prestige is at stake. Must maintain public image and combat reputation.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "inflict pain on their captives and force slaves to fight in gladiatorial games. Mind flayers are arrogant, viewing all other species only as cattle to be fed up"
          },
          {
            "tag": "ability",
            "text": "Performance combat, weapon expertise (exotic), feinting, crowd manipulation",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "inflict pain on their captives and force slaves to fight in gladiatorial games. Mind flayers are arrogant, viewing all other species only as cattle to be fed up"
          }
        ]
      },
      {
        "name": "Cavalier",
        "parentClass": "Fighter",
        "benefits": "Mounted combat expertise grants +1 AC when on horseback, +2 to mounted melee attack rolls, and +2 damage when charging. Loyalty to order provides divine protection (as if blessed). Extra horse handling and animal mastery proficiencies.",
        "restrictions": "Must belong to knightly order or similar organization and maintain its code. Cannot retreat from honorable challenge without shame and level penalties. Requires maintenance of warhorse and equipment.",
        "specialAbilities": "Superior horsemanship, warhorse bond, divine protection, jousting expertise",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Mounted combat expertise grants +1 AC when on horseback, +2 to mounted melee attack rolls, and +2 damage when charging. Loyalty to order provides divine protection (as if blessed). Extra horse handling and animal mastery proficiencies.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "work very well for elves (such as the Swashbuckler and the Cavalier), suiting elf temperaments and preferences. Other kits are less elven, but still offer inte"
          },
          {
            "tag": "restriction",
            "text": "Must belong to knightly order or similar organization and maintain its code. Cannot retreat from honorable challenge without shame and level penalties. Requires maintenance of warhorse and equipment.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "work very well for elves (such as the Swashbuckler and the Cavalier), suiting elf temperaments and preferences. Other kits are less elven, but still offer inte"
          },
          {
            "tag": "ability",
            "text": "Superior horsemanship, warhorse bond, divine protection, jousting expertise",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "work very well for elves (such as the Swashbuckler and the Cavalier), suiting elf temperaments and preferences. Other kits are less elven, but still offer inte"
          }
        ]
      },
      {
        "name": "Berserker",
        "parentClass": "Fighter",
        "benefits": "Can enter berserk state for limited rounds per day (equal to CON bonus). While berserk: +2 attack rolls, +3 damage, +10% HP temporarily, ignores pain and fatigue. Tremor sense detects vibrations from 30 feet away.",
        "restrictions": "Cannot wear heavy plate armor (chain mail and lighter only). Must have chaotic alignment. While berserk, cannot distinguish ally from enemy and cannot perform intricate tasks. Post-berserk fatigue.",
        "specialAbilities": "Berserk rage, tremor sense, improved damage resistance, temporary HP boost",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Can enter berserk state for limited rounds per day (equal to CON bonus). While berserk: +2 attack rolls, +3 damage, +10% HP temporarily, ignores pain and fatigue. Tremor sense detects vibrations from 30 feet away.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "th scale mail, shield, long sword, spear, long bow 31-40 20 berserkers: 2nd-level fighters with leather armor, shield, battle axe, broad sword, dagger (berserke"
          },
          {
            "tag": "restriction",
            "text": "Cannot wear heavy plate armor (chain mail and lighter only). Must have chaotic alignment. While berserk, cannot distinguish ally from enemy and cannot perform intricate tasks. Post-berserk fatigue.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "th scale mail, shield, long sword, spear, long bow 31-40 20 berserkers: 2nd-level fighters with leather armor, shield, battle axe, broad sword, dagger (berserke"
          },
          {
            "tag": "ability",
            "text": "Berserk rage, tremor sense, improved damage resistance, temporary HP boost",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "th scale mail, shield, long sword, spear, long bow 31-40 20 berserkers: 2nd-level fighters with leather armor, shield, battle axe, broad sword, dagger (berserke"
          }
        ]
      }
    ]
  },
  {
    "name": "Paladin",
    "startingGold": "5d4x10",
    "allowedArmour": "all",
    "weaponGroups": [
      "all"
    ],
    "thac0": [
      20,
      19,
      18,
      17,
      16,
      15,
      14,
      13,
      12,
      11,
      10,
      9,
      8,
      7,
      6,
      5,
      4,
      3,
      2,
      1,
      0,
      -1,
      -2,
      -3,
      -4,
      -5,
      -6,
      -7,
      -8,
      -9
    ],
    "saves": {
      "paralyzePoisonDeath": [
        14,
        13,
        13,
        12,
        12,
        11,
        11,
        10,
        10,
        9,
        9,
        8,
        8,
        7,
        7,
        6,
        6,
        5,
        5,
        4
      ],
      "rodStaffWand": [
        16,
        15,
        15,
        14,
        14,
        13,
        13,
        12,
        12,
        11,
        11,
        10,
        10,
        9,
        9,
        8,
        8,
        7,
        7,
        6
      ],
      "petrificationPolymorph": [
        15,
        14,
        14,
        13,
        13,
        12,
        12,
        11,
        11,
        10,
        10,
        9,
        9,
        8,
        8,
        7,
        7,
        6,
        6,
        5
      ],
      "breathWeapon": [
        17,
        16,
        16,
        15,
        15,
        14,
        14,
        13,
        13,
        12,
        12,
        11,
        11,
        10,
        10,
        9,
        9,
        8,
        8,
        7
      ],
      "spell": [
        18,
        17,
        17,
        16,
        16,
        15,
        15,
        14,
        14,
        13,
        13,
        12,
        12,
        11,
        11,
        10,
        10,
        9,
        9,
        8
      ]
    },
    "weaponProficiencies": [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    "nonweaponProficiencies": [
      3,
      3,
      3,
      4,
      4,
      4,
      5,
      5,
      5,
      6,
      6,
      6,
      7,
      7,
      7,
      8,
      8,
      8,
      9,
      9
    ],
    "spellSlots": [
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        1
      ],
      [
        1
      ],
      [
        1,
        1
      ],
      [
        1,
        1
      ],
      [
        1,
        1
      ],
      [
        1,
        1
      ],
      [
        1,
        1,
        1
      ],
      [
        1,
        1,
        1
      ],
      [
        1,
        1,
        1
      ],
      [
        1,
        1,
        1
      ],
      [
        1,
        1,
        1,
        1
      ],
      [
        1,
        1,
        1,
        1
      ]
    ],
    "turnTable": [
      "-",
      "-",
      "-",
      "-",
      "T",
      "T",
      "D",
      "D",
      "D",
      "2D",
      "2D",
      "3D",
      "3D",
      "4D",
      "4D",
      "5D",
      "5D",
      "6D",
      "6D",
      "7D"
    ],
    "thiefBase": null,
    "classTraits": [
      {
        "tag": "identity",
        "text": "Paladin core class identity and advancement profile.",
        "sourceBook": "books/FullTextSearch.txt",
        "sourcePage": "",
        "sourceSnippet": "ility Score Requirements Class Descriptions Watrior Fighter Paladin Ranger Wizard Mage Schools of Magic Specialist Wizards Illusionist Priest Cleric Priests of"
      },
      {
        "tag": "armour",
        "text": "Allowed armour: all.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Allowed armour record for Paladin."
      },
      {
        "tag": "starting-gold",
        "text": "Starting gold: 5d4x10.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Starting gold record for Paladin."
      },
      {
        "tag": "weapon-groups",
        "text": "Weapon groups: all.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Weapon group record for Paladin."
      },
      {
        "tag": "thac0",
        "text": "THAC0 advancement table present with 30 entries.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "THAC0 table for Paladin."
      },
      {
        "tag": "spell-progression",
        "text": "Spell-slot progression table present with 20 rows.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Spell-slot table for Paladin."
      },
      {
        "tag": "turn-undead",
        "text": "Turn undead progression is available for this class.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Turn table for Paladin."
      }
    ],
    "kits": [
      {
        "name": "Kit 0",
        "parentClass": "Paladin",
        "benefits": "No effect.",
        "restrictions": "None.",
        "specialAbilities": "None.",
        "note": "Default fallback kit; no mechanical effects.",
        "kitTraits": [
          {
            "tag": "default",
            "text": "Default no-effect kit kept on all classes.",
            "sourceBook": "data/classes.json",
            "sourcePage": "",
            "sourceSnippet": "Neutral default kit."
          }
        ]
      },
      {
        "name": "Inquisitor",
        "parentClass": "Paladin",
        "benefits": "Expert at reading body language and tone; can detect lies with a Wisdom check (bonus equal to charisma modifier). Can interrogate prisoners, extract information without torture. Receives +2 to perception checks against evil-doers and heretics.",
        "restrictions": "Must be lawful good alignment. Must actively pursue religious heretics and evil-doers. Restricted to church hierarchy decisions and cannot act independently.",
        "specialAbilities": "Detect lies, interrogation mastery, perception bonus, religious authority",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Expert at reading body language and tone; can detect lies with a Wisdom check (bonus equal to charisma modifier). Can interrogate prisoners, extract information without torture. Receives +2 to perception checks against evil-doers and heretics.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "on outweigh any moral questions raised by their actions. An inquisitor determined to ferret out traitors at any cost or a soldier who never questions his orders"
          },
          {
            "tag": "restriction",
            "text": "Must be lawful good alignment. Must actively pursue religious heretics and evil-doers. Restricted to church hierarchy decisions and cannot act independently.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "on outweigh any moral questions raised by their actions. An inquisitor determined to ferret out traitors at any cost or a soldier who never questions his orders"
          },
          {
            "tag": "ability",
            "text": "Detect lies, interrogation mastery, perception bonus, religious authority",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "on outweigh any moral questions raised by their actions. An inquisitor determined to ferret out traitors at any cost or a soldier who never questions his orders"
          }
        ]
      },
      {
        "name": "Cavalier",
        "parentClass": "Paladin",
        "benefits": "Mounted combat mastery grants +1 AC when mounted, +3 damage while charging on horseback, jousting expertise. Can automatically control mount in combat. Receives honor bonus to charisma-based interactions related to knightly service.",
        "restrictions": "Must own, maintain, and bond with noble warhorse (magical horse preferred). Cannot refuse righteous challenge from evil foe or rival knight. Oath requires loyalty to crown or church.",
        "specialAbilities": "Superior horsemanship, jousting mastery, warhorse bond, chivalric authority",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Mounted combat mastery grants +1 AC when mounted, +3 damage while charging on horseback, jousting expertise. Can automatically control mount in combat. Receives honor bonus to charisma-based interactions related to knightly service.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "work very well for elves (such as the Swashbuckler and the Cavalier), suiting elf temperaments and preferences. Other kits are less elven, but still offer inte"
          },
          {
            "tag": "restriction",
            "text": "Must own, maintain, and bond with noble warhorse (magical horse preferred). Cannot refuse righteous challenge from evil foe or rival knight. Oath requires loyalty to crown or church.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "work very well for elves (such as the Swashbuckler and the Cavalier), suiting elf temperaments and preferences. Other kits are less elven, but still offer inte"
          },
          {
            "tag": "ability",
            "text": "Superior horsemanship, jousting mastery, warhorse bond, chivalric authority",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "work very well for elves (such as the Swashbuckler and the Cavalier), suiting elf temperaments and preferences. Other kits are less elven, but still offer inte"
          }
        ]
      },
      {
        "name": "Enforcer",
        "parentClass": "Paladin",
        "benefits": "Intimidating presence grants +2 bonus when using intimidation checks and threat displays. Master of tracking and pursuit (can follow track up to 7 days old). Divine authority to pursue wrongdoers across lands. Receives backing of legal authority in settlements.",
        "restrictions": "Must serve a legal authority (king, church, lord, or law enforcement organization). Cannot show mercy to known criminals or heretics. Must bring criminals to justice rather than execute privately.",
        "specialAbilities": "Intimidation mastery, tracking expertise, legal authority, divine warrant",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Intimidating presence grants +2 bonus when using intimidation checks and threat displays. Master of tracking and pursuit (can follow track up to 7 days old). Divine authority to pursue wrongdoers across lands. Receives backing of legal authority in settlements.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "groups throughout the universe as mercenaries, bodyguards, enforcers, and general legbreakers. The giff is humanoid, with stocky, flat, cylindrical legs and a"
          },
          {
            "tag": "restriction",
            "text": "Must serve a legal authority (king, church, lord, or law enforcement organization). Cannot show mercy to known criminals or heretics. Must bring criminals to justice rather than execute privately.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "groups throughout the universe as mercenaries, bodyguards, enforcers, and general legbreakers. The giff is humanoid, with stocky, flat, cylindrical legs and a"
          },
          {
            "tag": "ability",
            "text": "Intimidation mastery, tracking expertise, legal authority, divine warrant",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "groups throughout the universe as mercenaries, bodyguards, enforcers, and general legbreakers. The giff is humanoid, with stocky, flat, cylindrical legs and a"
          }
        ]
      }
    ]
  },
  {
    "name": "Ranger",
    "startingGold": "5d4x10",
    "allowedArmour": "chainmail_and_below",
    "weaponGroups": [
      "all"
    ],
    "thac0": [
      20,
      19,
      18,
      17,
      16,
      15,
      14,
      13,
      12,
      11,
      10,
      9,
      8,
      7,
      6,
      5,
      4,
      3,
      2,
      1,
      0,
      -1,
      -2,
      -3,
      -4,
      -5,
      -6,
      -7,
      -8,
      -9
    ],
    "saves": {
      "paralyzePoisonDeath": [
        14,
        13,
        13,
        12,
        12,
        11,
        11,
        10,
        10,
        9,
        9,
        8,
        8,
        7,
        7,
        6,
        6,
        5,
        5,
        4
      ],
      "rodStaffWand": [
        16,
        15,
        15,
        14,
        14,
        13,
        13,
        12,
        12,
        11,
        11,
        10,
        10,
        9,
        9,
        8,
        8,
        7,
        7,
        6
      ],
      "petrificationPolymorph": [
        15,
        14,
        14,
        13,
        13,
        12,
        12,
        11,
        11,
        10,
        10,
        9,
        9,
        8,
        8,
        7,
        7,
        6,
        6,
        5
      ],
      "breathWeapon": [
        17,
        16,
        16,
        15,
        15,
        14,
        14,
        13,
        13,
        12,
        12,
        11,
        11,
        10,
        10,
        9,
        9,
        8,
        8,
        7
      ],
      "spell": [
        18,
        17,
        17,
        16,
        16,
        15,
        15,
        14,
        14,
        13,
        13,
        12,
        12,
        11,
        11,
        10,
        10,
        9,
        9,
        8
      ]
    },
    "weaponProficiencies": [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    "nonweaponProficiencies": [
      3,
      3,
      3,
      4,
      4,
      4,
      5,
      5,
      5,
      6,
      6,
      6,
      7,
      7,
      7,
      8,
      8,
      8,
      9,
      9
    ],
    "spellSlots": [
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        1
      ],
      [
        1
      ],
      [
        1,
        1
      ],
      [
        1,
        1
      ],
      [
        1,
        1
      ],
      [
        1,
        1,
        1
      ]
    ],
    "turnTable": null,
    "thiefBase": null,
    "classTraits": [
      {
        "tag": "identity",
        "text": "Ranger core class identity and advancement profile.",
        "sourceBook": "books/FullTextSearch.txt",
        "sourcePage": "",
        "sourceSnippet": "ore Requirements Class Descriptions Watrior Fighter Paladin Ranger Wizard Mage Schools of Magic Specialist Wizards Illusionist Priest Cleric Priests of Specific"
      },
      {
        "tag": "armour",
        "text": "Allowed armour: chainmail_and_below.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Allowed armour record for Ranger."
      },
      {
        "tag": "starting-gold",
        "text": "Starting gold: 5d4x10.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Starting gold record for Ranger."
      },
      {
        "tag": "weapon-groups",
        "text": "Weapon groups: all.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Weapon group record for Ranger."
      },
      {
        "tag": "thac0",
        "text": "THAC0 advancement table present with 30 entries.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "THAC0 table for Ranger."
      },
      {
        "tag": "spell-progression",
        "text": "Spell-slot progression table present with 20 rows.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Spell-slot table for Ranger."
      }
    ],
    "kits": [
      {
        "name": "Kit 0",
        "parentClass": "Ranger",
        "benefits": "No effect.",
        "restrictions": "None.",
        "specialAbilities": "None.",
        "note": "Default fallback kit; no mechanical effects.",
        "kitTraits": [
          {
            "tag": "default",
            "text": "Default no-effect kit kept on all classes.",
            "sourceBook": "data/classes.json",
            "sourcePage": "",
            "sourceSnippet": "Neutral default kit."
          }
        ]
      },
      {
        "name": "Archer",
        "parentClass": "Ranger",
        "benefits": "Specialized in ranged combat with bows/crossbows receiving +1 attack bonus and +2 damage. Can rapid-fire (shoot multiple times) as bonus action at +2 penalty to AC. Called shots allow targeting specific body parts for special effects.",
        "restrictions": "Must focus proficiencies on missile weapons and archery techniques. Cannot effectively use melee weapons (suffer -2 penalty). Must maintain bow and ammunition supply.",
        "specialAbilities": "Rapid fire, called shots, arrow trick shots, extended range",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Specialized in ranged combat with bows/crossbows receiving +1 attack bonus and +2 damage. Can rapid-fire (shoot multiple times) as bonus action at +2 penalty to AC. Called shots allow targeting specific body parts for special effects.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "eceive +1 bonus to attack and damage rolls) 41-65 20 expert archers: Ist-level fighters with studded leather armor, long bows or crossbows (+2 to hit, or bow sp"
          },
          {
            "tag": "restriction",
            "text": "Must focus proficiencies on missile weapons and archery techniques. Cannot effectively use melee weapons (suffer -2 penalty). Must maintain bow and ammunition supply.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "eceive +1 bonus to attack and damage rolls) 41-65 20 expert archers: Ist-level fighters with studded leather armor, long bows or crossbows (+2 to hit, or bow sp"
          },
          {
            "tag": "ability",
            "text": "Rapid fire, called shots, arrow trick shots, extended range",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "eceive +1 bonus to attack and damage rolls) 41-65 20 expert archers: Ist-level fighters with studded leather armor, long bows or crossbows (+2 to hit, or bow sp"
          }
        ]
      },
      {
        "name": "Beastmaster",
        "parentClass": "Ranger",
        "benefits": "Can communicate with and mentally direct a bonded animal companion (wolf, bear, eagle, etc.). Animal gains experience and levels alongside ranger. Telepathic link allows coordination in battle. Animal's senses enhance ranger capabilities (scent, sight, hearing bonuses).",
        "restrictions": "Must have active animal companion at all times. If animal dies, ranger suffers level drain and must complete dangerous ritual to gain new companion. Animal loyalty depends on ranger treatment.",
        "specialAbilities": "Animal communication, telepathic bond, animal training mastery",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Can communicate with and mentally direct a bonded animal companion (wolf, bear, eagle, etc.). Animal gains experience and levels alongside ranger. Telepathic link allows coordination in battle. Animal's senses enhance ranger capabilities (scent, sight, hearing bonuses).",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "ts Acquiring Kits DM Decisions Kit Subsections List of Kits Beastmaster Explorer Falconer Feralan Forest Runner Giant Killer Greenwood Ranger Guardian Justifier"
          },
          {
            "tag": "restriction",
            "text": "Must have active animal companion at all times. If animal dies, ranger suffers level drain and must complete dangerous ritual to gain new companion. Animal loyalty depends on ranger treatment.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "ts Acquiring Kits DM Decisions Kit Subsections List of Kits Beastmaster Explorer Falconer Feralan Forest Runner Giant Killer Greenwood Ranger Guardian Justifier"
          },
          {
            "tag": "ability",
            "text": "Animal communication, telepathic bond, animal training mastery",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "ts Acquiring Kits DM Decisions Kit Subsections List of Kits Beastmaster Explorer Falconer Feralan Forest Runner Giant Killer Greenwood Ranger Guardian Justifier"
          }
        ]
      },
      {
        "name": "Mountain Man",
        "parentClass": "Ranger",
        "benefits": "Expert mountaineer with +3 bonus to climbing and mountain survival checks. Can navigate treacherous terrain at normal speed. Never suffers penalties for climbing in bad weather. Resistance to cold and altitude effects. Can predict mountain storms.",
        "restrictions": "Most effective in mountainous terrain; effectiveness reduced in other environments by 50%. Must dedicate ranger abilities to mountain region protection. Often becomes isolated from civilization.",
        "specialAbilities": "Mountain climbing expertise, altitude mastery, weather prediction, survival bonuses",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Expert mountaineer with +3 bonus to climbing and mountain survival checks. Can navigate treacherous terrain at normal speed. Never suffers penalties for climbing in bad weather. Resistance to cold and altitude effects. Can predict mountain storms.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "est Runner Giant Killer Greenwood Ranger Guardian Justifier Mountain Man Pathfinder Sea Ranger Seeker Stalker Warden Abandoning Kits Creating New Kits Demi-Rang"
          },
          {
            "tag": "restriction",
            "text": "Most effective in mountainous terrain; effectiveness reduced in other environments by 50%. Must dedicate ranger abilities to mountain region protection. Often becomes isolated from civilization.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "est Runner Giant Killer Greenwood Ranger Guardian Justifier Mountain Man Pathfinder Sea Ranger Seeker Stalker Warden Abandoning Kits Creating New Kits Demi-Rang"
          },
          {
            "tag": "ability",
            "text": "Mountain climbing expertise, altitude mastery, weather prediction, survival bonuses",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "est Runner Giant Killer Greenwood Ranger Guardian Justifier Mountain Man Pathfinder Sea Ranger Seeker Stalker Warden Abandoning Kits Creating New Kits Demi-Rang"
          }
        ]
      },
      {
        "name": "Stalker",
        "parentClass": "Ranger",
        "benefits": "Master of stealth and ambush tactics with bonuses to Hide in Shadows and Move Silently equal to ranger level (instead of half-level). Can remain hidden while moving. Ambush attacks gain surprise round regardless of enemy perception. Backstab damage increases by weapon die size.",
        "restrictions": "Often operates alone for extended periods with minimal social interaction. Cannot effectively lead large groups. Must avoid direct confrontation when possible. Chaotic alignment recommended.",
        "specialAbilities": "Hide in shadows, move silently mastery, ambush tactics, backstab enhancement",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Master of stealth and ambush tactics with bonuses to Hide in Shadows and Move Silently equal to ranger level (instead of half-level). Can remain hidden while moving. Ambush attacks gain surprise round regardless of enemy perception. Backstab damage increases by weapon die size.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "and disappears forever or is spirited away by an invisible stalker, the party has not lost everything. To illustrate another consideration, you are better off"
          },
          {
            "tag": "restriction",
            "text": "Often operates alone for extended periods with minimal social interaction. Cannot effectively lead large groups. Must avoid direct confrontation when possible. Chaotic alignment recommended.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "and disappears forever or is spirited away by an invisible stalker, the party has not lost everything. To illustrate another consideration, you are better off"
          },
          {
            "tag": "ability",
            "text": "Hide in shadows, move silently mastery, ambush tactics, backstab enhancement",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "and disappears forever or is spirited away by an invisible stalker, the party has not lost everything. To illustrate another consideration, you are better off"
          }
        ]
      }
    ]
  },
  {
    "name": "Mage",
    "startingGold": "4d4x10",
    "allowedArmour": "none",
    "weaponGroups": [
      "dagger",
      "staff",
      "dart",
      "knife"
    ],
    "thac0": [
      20,
      20,
      20,
      19,
      19,
      19,
      18,
      18,
      18,
      17,
      17,
      17,
      16,
      16,
      16,
      15,
      15,
      15,
      14,
      14,
      14,
      13,
      13,
      13,
      12,
      12,
      12,
      11,
      11,
      11
    ],
    "saves": {
      "paralyzePoisonDeath": [
        14,
        14,
        14,
        13,
        13,
        13,
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10,
        10,
        9,
        9,
        9,
        8,
        8
      ],
      "rodStaffWand": [
        11,
        11,
        11,
        10,
        10,
        10,
        9,
        9,
        9,
        8,
        8,
        8,
        7,
        7,
        7,
        6,
        6,
        6,
        5,
        5
      ],
      "petrificationPolymorph": [
        13,
        13,
        13,
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10,
        10,
        9,
        9,
        9,
        8,
        8,
        8,
        7,
        7
      ],
      "breathWeapon": [
        15,
        15,
        15,
        14,
        14,
        14,
        13,
        13,
        13,
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10,
        10,
        9,
        9
      ],
      "spell": [
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10,
        10,
        9,
        9,
        9,
        8,
        8,
        8,
        7,
        7,
        7,
        6,
        6
      ]
    },
    "weaponProficiencies": [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    "nonweaponProficiencies": [
      4,
      4,
      4,
      5,
      5,
      5,
      6,
      6,
      6,
      7,
      7,
      7,
      8,
      8,
      8,
      9,
      9,
      9,
      10,
      10
    ],
    "spellSlots": [
      [
        1
      ],
      [
        2
      ],
      [
        2,
        1
      ],
      [
        3,
        1
      ],
      [
        3,
        2
      ],
      [
        3,
        2,
        1
      ],
      [
        3,
        3,
        1
      ],
      [
        3,
        3,
        2
      ],
      [
        3,
        3,
        2,
        1
      ],
      [
        3,
        3,
        3,
        1
      ],
      [
        3,
        3,
        3,
        2
      ],
      [
        3,
        3,
        3,
        2,
        1
      ],
      [
        3,
        3,
        3,
        3,
        1
      ],
      [
        3,
        3,
        3,
        3,
        2
      ],
      [
        3,
        3,
        3,
        3,
        2,
        1
      ],
      [
        3,
        3,
        3,
        3,
        3,
        1
      ],
      [
        3,
        3,
        3,
        3,
        3,
        2
      ],
      [
        3,
        3,
        3,
        3,
        3,
        2,
        1
      ],
      [
        3,
        3,
        3,
        3,
        3,
        2,
        1
      ],
      [
        3,
        3,
        3,
        3,
        3,
        2,
        1,
        1
      ]
    ],
    "turnTable": null,
    "thiefBase": null,
    "classTraits": [
      {
        "tag": "identity",
        "text": "Mage core class identity and advancement profile.",
        "sourceBook": "books/FullTextSearch.txt",
        "sourcePage": "",
        "sourceSnippet": "ts Class Descriptions Watrior Fighter Paladin Ranger Wizard Mage Schools of Magic Specialist Wizards Illusionist Priest Cleric Priests of Specific Mythoi Requir"
      },
      {
        "tag": "armour",
        "text": "Allowed armour: none.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Allowed armour record for Mage."
      },
      {
        "tag": "starting-gold",
        "text": "Starting gold: 4d4x10.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Starting gold record for Mage."
      },
      {
        "tag": "weapon-groups",
        "text": "Weapon groups: dagger, staff, dart, knife.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Weapon group record for Mage."
      },
      {
        "tag": "thac0",
        "text": "THAC0 advancement table present with 30 entries.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "THAC0 table for Mage."
      },
      {
        "tag": "spell-progression",
        "text": "Spell-slot progression table present with 20 rows.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Spell-slot table for Mage."
      }
    ],
    "kits": [
      {
        "name": "Kit 0",
        "parentClass": "Mage",
        "benefits": "No effect.",
        "restrictions": "None.",
        "specialAbilities": "None.",
        "note": "Default fallback kit; no mechanical effects.",
        "kitTraits": [
          {
            "tag": "default",
            "text": "Default no-effect kit kept on all classes.",
            "sourceBook": "data/classes.json",
            "sourcePage": "",
            "sourceSnippet": "Neutral default kit."
          }
        ]
      },
      {
        "name": "Abjurer",
        "parentClass": "Mage",
        "benefits": "Specialist in abjuration school; extra spell slot per level.",
        "restrictions": "Cannot cast enchantment/charm spells.",
        "specialAbilities": "+15% chance to learn abjuration spells",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Specialist in abjuration school; extra spell slot per level.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "m Ability Specialist School Race Score Opposition School(s) Abjurer Abjuration H 15 Wis Alteration & Ilusion Conjurer Conj./Summ. H,_E 15 Con Gr. Divin. & Invoc"
          },
          {
            "tag": "restriction",
            "text": "Cannot cast enchantment/charm spells.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "m Ability Specialist School Race Score Opposition School(s) Abjurer Abjuration H 15 Wis Alteration & Ilusion Conjurer Conj./Summ. H,_E 15 Con Gr. Divin. & Invoc"
          },
          {
            "tag": "ability",
            "text": "+15% chance to learn abjuration spells",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "m Ability Specialist School Race Score Opposition School(s) Abjurer Abjuration H 15 Wis Alteration & Ilusion Conjurer Conj./Summ. H,_E 15 Con Gr. Divin. & Invoc"
          }
        ]
      },
      {
        "name": "Conjurer",
        "parentClass": "Mage",
        "benefits": "Specialist in conjuration/summoning.",
        "restrictions": "Cannot cast divination spells.",
        "specialAbilities": "+15% chance to learn conjuration spells",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Specialist in conjuration/summoning.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "School(s) Abjurer Abjuration H 15 Wis Alteration & Ilusion Conjurer Conj./Summ. H,_E 15 Con Gr. Divin. & Invocation Diviner Gr. Divin. H,_E,E 16 Wis Conj./Summ"
          },
          {
            "tag": "restriction",
            "text": "Cannot cast divination spells.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "School(s) Abjurer Abjuration H 15 Wis Alteration & Ilusion Conjurer Conj./Summ. H,_E 15 Con Gr. Divin. & Invocation Diviner Gr. Divin. H,_E,E 16 Wis Conj./Summ"
          },
          {
            "tag": "ability",
            "text": "+15% chance to learn conjuration spells",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "School(s) Abjurer Abjuration H 15 Wis Alteration & Ilusion Conjurer Conj./Summ. H,_E 15 Con Gr. Divin. & Invocation Diviner Gr. Divin. H,_E,E 16 Wis Conj./Summ"
          }
        ]
      },
      {
        "name": "Diviner",
        "parentClass": "Mage",
        "benefits": "Specialist in divination; may receive visions.",
        "restrictions": "Cannot cast illusion spells.",
        "specialAbilities": "+15% chance to learn divination spells",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Specialist in divination; may receive visions.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "on Conjurer Conj./Summ. H,_E 15 Con Gr. Divin. & Invocation Diviner Gr. Divin. H,_E,E 16 Wis Conj./Summ. Enchanter Ench./Charm H,_E,E 16 Cha Invoc./Evoc. & Necr"
          },
          {
            "tag": "restriction",
            "text": "Cannot cast illusion spells.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "on Conjurer Conj./Summ. H,_E 15 Con Gr. Divin. & Invocation Diviner Gr. Divin. H,_E,E 16 Wis Conj./Summ. Enchanter Ench./Charm H,_E,E 16 Cha Invoc./Evoc. & Necr"
          },
          {
            "tag": "ability",
            "text": "+15% chance to learn divination spells",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "on Conjurer Conj./Summ. H,_E 15 Con Gr. Divin. & Invocation Diviner Gr. Divin. H,_E,E 16 Wis Conj./Summ. Enchanter Ench./Charm H,_E,E 16 Cha Invoc./Evoc. & Necr"
          }
        ]
      },
      {
        "name": "Enchanter",
        "parentClass": "Mage",
        "benefits": "Specialist in enchantment/charm.",
        "restrictions": "Cannot cast invocation/evocation spells.",
        "specialAbilities": "+15% chance to learn enchantment spells",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Specialist in enchantment/charm.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": ". & Invocation Diviner Gr. Divin. H,_E,E 16 Wis Conj./Summ. Enchanter Ench./Charm H,_E,E 16 Cha Invoc./Evoc. & Necromancy Illusionist Illusion H, G 16 Dex Necro"
          },
          {
            "tag": "restriction",
            "text": "Cannot cast invocation/evocation spells.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": ". & Invocation Diviner Gr. Divin. H,_E,E 16 Wis Conj./Summ. Enchanter Ench./Charm H,_E,E 16 Cha Invoc./Evoc. & Necromancy Illusionist Illusion H, G 16 Dex Necro"
          },
          {
            "tag": "ability",
            "text": "+15% chance to learn enchantment spells",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": ". & Invocation Diviner Gr. Divin. H,_E,E 16 Wis Conj./Summ. Enchanter Ench./Charm H,_E,E 16 Cha Invoc./Evoc. & Necromancy Illusionist Illusion H, G 16 Dex Necro"
          }
        ]
      },
      {
        "name": "Illusionist",
        "parentClass": "Mage",
        "benefits": "Specialist in illusion/phantasm; illusions are harder to disbelieve.",
        "restrictions": "Cannot cast necromancy spells.",
        "specialAbilities": "+15% chance to learn illusion spells",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Specialist in illusion/phantasm; illusions are harder to disbelieve.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "adin Ranger Wizard Mage Schools of Magic Specialist Wizards Illusionist Priest Cleric Priests of Specific Mythoi Requirements Weapons Allowed Spells Allowed (Sp"
          },
          {
            "tag": "restriction",
            "text": "Cannot cast necromancy spells.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "adin Ranger Wizard Mage Schools of Magic Specialist Wizards Illusionist Priest Cleric Priests of Specific Mythoi Requirements Weapons Allowed Spells Allowed (Sp"
          },
          {
            "tag": "ability",
            "text": "+15% chance to learn illusion spells",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "adin Ranger Wizard Mage Schools of Magic Specialist Wizards Illusionist Priest Cleric Priests of Specific Mythoi Requirements Weapons Allowed Spells Allowed (Sp"
          }
        ]
      },
      {
        "name": "Invoker",
        "parentClass": "Mage",
        "benefits": "Specialist in invocation/evocation; spells do more damage.",
        "restrictions": "Cannot cast enchantment/charm spells.",
        "specialAbilities": "+15% chance to learn invocation spells",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Specialist in invocation/evocation; spells do more damage.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "lusionist Illusion H, G 16 Dex Necro., Invoc./Evoc., Abjur. Invoker Invoc./Evoc. H 16 Con Ench./Charm Conj./Summ. Necromancer Necromancy H 16 Wis Illusion & Enc"
          },
          {
            "tag": "restriction",
            "text": "Cannot cast enchantment/charm spells.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "lusionist Illusion H, G 16 Dex Necro., Invoc./Evoc., Abjur. Invoker Invoc./Evoc. H 16 Con Ench./Charm Conj./Summ. Necromancer Necromancy H 16 Wis Illusion & Enc"
          },
          {
            "tag": "ability",
            "text": "+15% chance to learn invocation spells",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "lusionist Illusion H, G 16 Dex Necro., Invoc./Evoc., Abjur. Invoker Invoc./Evoc. H 16 Con Ench./Charm Conj./Summ. Necromancer Necromancy H 16 Wis Illusion & Enc"
          }
        ]
      },
      {
        "name": "Necromancer",
        "parentClass": "Mage",
        "benefits": "Specialist in necromancy; undead fear the mage.",
        "restrictions": "Cannot cast illusion spells.",
        "specialAbilities": "+15% chance to learn necromancy spells",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Specialist in necromancy; undead fear the mage.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "bjur. Invoker Invoc./Evoc. H 16 Con Ench./Charm Conj./Summ. Necromancer Necromancy H 16 Wis Illusion & Ench./Charm Transmuter Alteration H,_E 15 Dex Abjuration"
          },
          {
            "tag": "restriction",
            "text": "Cannot cast illusion spells.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "bjur. Invoker Invoc./Evoc. H 16 Con Ench./Charm Conj./Summ. Necromancer Necromancy H 16 Wis Illusion & Ench./Charm Transmuter Alteration H,_E 15 Dex Abjuration"
          },
          {
            "tag": "ability",
            "text": "+15% chance to learn necromancy spells",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "bjur. Invoker Invoc./Evoc. H 16 Con Ench./Charm Conj./Summ. Necromancer Necromancy H 16 Wis Illusion & Ench./Charm Transmuter Alteration H,_E 15 Dex Abjuration"
          }
        ]
      },
      {
        "name": "Transmuter",
        "parentClass": "Mage",
        "benefits": "Specialist in alteration/transmutation.",
        "restrictions": "Cannot cast abjuration spells.",
        "specialAbilities": "+15% chance to learn transmutation spells",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Specialist in alteration/transmutation.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "umm. Necromancer Necromancy H 16 Wis Illusion & Ench./Charm Transmuter Alteration H,_E 15 Dex Abjuration & Necromancy This diagram illustrates the schools that"
          },
          {
            "tag": "restriction",
            "text": "Cannot cast abjuration spells.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "umm. Necromancer Necromancy H 16 Wis Illusion & Ench./Charm Transmuter Alteration H,_E 15 Dex Abjuration & Necromancy This diagram illustrates the schools that"
          },
          {
            "tag": "ability",
            "text": "+15% chance to learn transmutation spells",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "umm. Necromancer Necromancy H 16 Wis Illusion & Ench./Charm Transmuter Alteration H,_E 15 Dex Abjuration & Necromancy This diagram illustrates the schools that"
          }
        ]
      },
      {
        "name": "Elementalist",
        "parentClass": "Mage",
        "benefits": "Specialist in elemental magic (fire, water, earth, air).",
        "restrictions": "Opposing elements cannot be cast.",
        "specialAbilities": "Elemental resistance, bonus damage",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Specialist in elemental magic (fire, water, earth, air).",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "ic in these pages-- wild magic, cooperative magic, focuses, elementalists, and more. In the end, the Tome of Magic offers more than just spells--it gives breadt"
          },
          {
            "tag": "restriction",
            "text": "Opposing elements cannot be cast.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "ic in these pages-- wild magic, cooperative magic, focuses, elementalists, and more. In the end, the Tome of Magic offers more than just spells--it gives breadt"
          },
          {
            "tag": "ability",
            "text": "Elemental resistance, bonus damage",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "ic in these pages-- wild magic, cooperative magic, focuses, elementalists, and more. In the end, the Tome of Magic offers more than just spells--it gives breadt"
          }
        ]
      },
      {
        "name": "Wild Mage",
        "parentClass": "Mage",
        "benefits": "Casts unpredictable, chaotic magic; wild surge potential.",
        "restrictions": "Spells may go awry; unpredictable effects.",
        "specialAbilities": "Wild surge table access",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Casts unpredictable, chaotic magic; wild surge potential.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "wer, just being explored and discovered for the first time. Wild mages are rare and exotic. Long before encountering such a wizard, characters may hear tell of"
          },
          {
            "tag": "restriction",
            "text": "Spells may go awry; unpredictable effects.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "wer, just being explored and discovered for the first time. Wild mages are rare and exotic. Long before encountering such a wizard, characters may hear tell of"
          },
          {
            "tag": "ability",
            "text": "Wild surge table access",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "wer, just being explored and discovered for the first time. Wild mages are rare and exotic. Long before encountering such a wizard, characters may hear tell of"
          }
        ]
      }
    ]
  },
  {
    "name": "Cleric",
    "startingGold": "3d6x10",
    "allowedArmour": "all",
    "weaponGroups": [
      "bludgeoning"
    ],
    "thac0": [
      20,
      18,
      18,
      18,
      18,
      16,
      16,
      16,
      16,
      14,
      14,
      14,
      14,
      12,
      12,
      12,
      12,
      10,
      10,
      10,
      10,
      8,
      8,
      8,
      8,
      6,
      6,
      6,
      6,
      4
    ],
    "saves": {
      "paralyzePoisonDeath": [
        10,
        10,
        10,
        9,
        9,
        9,
        8,
        8,
        8,
        7,
        7,
        7,
        6,
        6,
        6,
        5,
        5,
        5,
        4,
        4
      ],
      "rodStaffWand": [
        14,
        14,
        14,
        13,
        13,
        13,
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10,
        10,
        9,
        9,
        9,
        8,
        8
      ],
      "petrificationPolymorph": [
        13,
        13,
        13,
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10,
        10,
        9,
        9,
        9,
        8,
        8,
        8,
        7,
        7
      ],
      "breathWeapon": [
        16,
        16,
        16,
        15,
        15,
        15,
        14,
        14,
        14,
        13,
        13,
        13,
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10
      ],
      "spell": [
        15,
        15,
        15,
        14,
        14,
        14,
        13,
        13,
        13,
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10,
        10,
        9,
        9
      ]
    },
    "weaponProficiencies": [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    "nonweaponProficiencies": [
      4,
      4,
      4,
      5,
      5,
      5,
      6,
      6,
      6,
      7,
      7,
      7,
      8,
      8,
      8,
      9,
      9,
      9,
      10,
      10
    ],
    "spellSlots": [
      [
        1
      ],
      [
        1
      ],
      [
        1,
        1
      ],
      [
        2,
        1
      ],
      [
        2,
        2
      ],
      [
        2,
        2,
        1
      ],
      [
        2,
        2,
        2
      ],
      [
        3,
        3,
        2,
        1
      ],
      [
        3,
        3,
        3,
        2
      ],
      [
        3,
        3,
        3,
        3
      ],
      [
        3,
        3,
        3,
        3,
        1
      ],
      [
        4,
        4,
        3,
        3,
        2
      ],
      [
        4,
        4,
        4,
        3,
        3
      ],
      [
        4,
        4,
        4,
        4,
        3
      ],
      [
        5,
        5,
        5,
        4,
        4
      ],
      [
        5,
        5,
        5,
        5,
        4,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        2
      ],
      [
        6,
        6,
        6,
        5,
        5,
        3
      ],
      [
        6,
        6,
        6,
        6,
        6,
        4
      ],
      [
        6,
        6,
        6,
        6,
        6,
        5,
        1
      ]
    ],
    "turnTable": [
      "-",
      "-",
      "T",
      "T",
      "D",
      "D",
      "D",
      "2D",
      "2D",
      "3D",
      "3D",
      "4D",
      "4D",
      "5D",
      "5D",
      "6D",
      "6D",
      "7D",
      "7D",
      "8D"
    ],
    "thiefBase": null,
    "classTraits": [
      {
        "tag": "identity",
        "text": "Cleric core class identity and advancement profile.",
        "sourceBook": "books/FullTextSearch.txt",
        "sourcePage": "",
        "sourceSnippet": "Mage Schools of Magic Specialist Wizards Illusionist Priest Cleric Priests of Specific Mythoi Requirements Weapons Allowed Spells Allowed (Spheres of Influence)"
      },
      {
        "tag": "armour",
        "text": "Allowed armour: all.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Allowed armour record for Cleric."
      },
      {
        "tag": "starting-gold",
        "text": "Starting gold: 3d6x10.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Starting gold record for Cleric."
      },
      {
        "tag": "weapon-groups",
        "text": "Weapon groups: bludgeoning.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Weapon group record for Cleric."
      },
      {
        "tag": "thac0",
        "text": "THAC0 advancement table present with 30 entries.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "THAC0 table for Cleric."
      },
      {
        "tag": "spell-progression",
        "text": "Spell-slot progression table present with 20 rows.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Spell-slot table for Cleric."
      },
      {
        "tag": "turn-undead",
        "text": "Turn undead progression is available for this class.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Turn table for Cleric."
      }
    ],
    "kits": [
      {
        "name": "Kit 0",
        "parentClass": "Cleric",
        "benefits": "No effect.",
        "restrictions": "None.",
        "specialAbilities": "None.",
        "note": "Default fallback kit; no mechanical effects.",
        "kitTraits": [
          {
            "tag": "default",
            "text": "Default no-effect kit kept on all classes.",
            "sourceBook": "data/classes.json",
            "sourcePage": "",
            "sourceSnippet": "Neutral default kit."
          }
        ]
      },
      {
        "name": "Healer",
        "parentClass": "Cleric",
        "benefits": "All healing magic is enhanced: +1 caster level for curative spells (Cure Light/Serious/Critical), +2 HP healed per die. Lay on Hands healing increases to 2 HP per level per day. Can identify diseases and poisons by touch. Regeneration assistance available.",
        "restrictions": "Must be good-aligned. Pacifist tendencies discourage offensive combat; takes -2 penalty when attacking living creatures. Cannot use weapons that deal unnecessary suffering. Sworn oath to heal all who request aid.",
        "specialAbilities": "Enhanced healing, disease identification, poison treatment, lay on hands mastery",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "All healing magic is enhanced: +1 caster level for curative spells (Cure Light/Serious/Critical), +2 HP healed per die. Lay on Hands healing increases to 2 HP per level per day. Can identify diseases and poisons by touch. Regeneration assistance available.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "tends to the needs of a community. He is both protector and healer. He is not purely defensive, however. When evil threatens, the cleric is well-suited to seek"
          },
          {
            "tag": "restriction",
            "text": "Must be good-aligned. Pacifist tendencies discourage offensive combat; takes -2 penalty when attacking living creatures. Cannot use weapons that deal unnecessary suffering. Sworn oath to heal all who request aid.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "tends to the needs of a community. He is both protector and healer. He is not purely defensive, however. When evil threatens, the cleric is well-suited to seek"
          },
          {
            "tag": "ability",
            "text": "Enhanced healing, disease identification, poison treatment, lay on hands mastery",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "tends to the needs of a community. He is both protector and healer. He is not purely defensive, however. When evil threatens, the cleric is well-suited to seek"
          }
        ]
      },
      {
        "name": "Warrior Priest",
        "parentClass": "Cleric",
        "benefits": "Can use edged weapons (swords, axes, scimitars). THAC0 improves by 1 (as Fighter gains). Combat blessing grants +1 attack and damage in first round of blessed melee. Battle magic combines spellcasting with melee in same round.",
        "restrictions": "Must serve war/battle deity requiring aggressive expansion of faith. Maintains militant attitude and cannot show cowardice. Must tithe portion of battle winnings to church.",
        "specialAbilities": "Edged weapon mastery, combat blessing, battle magic, turn undead in combat",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Can use edged weapons (swords, axes, scimitars). THAC0 improves by 1 (as Fighter gains). Combat blessing grants +1 attack and damage in first round of blessed melee. Battle magic combines spellcasting with melee in same round.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "h class. Standard Class Limit Table Character Class Subrace Warrior Priest Thief Hill 15 10 12 Mountain 16 10 12 Deep 14 12 10 Duergar 12 12 14 Sundered 14 10 1"
          },
          {
            "tag": "restriction",
            "text": "Must serve war/battle deity requiring aggressive expansion of faith. Maintains militant attitude and cannot show cowardice. Must tithe portion of battle winnings to church.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "h class. Standard Class Limit Table Character Class Subrace Warrior Priest Thief Hill 15 10 12 Mountain 16 10 12 Deep 14 12 10 Duergar 12 12 14 Sundered 14 10 1"
          },
          {
            "tag": "ability",
            "text": "Edged weapon mastery, combat blessing, battle magic, turn undead in combat",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "h class. Standard Class Limit Table Character Class Subrace Warrior Priest Thief Hill 15 10 12 Mountain 16 10 12 Deep 14 12 10 Duergar 12 12 14 Sundered 14 10 1"
          }
        ]
      },
      {
        "name": "Scholar",
        "parentClass": "Cleric",
        "benefits": "Receives 3 bonus languages and lore knowledge in religious history, theology, and philosophy. Can read/decipher ancient religious texts and dead languages (+2 bonus). Access to restricted church libraries. Uses intelligence modifier for deity spellcasting (instead of wisdom).",
        "restrictions": "Less combat-focused; takes -2 penalty to armor class and AC calculations. Cannot lead combat effectively. Often cloistered in libraries and monasteries. Must contribute knowledge to church records.",
        "specialAbilities": "Language mastery, ancient text reading, theological knowledge, research expertise",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Receives 3 bonus languages and lore knowledge in religious history, theology, and philosophy. Can read/decipher ancient religious texts and dead languages (+2 bonus). Access to restricted church libraries. Uses intelligence modifier for deity spellcasting (instead of wisdom).",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "his faith, but he lacks the time for the contemplative and scholarly training required of a priest. So it is only a fortunate few who have the ability and oppo"
          },
          {
            "tag": "restriction",
            "text": "Less combat-focused; takes -2 penalty to armor class and AC calculations. Cannot lead combat effectively. Often cloistered in libraries and monasteries. Must contribute knowledge to church records.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "his faith, but he lacks the time for the contemplative and scholarly training required of a priest. So it is only a fortunate few who have the ability and oppo"
          },
          {
            "tag": "ability",
            "text": "Language mastery, ancient text reading, theological knowledge, research expertise",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "his faith, but he lacks the time for the contemplative and scholarly training required of a priest. So it is only a fortunate few who have the ability and oppo"
          }
        ]
      }
    ]
  },
  {
    "name": "Druid",
    "startingGold": "3d6x10",
    "allowedArmour": "leather_only",
    "weaponGroups": [
      "club",
      "dagger",
      "sickle",
      "scimitar",
      "spear",
      "staff",
      "dart",
      "sling"
    ],
    "thac0": [
      20,
      18,
      18,
      18,
      18,
      16,
      16,
      16,
      16,
      14,
      14,
      14,
      14,
      12,
      12,
      12,
      12,
      10,
      10,
      10,
      10,
      8,
      8,
      8,
      8,
      6,
      6,
      6,
      6,
      4
    ],
    "saves": {
      "paralyzePoisonDeath": [
        10,
        10,
        10,
        9,
        9,
        9,
        8,
        8,
        8,
        7,
        7,
        7,
        6,
        6,
        6,
        5,
        5,
        5,
        4,
        4
      ],
      "rodStaffWand": [
        14,
        14,
        14,
        13,
        13,
        13,
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10,
        10,
        9,
        9,
        9,
        8,
        8
      ],
      "petrificationPolymorph": [
        13,
        13,
        13,
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10,
        10,
        9,
        9,
        9,
        8,
        8,
        8,
        7,
        7
      ],
      "breathWeapon": [
        16,
        16,
        16,
        15,
        15,
        15,
        14,
        14,
        14,
        13,
        13,
        13,
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10
      ],
      "spell": [
        15,
        15,
        15,
        14,
        14,
        14,
        13,
        13,
        13,
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10,
        10,
        9,
        9
      ]
    },
    "weaponProficiencies": [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    "nonweaponProficiencies": [
      4,
      4,
      4,
      5,
      5,
      5,
      6,
      6,
      6,
      7,
      7,
      7,
      8,
      8,
      8,
      9,
      9,
      9,
      10,
      10
    ],
    "spellSlots": [
      [
        1
      ],
      [
        1
      ],
      [
        1,
        1
      ],
      [
        2,
        1
      ],
      [
        2,
        2
      ],
      [
        2,
        2,
        1
      ],
      [
        2,
        2,
        2
      ],
      [
        3,
        3,
        2,
        1
      ],
      [
        3,
        3,
        3,
        2
      ],
      [
        3,
        3,
        3,
        3
      ],
      [
        3,
        3,
        3,
        3,
        1
      ],
      [
        4,
        4,
        3,
        3,
        2
      ],
      [
        4,
        4,
        4,
        3,
        3
      ],
      [
        4,
        4,
        4,
        4,
        3
      ],
      [
        5,
        5,
        5,
        4,
        4
      ],
      [
        5,
        5,
        5,
        5,
        4,
        1
      ],
      [
        5,
        5,
        5,
        5,
        5,
        2
      ],
      [
        6,
        6,
        6,
        5,
        5,
        3
      ],
      [
        6,
        6,
        6,
        6,
        6,
        4
      ],
      [
        6,
        6,
        6,
        6,
        6,
        5,
        1
      ]
    ],
    "turnTable": null,
    "thiefBase": null,
    "classTraits": [
      {
        "tag": "identity",
        "text": "Druid core class identity and advancement profile.",
        "sourceBook": "books/FullTextSearch.txt",
        "sourcePage": "",
        "sourceSnippet": "luence) Granted Powers Ethos Priest Titles Balancing It All Druid Druid Organization Rogue Thief Bard Multi-Class and Dual-Class Characters Multi-Class Combinat"
      },
      {
        "tag": "armour",
        "text": "Allowed armour: leather_only.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Allowed armour record for Druid."
      },
      {
        "tag": "starting-gold",
        "text": "Starting gold: 3d6x10.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Starting gold record for Druid."
      },
      {
        "tag": "weapon-groups",
        "text": "Weapon groups: club, dagger, sickle, scimitar, spear, staff, dart, sling.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Weapon group record for Druid."
      },
      {
        "tag": "thac0",
        "text": "THAC0 advancement table present with 30 entries.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "THAC0 table for Druid."
      },
      {
        "tag": "spell-progression",
        "text": "Spell-slot progression table present with 20 rows.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Spell-slot table for Druid."
      }
    ],
    "kits": [
      {
        "name": "Kit 0",
        "parentClass": "Druid",
        "benefits": "No effect.",
        "restrictions": "None.",
        "specialAbilities": "None.",
        "note": "Default fallback kit; no mechanical effects.",
        "kitTraits": [
          {
            "tag": "default",
            "text": "Default no-effect kit kept on all classes.",
            "sourceBook": "data/classes.json",
            "sourcePage": "",
            "sourceSnippet": "Neutral default kit."
          }
        ]
      },
      {
        "name": "Shapeshifter",
        "parentClass": "Druid",
        "benefits": "Can assume animal forms more frequently (additional times per day equal to druid level divided by 2). Shape changes between humanoid and animal forms without time penalty. Can shapeshift mid-combat without triggering attacks of opportunity.",
        "restrictions": "Must maintain balance of nature through environmental stewardship. Cannot assist civilized expansion or destroy natural habitats. Animal forms must be druids' circle restricted selection.",
        "specialAbilities": "Enhanced shapeshift frequency, combat transformation, animal form switching",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Can assume animal forms more frequently (additional times per day equal to druid level divided by 2). Shape changes between humanoid and animal forms without time penalty. Can shapeshift mid-combat without triggering attacks of opportunity.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "riginal form. Noncorporeal forms cannot be assumed. Natural shapeshifters (lycanthropes, dopplegangers, higher level druids, etc.) are affected for but one roun"
          },
          {
            "tag": "restriction",
            "text": "Must maintain balance of nature through environmental stewardship. Cannot assist civilized expansion or destroy natural habitats. Animal forms must be druids' circle restricted selection.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "riginal form. Noncorporeal forms cannot be assumed. Natural shapeshifters (lycanthropes, dopplegangers, higher level druids, etc.) are affected for but one roun"
          },
          {
            "tag": "ability",
            "text": "Enhanced shapeshift frequency, combat transformation, animal form switching",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "riginal form. Noncorporeal forms cannot be assumed. Natural shapeshifters (lycanthropes, dopplegangers, higher level druids, etc.) are affected for but one roun"
          }
        ]
      },
      {
        "name": "Totemic Druid",
        "parentClass": "Druid",
        "benefits": "Bonded to specific animal totem (wolf, bear, eagle, raven, etc.) providing spiritual connection and partial abilities even outside shapeshift form. Gains totem animal's instincts, senses, and some physical features. Can command totem animals in region.",
        "restrictions": "Must maintain sacred relationship with totem spirit through regular rituals and respect. Cannot hunt totem species or allow them to be hunted. Totem form restricted; cannot shapeshift into other animals effectively.",
        "specialAbilities": "Totem spirit communication, partial transformation, animal command, spiritual guidance",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Bonded to specific animal totem (wolf, bear, eagle, raven, etc.) providing spiritual connection and partial abilities even outside shapeshift form. Gains totem animal's instincts, senses, and some physical features. Can command totem animals in region.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "uid Natural Philosopher Outlaw Pacifist Savage Shapeshifter Totemic Druid Village Druid Wanderer Abandoning Kits Modifying and Creating Kits Chapter 3: The Drui"
          },
          {
            "tag": "restriction",
            "text": "Must maintain sacred relationship with totem spirit through regular rituals and respect. Cannot hunt totem species or allow them to be hunted. Totem form restricted; cannot shapeshift into other animals effectively.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "uid Natural Philosopher Outlaw Pacifist Savage Shapeshifter Totemic Druid Village Druid Wanderer Abandoning Kits Modifying and Creating Kits Chapter 3: The Drui"
          },
          {
            "tag": "ability",
            "text": "Totem spirit communication, partial transformation, animal command, spiritual guidance",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "uid Natural Philosopher Outlaw Pacifist Savage Shapeshifter Totemic Druid Village Druid Wanderer Abandoning Kits Modifying and Creating Kits Chapter 3: The Drui"
          }
        ]
      }
    ]
  },
  {
    "name": "Thief",
    "startingGold": "2d6x10",
    "allowedArmour": "leather_only",
    "weaponGroups": [
      "small_weapons"
    ],
    "thac0": [
      20,
      19,
      18,
      17,
      16,
      15,
      14,
      13,
      12,
      11,
      10,
      9,
      8,
      7,
      6,
      5,
      4,
      3,
      2,
      1,
      0,
      -1,
      -2,
      -3,
      -4,
      -5,
      -6,
      -7,
      -8,
      -9
    ],
    "saves": {
      "paralyzePoisonDeath": [
        10,
        10,
        10,
        9,
        9,
        9,
        8,
        8,
        8,
        7,
        7,
        7,
        6,
        6,
        6,
        5,
        5,
        5,
        4,
        4
      ],
      "rodStaffWand": [
        13,
        13,
        13,
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10,
        10,
        9,
        9,
        9,
        8,
        8,
        8,
        7,
        7
      ],
      "petrificationPolymorph": [
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10,
        10,
        9,
        9,
        9,
        8,
        8,
        8,
        7,
        7,
        7,
        6,
        6
      ],
      "breathWeapon": [
        15,
        15,
        15,
        14,
        14,
        14,
        13,
        13,
        13,
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10,
        10,
        9,
        9
      ],
      "spell": [
        14,
        14,
        14,
        13,
        13,
        13,
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10,
        10,
        9,
        9,
        9,
        8,
        8
      ]
    },
    "weaponProficiencies": [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    "nonweaponProficiencies": [
      4,
      4,
      4,
      5,
      5,
      5,
      6,
      6,
      6,
      7,
      7,
      7,
      8,
      8,
      8,
      9,
      9,
      9,
      10,
      10
    ],
    "spellSlots": [],
    "turnTable": null,
    "thiefBase": {
      "pickPockets": [
        10,
        15,
        20,
        25,
        30,
        35,
        40,
        45,
        50,
        55,
        60,
        65,
        70,
        75,
        80,
        85,
        90,
        95,
        98,
        98
      ],
      "openLocks": [
        5,
        10,
        15,
        20,
        25,
        30,
        35,
        40,
        45,
        50,
        55,
        60,
        65,
        70,
        75,
        80,
        85,
        90,
        95,
        98
      ],
      "findTraps": [
        5,
        10,
        15,
        20,
        25,
        30,
        35,
        40,
        45,
        50,
        55,
        60,
        65,
        70,
        75,
        80,
        85,
        90,
        95,
        98
      ],
      "moveSilently": [
        10,
        15,
        20,
        25,
        30,
        35,
        40,
        45,
        50,
        55,
        60,
        65,
        70,
        75,
        80,
        85,
        90,
        95,
        98
      ],
      "hideShadows": [
        5,
        10,
        15,
        20,
        25,
        30,
        35,
        40,
        45,
        50,
        55,
        60,
        65,
        70,
        75,
        80,
        85,
        90,
        95
      ],
      "detectNoise": [
        15,
        20,
        25,
        30,
        35,
        40,
        45,
        50,
        55,
        60,
        65,
        70,
        75,
        80,
        85,
        90,
        95,
        98,
        98
      ],
      "climbWalls": [
        60,
        65,
        70,
        75,
        80,
        85,
        90,
        95,
        98,
        98,
        98,
        98,
        98,
        98,
        98,
        98,
        98,
        98,
        98,
        98
      ],
      "readLanguages": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        10,
        20,
        30,
        40,
        50,
        60,
        70,
        80,
        90,
        95,
        98
      ]
    },
    "classTraits": [
      {
        "tag": "identity",
        "text": "Thief core class identity and advancement profile.",
        "sourceBook": "books/FullTextSearch.txt",
        "sourcePage": "",
        "sourceSnippet": "iest Titles Balancing It All Druid Druid Organization Rogue Thief Bard Multi-Class and Dual-Class Characters Multi-Class Combinations Multi-Class Benefits and R"
      },
      {
        "tag": "armour",
        "text": "Allowed armour: leather_only.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Allowed armour record for Thief."
      },
      {
        "tag": "starting-gold",
        "text": "Starting gold: 2d6x10.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Starting gold record for Thief."
      },
      {
        "tag": "weapon-groups",
        "text": "Weapon groups: small_weapons.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Weapon group record for Thief."
      },
      {
        "tag": "thac0",
        "text": "THAC0 advancement table present with 30 entries.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "THAC0 table for Thief."
      },
      {
        "tag": "thief-skills",
        "text": "Thief base skill table is available for this class.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Thief base table for Thief."
      }
    ],
    "kits": [
      {
        "name": "Kit 0",
        "parentClass": "Thief",
        "benefits": "No effect.",
        "restrictions": "None.",
        "specialAbilities": "None.",
        "note": "Default fallback kit; no mechanical effects.",
        "kitTraits": [
          {
            "tag": "default",
            "text": "Default no-effect kit kept on all classes.",
            "sourceBook": "data/classes.json",
            "sourcePage": "",
            "sourceSnippet": "Neutral default kit."
          }
        ]
      },
      {
        "name": "Swashbuckler",
        "parentClass": "Thief",
        "benefits": "Acrobatic finesse provides +1 AC when unarmored (cumulative with thief AC bonuses). Can perform flashy combat moves (flips, disarms, trips) using Dexterity bonus. Charisma checks gain +1 bonus when performing dangerous stunts. Can swing/vault across combat areas.",
        "restrictions": "Cannot wear armor heavier than leather (no shields). Must maintain theatrical and confident persona. Often becomes showman rather than serious combatant. Needs support of admirers or patronage.",
        "specialAbilities": "Combat acrobatics, disarm mastery, vaulting maneuvers, crowd appeal",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Acrobatic finesse provides +1 AC when unarmored (cumulative with thief AC bonuses). Can perform flashy combat moves (flips, disarms, trips) using Dexterity bonus. Charisma checks gain +1 bonus when performing dangerous stunts. Can swing/vault across combat areas.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "l character kits that work very well for elves (such as the Swashbuckler and the Cavalier), suiting elf temperaments and preferences. Other kits are less elven,"
          },
          {
            "tag": "restriction",
            "text": "Cannot wear armor heavier than leather (no shields). Must maintain theatrical and confident persona. Often becomes showman rather than serious combatant. Needs support of admirers or patronage.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "l character kits that work very well for elves (such as the Swashbuckler and the Cavalier), suiting elf temperaments and preferences. Other kits are less elven,"
          },
          {
            "tag": "ability",
            "text": "Combat acrobatics, disarm mastery, vaulting maneuvers, crowd appeal",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "l character kits that work very well for elves (such as the Swashbuckler and the Cavalier), suiting elf temperaments and preferences. Other kits are less elven,"
          }
        ]
      },
      {
        "name": "Investigator",
        "parentClass": "Thief",
        "benefits": "Expert at gathering information and solving mysteries with +2 bonus to investigation checks. Can read body language and detect lies (as paladin ability). Access to underworld information network. Can assume disguises and false identities (+2 disguise checks).",
        "restrictions": "Often works with law enforcement or guilds limiting independence. Must report findings to employer/authority. Cannot use skills against patron or employer without consequence.",
        "specialAbilities": "Investigation mastery, lie detection, disguise expertise, information gathering",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Expert at gathering information and solving mysteries with +2 bonus to investigation checks. Can read body language and detect lies (as paladin ability). Access to underworld information network. Can assume disguises and false identities (+2 disguise checks).",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "f defensive or reconnaissance spells might be a good spy or investigator. Although we haven't yet devised many spells for our transfigurists, it looks like neit"
          },
          {
            "tag": "restriction",
            "text": "Often works with law enforcement or guilds limiting independence. Must report findings to employer/authority. Cannot use skills against patron or employer without consequence.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "f defensive or reconnaissance spells might be a good spy or investigator. Although we haven't yet devised many spells for our transfigurists, it looks like neit"
          },
          {
            "tag": "ability",
            "text": "Investigation mastery, lie detection, disguise expertise, information gathering",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "f defensive or reconnaissance spells might be a good spy or investigator. Although we haven't yet devised many spells for our transfigurists, it looks like neit"
          }
        ]
      },
      {
        "name": "Acrobat",
        "parentClass": "Thief",
        "benefits": "Exceptional climbing, balancing, and tumbling abilities with +3 bonus. Can walk tightropes, narrow ledges, and unstable terrain at normal movement speed. Falling distance before damage reduced by half (minimum 5 feet). Can bounce off surfaces to reach otherwise inaccessible areas.",
        "restrictions": "Must remain lightly equipped and unencumbered (cannot carry more than leather armor weight in gear). Cannot wear armor or carry heavy weapons. Height phobias contraindicate high-altitude work.",
        "specialAbilities": "Tightrope walking, tumbling expertise, wall-running, fall damage reduction",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Exceptional climbing, balancing, and tumbling abilities with +3 bonus. Can walk tightropes, narrow ledges, and unstable terrain at normal movement speed. Falling distance before damage reduced by half (minimum 5 feet). Can bounce off surfaces to reach otherwise inaccessible areas.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "rate. Tumbling: The character is practiced in all manner of acrobatics--dives, rolls, somersaults, handstands, flips, etc. Tumbling can only be performed while"
          },
          {
            "tag": "restriction",
            "text": "Must remain lightly equipped and unencumbered (cannot carry more than leather armor weight in gear). Cannot wear armor or carry heavy weapons. Height phobias contraindicate high-altitude work.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "rate. Tumbling: The character is practiced in all manner of acrobatics--dives, rolls, somersaults, handstands, flips, etc. Tumbling can only be performed while"
          },
          {
            "tag": "ability",
            "text": "Tightrope walking, tumbling expertise, wall-running, fall damage reduction",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "rate. Tumbling: The character is practiced in all manner of acrobatics--dives, rolls, somersaults, handstands, flips, etc. Tumbling can only be performed while"
          }
        ]
      },
      {
        "name": "Beggar",
        "parentClass": "Thief",
        "benefits": "Expert at blending into crowds and gathering street information. Can assume convincing beggar disguise becoming nearly invisible to authorities. Receives +2 bonus gathering information from lower classes. Access to homeless network in cities for intelligence gathering.",
        "restrictions": "Must maintain impoverished appearance in public (cannot display wealth ostentatiously). Restricted from noble areas and upper-class establishments without excellent disguise. Social restrictions limit legitimate work opportunities.",
        "specialAbilities": "Crowd blending, street information network, beggar disguise mastery, social camouflage",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Expert at blending into crowds and gathering street information. Can assume convincing beggar disguise becoming nearly invisible to authorities. Receives +2 bonus gathering information from lower classes. Access to homeless network in cities for intelligence gathering.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "ant, sailor, prince, blacksmith, hermit, navigator, tinker, beggar, gypsy, or clerk classes. These are the things people do, not all- encompassing descriptions."
          },
          {
            "tag": "restriction",
            "text": "Must maintain impoverished appearance in public (cannot display wealth ostentatiously). Restricted from noble areas and upper-class establishments without excellent disguise. Social restrictions limit legitimate work opportunities.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "ant, sailor, prince, blacksmith, hermit, navigator, tinker, beggar, gypsy, or clerk classes. These are the things people do, not all- encompassing descriptions."
          },
          {
            "tag": "ability",
            "text": "Crowd blending, street information network, beggar disguise mastery, social camouflage",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "ant, sailor, prince, blacksmith, hermit, navigator, tinker, beggar, gypsy, or clerk classes. These are the things people do, not all- encompassing descriptions."
          }
        ]
      }
    ]
  },
  {
    "name": "Bard",
    "startingGold": "3d6x10",
    "allowedArmour": "leather_and_shield",
    "weaponGroups": [
      "small_to_medium"
    ],
    "thac0": [
      20,
      19,
      18,
      17,
      16,
      15,
      14,
      13,
      12,
      11,
      10,
      9,
      8,
      7,
      6,
      5,
      4,
      3,
      2,
      1,
      0,
      -1,
      -2,
      -3,
      -4,
      -5,
      -6,
      -7,
      -8,
      -9
    ],
    "saves": {
      "paralyzePoisonDeath": [
        13,
        13,
        13,
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10,
        10,
        9,
        9,
        9,
        8,
        8,
        8,
        7,
        7
      ],
      "rodStaffWand": [
        14,
        14,
        14,
        13,
        13,
        13,
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10,
        10,
        9,
        9,
        9,
        8,
        8
      ],
      "petrificationPolymorph": [
        13,
        13,
        13,
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10,
        10,
        9,
        9,
        9,
        8,
        8,
        8,
        7,
        7
      ],
      "breathWeapon": [
        16,
        16,
        16,
        15,
        15,
        15,
        14,
        14,
        14,
        13,
        13,
        13,
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10
      ],
      "spell": [
        15,
        15,
        15,
        14,
        14,
        14,
        13,
        13,
        13,
        12,
        12,
        12,
        11,
        11,
        11,
        10,
        10,
        10,
        9,
        9
      ]
    },
    "weaponProficiencies": [
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1
    ],
    "nonweaponProficiencies": [
      4,
      4,
      4,
      5,
      5,
      5,
      6,
      6,
      6,
      7,
      7,
      7,
      8,
      8,
      8,
      9,
      9,
      9,
      10,
      10
    ],
    "spellSlots": [
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        0
      ],
      [
        1
      ],
      [
        1
      ],
      [
        1,
        1
      ],
      [
        1,
        1
      ],
      [
        1,
        1
      ],
      [
        1,
        1,
        1
      ],
      [
        1,
        1,
        1
      ],
      [
        1,
        1,
        1
      ],
      [
        1,
        1,
        1,
        1
      ],
      [
        1,
        1,
        1,
        1
      ],
      [
        1,
        1,
        1,
        1
      ],
      [
        1,
        1,
        1,
        1,
        1
      ],
      [
        1,
        1,
        1,
        1,
        1
      ],
      [
        1,
        1,
        1,
        1,
        1,
        1
      ]
    ],
    "turnTable": null,
    "thiefBase": {
      "pickPockets": [
        10,
        15,
        20,
        25,
        30,
        35,
        40,
        45,
        50,
        55,
        60,
        65,
        70,
        75,
        80,
        85,
        90,
        95,
        98,
        98
      ],
      "openLocks": [
        5,
        10,
        15,
        20,
        25,
        30,
        35,
        40,
        45,
        50,
        55,
        60,
        65,
        70,
        75,
        80,
        85,
        90,
        95,
        98
      ],
      "findTraps": [
        5,
        10,
        15,
        20,
        25,
        30,
        35,
        40,
        45,
        50,
        55,
        60,
        65,
        70,
        75,
        80,
        85,
        90,
        95,
        98
      ],
      "moveSilently": [
        10,
        15,
        20,
        25,
        30,
        35,
        40,
        45,
        50,
        55,
        60,
        65,
        70,
        75,
        80,
        85,
        90,
        95
      ],
      "hideShadows": [
        5,
        10,
        15,
        20,
        25,
        30,
        35,
        40,
        45,
        50,
        55,
        60,
        65,
        70,
        75,
        80,
        85,
        90,
        95
      ],
      "detectNoise": [
        15,
        20,
        25,
        30,
        35,
        40,
        45,
        50,
        55,
        60,
        65,
        70,
        75,
        80,
        85,
        90,
        95,
        98,
        98
      ],
      "climbWalls": [
        60,
        65,
        70,
        75,
        80,
        85,
        90,
        95,
        98,
        98,
        98,
        98,
        98,
        98,
        98,
        98,
        98,
        98,
        98,
        98
      ],
      "readLanguages": [
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        10,
        20,
        30,
        40,
        50,
        60,
        70,
        80,
        90,
        95,
        98
      ]
    },
    "classTraits": [
      {
        "tag": "identity",
        "text": "Bard core class identity and advancement profile.",
        "sourceBook": "books/FullTextSearch.txt",
        "sourcePage": "",
        "sourceSnippet": "itles Balancing It All Druid Druid Organization Rogue Thief Bard Multi-Class and Dual-Class Characters Multi-Class Combinations Multi-Class Benefits and Restric"
      },
      {
        "tag": "armour",
        "text": "Allowed armour: leather_and_shield.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Allowed armour record for Bard."
      },
      {
        "tag": "starting-gold",
        "text": "Starting gold: 3d6x10.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Starting gold record for Bard."
      },
      {
        "tag": "weapon-groups",
        "text": "Weapon groups: small_to_medium.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Weapon group record for Bard."
      },
      {
        "tag": "thac0",
        "text": "THAC0 advancement table present with 30 entries.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "THAC0 table for Bard."
      },
      {
        "tag": "spell-progression",
        "text": "Spell-slot progression table present with 20 rows.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Spell-slot table for Bard."
      },
      {
        "tag": "thief-skills",
        "text": "Thief base skill table is available for this class.",
        "sourceBook": "data/classes.json",
        "sourcePage": "",
        "sourceSnippet": "Thief base table for Bard."
      }
    ],
    "kits": [
      {
        "name": "Kit 0",
        "parentClass": "Bard",
        "benefits": "No effect.",
        "restrictions": "None.",
        "specialAbilities": "None.",
        "note": "Default fallback kit; no mechanical effects.",
        "kitTraits": [
          {
            "tag": "default",
            "text": "Default no-effect kit kept on all classes.",
            "sourceBook": "data/classes.json",
            "sourcePage": "",
            "sourceSnippet": "Neutral default kit."
          }
        ]
      },
      {
        "name": "Gallant",
        "parentClass": "Bard",
        "benefits": "Charming and brave demeanor grants +1 bonus to charisma-based checks and diplomacy. Inspires courage in nearby allies (+1 morale bonus to attack/saves) when bard performs. Can negotiate with enemies gaining cease-fire negotiations. Performance grants temporary morale HP to allies.",
        "restrictions": "Must be bold and flamboyant in appearance and personality. Cannot hide or be inconspicuous socially. Must maintain reputation for bravery or lose inspiration ability. Chaotic or neutral alignment preferred.",
        "specialAbilities": "Inspire courage, diplomatic negotiation, morale enhancement, heroic persona",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Charming and brave demeanor grants +1 bonus to charisma-based checks and diplomacy. Inspires courage in nearby allies (+1 morale bonus to attack/saves) when bard performs. Can negotiate with enemies gaining cease-fire negotiations. Performance grants temporary morale HP to allies.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "it from that of a human or elf woman in pain. Many a knight gallant has mistaken the two sounds, and then paid for the mistake with his life. Banshees are excep"
          },
          {
            "tag": "restriction",
            "text": "Must be bold and flamboyant in appearance and personality. Cannot hide or be inconspicuous socially. Must maintain reputation for bravery or lose inspiration ability. Chaotic or neutral alignment preferred.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "it from that of a human or elf woman in pain. Many a knight gallant has mistaken the two sounds, and then paid for the mistake with his life. Banshees are excep"
          },
          {
            "tag": "ability",
            "text": "Inspire courage, diplomatic negotiation, morale enhancement, heroic persona",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "it from that of a human or elf woman in pain. Many a knight gallant has mistaken the two sounds, and then paid for the mistake with his life. Banshees are excep"
          }
        ]
      },
      {
        "name": "Blade",
        "parentClass": "Bard",
        "benefits": "More combat-focused than traditional bard: receives +1 THAC0 (as skilled fighter), improved weapon proficiency options, can specialize in single weapon (+1 damage). Combat inspiration grants +1 attack and damage in first melee round after bardic performance.",
        "restrictions": "Less emphasis on spellcasting and magic. Takes penalty to learn spells above 4th level. Must maintain warrior reputation. Often relies on blade rather than wit.",
        "specialAbilities": "Weapon specialization, combat inspiration, improved THAC0, dueling expertise",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "More combat-focused than traditional bard: receives +1 THAC0 (as skilled fighter), improved weapon proficiency options, can specialize in single weapon (+1 damage). Combat inspiration grants +1 attack and damage in first melee round after bardic performance.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "ll traps and alarms. These include poisoned needles, spring blades, deadly gases, and warning bells. This skill is not effective for finding deadfall ceilings,"
          },
          {
            "tag": "restriction",
            "text": "Less emphasis on spellcasting and magic. Takes penalty to learn spells above 4th level. Must maintain warrior reputation. Often relies on blade rather than wit.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "ll traps and alarms. These include poisoned needles, spring blades, deadly gases, and warning bells. This skill is not effective for finding deadfall ceilings,"
          },
          {
            "tag": "ability",
            "text": "Weapon specialization, combat inspiration, improved THAC0, dueling expertise",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "ll traps and alarms. These include poisoned needles, spring blades, deadly gases, and warning bells. This skill is not effective for finding deadfall ceilings,"
          }
        ]
      },
      {
        "name": "Skald",
        "parentClass": "Bard",
        "benefits": "Warrior-poet and historian recording history through song and sagas. Receives +2 bonus to historical knowledge and lore checks. Battle songs inspire warriors (+2 morale bonus instead of +1). Can recall specific historical events with perfect accuracy. Allies gain advantage when bard sings applicable battle song.",
        "restrictions": "Must preserve oral traditions and historical accuracy (cannot lie about past events). Must spend significant time teaching and preserving knowledge. Often becomes bound to noble court as official historian.",
        "specialAbilities": "Historical mastery, powerful battle songs, lore expertise, morale inspiration",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Warrior-poet and historian recording history through song and sagas. Receives +2 bonus to historical knowledge and lore checks. Battle songs inspire warriors (+2 morale bonus instead of +1). Can recall specific historical events with perfect accuracy. Allies gain advantage when bard sings applicable battle song.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "ure has its storyteller or poet, whether he is called bard, skald, fili, jongleur, or something else. To become a bard, a character must have a Dexterity of 12"
          },
          {
            "tag": "restriction",
            "text": "Must preserve oral traditions and historical accuracy (cannot lie about past events). Must spend significant time teaching and preserving knowledge. Often becomes bound to noble court as official historian.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "ure has its storyteller or poet, whether he is called bard, skald, fili, jongleur, or something else. To become a bard, a character must have a Dexterity of 12"
          },
          {
            "tag": "ability",
            "text": "Historical mastery, powerful battle songs, lore expertise, morale inspiration",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "ure has its storyteller or poet, whether he is called bard, skald, fili, jongleur, or something else. To become a bard, a character must have a Dexterity of 12"
          }
        ]
      },
      {
        "name": "Herald",
        "parentClass": "Bard",
        "benefits": "Messenger and diplomat recognized by nobility and organizations. Receives diplomatic immunity when traveling on official business (+2 reaction bonus from nobility). Can use bard abilities to grant morale to entire armies (100+ soldiers). Official authority to make minor legal proclamations.",
        "restrictions": "Must serve a lord, organization, or nobility. Cannot operate independently against employer interests. Must maintain professional demeanor and dress appropriately. Limited to civilized lands where authority is recognized.",
        "specialAbilities": "Diplomatic immunity, official authority, mass morale inspiration, noble recognition",
        "note": "",
        "kitTraits": [
          {
            "tag": "benefit",
            "text": "Messenger and diplomat recognized by nobility and organizations. Receives diplomatic immunity when traveling on official business (+2 reaction bonus from nobility). Can use bard abilities to grant morale to entire armies (100+ soldiers). Official authority to make minor legal proclamations.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "y for the winter? Turn flax into linen? Thatch a roof? Read heraldry? You might, but there is no way you can consider these common skills any more. But in a med"
          },
          {
            "tag": "restriction",
            "text": "Must serve a lord, organization, or nobility. Cannot operate independently against employer interests. Must maintain professional demeanor and dress appropriately. Limited to civilized lands where authority is recognized.",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "y for the winter? Turn flax into linen? Thatch a roof? Read heraldry? You might, but there is no way you can consider these common skills any more. But in a med"
          },
          {
            "tag": "ability",
            "text": "Diplomatic immunity, official authority, mass morale inspiration, noble recognition",
            "sourceBook": "books/FullTextSearch.txt",
            "sourcePage": "",
            "sourceSnippet": "y for the winter? Turn flax into linen? Thatch a roof? Read heraldry? You might, but there is no way you can consider these common skills any more. But in a med"
          }
        ]
      }
    ]
  }
];
