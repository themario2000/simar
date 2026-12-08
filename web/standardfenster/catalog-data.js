'use strict';

// Model facts and page references: the supplied 35-page SIMAR catalog.
// Precomputed gross retail orientations are supplied separately.
// No supplier document or purchasing conditions are included in this asset.
(() => {
  const data = {
  "source": "../assets/SIMAR-Katalog-DE.pdf",
  "categories": {
    "windows": {
      "name": "Fenster & Fenstertüren",
      "shortName": "Fenster",
      "sizeLabel": "Rahmenaußenmaß (Beispiel)",
      "sizeNote": "Beispielmaße Breite × Höhe ohne Zusatzprofile. Hohe Elemente dienen als Fenstertür-Beispiele. Keine bestätigten Liefergrößen."
    },
    "sliding": {
      "name": "Schiebesysteme",
      "shortName": "Schiebesysteme",
      "sizeLabel": "Gesamtes Rahmenaußenmaß (Beispiel)",
      "sizeNote": "Breite × Höhe des gesamten Elements als Planungsbeispiel. Aufteilung, Flügelmaße und technische Machbarkeit bestätigen wir im Angebot."
    },
    "doors": {
      "name": "Eingangstüren",
      "shortName": "Eingangstüren",
      "sizeLabel": "Rahmenaußenmaß der Tür (Beispiel)",
      "sizeNote": "Breite × Höhe als frei gewähltes Türbeispiel, keine Standard- oder Liefergrößen. Füllung, Beschlag und Anschlag werden im Angebot abgestimmt."
    },
    "shutters": {
      "name": "Fensterläden",
      "shortName": "Fensterläden",
      "sizeLabel": "Gesamtes Ladenmaß (Beispiel)",
      "sizeNote": "Breite × Höhe der gesamten Ladenanlage als Planungsbeispiel. Aufteilung, Montageart und endgültige Bestellmaße werden vor Bestellung abgestimmt."
    },
    "accessories": {
      "name": "Zubehör & Sonderformen",
      "shortName": "Zubehör",
      "sizeLabel": "Planungsmaß",
      "sizeNote": "Maße sind optional. Nennen Sie bei Zubehör das zugehörige Fenster- oder Türsystem unter Ausstattung. Bestellmaße, Kompatibilität und Lieferumfang bestätigen wir im Angebot."
    }
  },
  "colors": {
    "white": {
      "name": "Weiß",
      "rgb": [
        235,
        235,
        224
      ],
      "swatch": "#edece5"
    },
    "anthracite": {
      "name": "Anthrazit",
      "rgb": [
        69,
        77,
        78
      ],
      "swatch": "#414747"
    },
    "wood": {
      "name": "Holzoptik",
      "rgb": [
        159,
        113,
        72
      ],
      "swatch": "#9c7047"
    },
    "unspecified": {
      "name": "Farbe abstimmen",
      "rgb": [
        128,
        139,
        138
      ],
      "swatch": "#808b8a"
    }
  },
  "products": [
    {
      "id": "futur-70",
      "name": "Futur 70",
      "category": "windows",
      "page": 8,
      "description": "5-Kammer-System mit 2 Dichtungen, 70 mm Profilbautiefe und Verglasung bis 40 mm.",
      "specs": [
        [
          "70 mm",
          "Bautiefe"
        ],
        [
          "5",
          "Kammern"
        ],
        [
          "2",
          "Dichtungen"
        ]
      ],
      "photo": "futur70-wohnen.webp",
      "detail": "futur70-profil.webp",
      "detailLabel": "Profil",
      "containPhoto": false,
      "depth": 70,
      "schematic": true,
      "sizes": [
        {
          "width": 600,
          "height": 600
        },
        {
          "width": 800,
          "height": 1000
        },
        {
          "width": 900,
          "height": 1100
        },
        {
          "width": 1200,
          "height": 1400
        },
        {
          "width": 1000,
          "height": 2100
        },
        {
          "width": 1200,
          "height": 2100
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "right",
          "label": "Dreh-Kipp rechts (Planungswunsch)"
        },
        {
          "id": "left",
          "label": "Dreh-Kipp links (Planungswunsch)"
        }
      ],
      "optionLabel": "Öffnungswunsch · Innenansicht",
      "optionNote": "Planungswunsch; die Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": []
    },
    {
      "id": "klimalux",
      "name": "KlimaLux",
      "category": "windows",
      "page": 9,
      "description": "7-Kammer-System mit 3 Dichtungen, 80 mm Profilbautiefe und Glasaufnahme bis 48 mm.",
      "specs": [
        [
          "80 mm",
          "Bautiefe"
        ],
        [
          "7",
          "Kammern"
        ],
        [
          "3",
          "Dichtungen"
        ]
      ],
      "photo": "klimalux-kueche.webp",
      "detail": "klimalux-profil.webp",
      "detailLabel": "Profil",
      "containPhoto": false,
      "depth": 80,
      "schematic": true,
      "sizes": [
        {
          "width": 600,
          "height": 600
        },
        {
          "width": 800,
          "height": 1000
        },
        {
          "width": 1000,
          "height": 1200
        },
        {
          "width": 1200,
          "height": 1400
        },
        {
          "width": 1000,
          "height": 2100
        },
        {
          "width": 1200,
          "height": 2100
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "right",
          "label": "Dreh-Kipp rechts (Planungswunsch)"
        },
        {
          "id": "left",
          "label": "Dreh-Kipp links (Planungswunsch)"
        }
      ],
      "optionLabel": "Öffnungswunsch · Innenansicht",
      "optionNote": "Planungswunsch; die Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": []
    },
    {
      "id": "klimalux-gold",
      "name": "KlimaLux Gold",
      "category": "windows",
      "page": 10,
      "description": "7-Kammer-System mit 3 Dichtungen und 48 mm Dreifachverglasung (Ug 0,6 W/m²K).",
      "specs": [
        [
          "80 mm",
          "Bautiefe"
        ],
        [
          "7",
          "Kammern"
        ],
        [
          "48 mm",
          "Dreifachglas"
        ]
      ],
      "photo": "klimalux-gold-wohnen.webp",
      "detail": "klimalux-gold.webp",
      "detailLabel": "Profil",
      "containPhoto": false,
      "depth": 80,
      "schematic": true,
      "sizes": [
        {
          "width": 600,
          "height": 600
        },
        {
          "width": 800,
          "height": 1000
        },
        {
          "width": 1000,
          "height": 1200
        },
        {
          "width": 1200,
          "height": 1400
        },
        {
          "width": 1000,
          "height": 2100
        },
        {
          "width": 1200,
          "height": 2100
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "right",
          "label": "Dreh-Kipp rechts (Planungswunsch)"
        },
        {
          "id": "left",
          "label": "Dreh-Kipp links (Planungswunsch)"
        }
      ],
      "optionLabel": "Öffnungswunsch · Innenansicht",
      "optionNote": "Planungswunsch; die Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": []
    },
    {
      "id": "klimalux-alu",
      "name": "KlimaLux ALU",
      "category": "windows",
      "page": 11,
      "description": "7-Kammer-System mit 3 Dichtungen und 48 mm Dreifachverglasung (Ug 0,6 W/m²K).",
      "specs": [
        [
          "Aluminium",
          "Außenverkleidung"
        ],
        [
          "7",
          "Kammern"
        ],
        [
          "48 mm",
          "Dreifachglas"
        ]
      ],
      "photo": "klimalux-alu-fassade.webp",
      "detail": "klimalux-alu-profil.webp",
      "detailLabel": "Profil",
      "containPhoto": false,
      "depth": 80,
      "schematic": true,
      "sizes": [
        {
          "width": 600,
          "height": 600
        },
        {
          "width": 800,
          "height": 1000
        },
        {
          "width": 1000,
          "height": 1200
        },
        {
          "width": 1200,
          "height": 1400
        },
        {
          "width": 1000,
          "height": 2100
        },
        {
          "width": 1200,
          "height": 2100
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "right",
          "label": "Dreh-Kipp rechts (Planungswunsch)"
        },
        {
          "id": "left",
          "label": "Dreh-Kipp links (Planungswunsch)"
        }
      ],
      "optionLabel": "Öffnungswunsch · Innenansicht",
      "optionNote": "Planungswunsch; die Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": []
    },
    {
      "id": "nature",
      "name": "Nature",
      "category": "windows",
      "page": 12,
      "description": "7-Kammer-Rahmen und -Flügel mit jeweils 80 mm Tiefe, 3 Dichtungen und Holzfurnier innen.",
      "specs": [
        [
          "Holzfurnier",
          "Innenseite"
        ],
        [
          "80 mm",
          "Bautiefe"
        ],
        [
          "3",
          "Dichtungen"
        ]
      ],
      "photo": "nature-wohnen.webp",
      "detail": "nature-fenster.webp",
      "detailLabel": "Detail",
      "containPhoto": false,
      "depth": 80,
      "schematic": true,
      "sizes": [
        {
          "width": 600,
          "height": 600
        },
        {
          "width": 800,
          "height": 1000
        },
        {
          "width": 1000,
          "height": 1200
        },
        {
          "width": 1200,
          "height": 1400
        },
        {
          "width": 1000,
          "height": 2100
        },
        {
          "width": 1200,
          "height": 2100
        }
      ],
      "defaultSize": 2,
      "colors": [
        "wood"
      ],
      "options": [
        {
          "id": "right",
          "label": "Dreh-Kipp rechts (Planungswunsch)"
        },
        {
          "id": "left",
          "label": "Dreh-Kipp links (Planungswunsch)"
        }
      ],
      "optionLabel": "Öffnungswunsch · Innenansicht",
      "optionNote": "Planungswunsch; die Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [
        "Sichtbare Scharniere serienmäßig; verdeckte Scharniere auf Anfrage."
      ],
      "colorNote": "Holzfurnier innen ist Teil dieses Modells und im Beispielpreis enthalten. Außenfarbe und Holzfurnier-Ausführung stimmen wir im Angebot ab."
    },
    {
      "id": "klimaglass",
      "name": "KlimaGlass",
      "category": "windows",
      "page": 13,
      "description": "7-Kammer-Rahmen, 3 Dichtungen und Ganzglas-Flügeloptik ohne innenliegende Glasleisten; Dreifach-Isolierglas.",
      "specs": [
        [
          "Ganzglas",
          "Flügeloptik"
        ],
        [
          "7",
          "Rahmenkammern"
        ],
        [
          "3",
          "Dichtungen"
        ]
      ],
      "photo": "klimaglass-wohnen.webp",
      "detail": "klimaglass-profil.webp",
      "detailLabel": "Profil",
      "containPhoto": false,
      "depth": 80,
      "schematic": true,
      "sizes": [
        {
          "width": 600,
          "height": 600
        },
        {
          "width": 800,
          "height": 1000
        },
        {
          "width": 1000,
          "height": 1200
        },
        {
          "width": 1200,
          "height": 1400
        },
        {
          "width": 1000,
          "height": 2100
        },
        {
          "width": 1200,
          "height": 2100
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "right",
          "label": "Dreh-Kipp rechts (Planungswunsch)"
        },
        {
          "id": "left",
          "label": "Dreh-Kipp links (Planungswunsch)"
        }
      ],
      "optionLabel": "Öffnungswunsch · Innenansicht",
      "optionNote": "Planungswunsch; die Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": []
    },
    {
      "id": "klimatek",
      "name": "KlimaTek",
      "category": "windows",
      "page": 14,
      "description": "7-Kammer-Rahmen, 3 Dichtungen und Ganzglas-Flügeloptik ohne innenliegende Glasleisten; Dreifach-Isolierglas mit äußerem Aluminiumprofil.",
      "specs": [
        [
          "Ganzglas",
          "Flügeloptik"
        ],
        [
          "Aluprofil",
          "Außen am Glas"
        ],
        [
          "3",
          "Dichtungen"
        ]
      ],
      "photo": "klimatek-wohnen.webp",
      "detail": "klimatek-profil.webp",
      "detailLabel": "Profil",
      "containPhoto": false,
      "depth": 80,
      "schematic": true,
      "sizes": [
        {
          "width": 600,
          "height": 600
        },
        {
          "width": 800,
          "height": 1000
        },
        {
          "width": 1000,
          "height": 1200
        },
        {
          "width": 1200,
          "height": 1400
        },
        {
          "width": 1000,
          "height": 2100
        },
        {
          "width": 1200,
          "height": 2100
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "right",
          "label": "Dreh-Kipp rechts (Planungswunsch)"
        },
        {
          "id": "left",
          "label": "Dreh-Kipp links (Planungswunsch)"
        }
      ],
      "optionLabel": "Öffnungswunsch · Innenansicht",
      "optionNote": "Planungswunsch; die Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": []
    },
    {
      "id": "klimatek-alu",
      "name": "KlimaTek ALU",
      "category": "windows",
      "page": 15,
      "description": "7-Kammer-Rahmen, 3 Dichtungen, Ganzglas-Flügeloptik ohne innenliegende Glasleisten und äußere Aluminiumabdeckung.",
      "specs": [
        [
          "Ganzglas",
          "Flügeloptik"
        ],
        [
          "Aluminium",
          "Außenabdeckung"
        ],
        [
          "3",
          "Dichtungen"
        ]
      ],
      "photo": "klimatek-alu-wohnen.webp",
      "detail": "klimatek-alu-profil.webp",
      "detailLabel": "Profil",
      "containPhoto": false,
      "depth": 80,
      "schematic": true,
      "sizes": [
        {
          "width": 600,
          "height": 600
        },
        {
          "width": 800,
          "height": 1000
        },
        {
          "width": 1000,
          "height": 1200
        },
        {
          "width": 1200,
          "height": 1400
        },
        {
          "width": 1000,
          "height": 2100
        },
        {
          "width": 1200,
          "height": 2100
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "right",
          "label": "Dreh-Kipp rechts (Planungswunsch)"
        },
        {
          "id": "left",
          "label": "Dreh-Kipp links (Planungswunsch)"
        }
      ],
      "optionLabel": "Öffnungswunsch · Innenansicht",
      "optionNote": "Planungswunsch; die Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": []
    },
    {
      "id": "illumia-evo",
      "name": "Illumia Evo",
      "category": "windows",
      "page": 16,
      "description": "7-Kammer-System mit 3 Dichtungen und schlanken Flügel- und Mittelprofilen für mehr Lichteinfall; Glasaufnahme bis 48 mm.",
      "specs": [
        [
          "Schlank",
          "Flügelprofile"
        ],
        [
          "7",
          "Kammern"
        ],
        [
          "48 mm",
          "Glasaufnahme bis"
        ]
      ],
      "photo": "illumia-evo-symmetrisch.webp",
      "detail": "illumia-evo-profil.webp",
      "detailLabel": "Profil",
      "containPhoto": false,
      "depth": 80,
      "schematic": true,
      "sizes": [
        {
          "width": 600,
          "height": 600
        },
        {
          "width": 800,
          "height": 1000
        },
        {
          "width": 1000,
          "height": 1200
        },
        {
          "width": 1200,
          "height": 1400
        },
        {
          "width": 1000,
          "height": 2100
        },
        {
          "width": 1200,
          "height": 2100
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "right",
          "label": "Dreh-Kipp rechts (Planungswunsch)"
        },
        {
          "id": "left",
          "label": "Dreh-Kipp links (Planungswunsch)"
        }
      ],
      "optionLabel": "Öffnungswunsch · Innenansicht",
      "optionNote": "Planungswunsch; die Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [
        "Symmetrische und asymmetrische Mittelansicht abgebildet; keine eigenständigen Modellnamen."
      ]
    },
    {
      "id": "secur80",
      "name": "Secur80",
      "category": "windows",
      "page": 17,
      "description": "Sicherheitsfenster mit 7 Kammern, 3 Dichtungen, P5A-Glas und speziell gesichertem Beschlag.",
      "specs": [
        [
          "RC3",
          "Laut Katalog"
        ],
        [
          "P5A",
          "Sicherheitsglas"
        ],
        [
          "7",
          "Kammern"
        ]
      ],
      "photo": "secur80-wohnen.webp",
      "detail": null,
      "detailLabel": "Profil",
      "containPhoto": false,
      "depth": 80,
      "schematic": true,
      "sizes": [
        {
          "width": 600,
          "height": 600
        },
        {
          "width": 800,
          "height": 1000
        },
        {
          "width": 1000,
          "height": 1200
        },
        {
          "width": 1200,
          "height": 1400
        },
        {
          "width": 1000,
          "height": 2100
        },
        {
          "width": 1200,
          "height": 2100
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "right",
          "label": "Dreh-Kipp rechts (Planungswunsch)"
        },
        {
          "id": "left",
          "label": "Dreh-Kipp links (Planungswunsch)"
        }
      ],
      "optionLabel": "Öffnungswunsch · Innenansicht",
      "optionNote": "Planungswunsch; die Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": []
    },
    {
      "id": "klimeco-70",
      "name": "Klimeco 70",
      "category": "windows",
      "page": 18,
      "description": "3-Dichtung-System mit 7 Kammern im Flügel, 5 Kammern im Rahmen und Verglasung bis 40 mm.",
      "specs": [
        [
          "7 / 5",
          "Flügel / Rahmen"
        ],
        [
          "40 mm",
          "Verglasung bis"
        ],
        [
          "3",
          "Dichtungen"
        ]
      ],
      "photo": "klimeco70-wohnen.webp",
      "detail": "klimeco70-profil.webp",
      "detailLabel": "Profil",
      "containPhoto": false,
      "depth": 70,
      "schematic": true,
      "sizes": [
        {
          "width": 600,
          "height": 600
        },
        {
          "width": 800,
          "height": 1000
        },
        {
          "width": 1000,
          "height": 1200
        },
        {
          "width": 1200,
          "height": 1400
        },
        {
          "width": 1000,
          "height": 2100
        },
        {
          "width": 1200,
          "height": 2100
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "right",
          "label": "Dreh-Kipp rechts (Planungswunsch)"
        },
        {
          "id": "left",
          "label": "Dreh-Kipp links (Planungswunsch)"
        }
      ],
      "optionLabel": "Öffnungswunsch · Innenansicht",
      "optionNote": "Planungswunsch; die Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": []
    },
    {
      "id": "ibrida",
      "name": "Ibrida",
      "category": "windows",
      "page": 19,
      "description": "Hybridsystem aus Aluminium und recyceltem PVC mit dreifacher Anschlagdichtung und 7-Kammer-Profilen.",
      "specs": [
        [
          "Alu / PVC",
          "Hybridsystem"
        ],
        [
          "76 mm",
          "Rahmentiefe"
        ],
        [
          "7",
          "Kammern"
        ]
      ],
      "photo": "ibrida-balkon.webp",
      "detail": "ibrida-profil.webp",
      "detailLabel": "Profil",
      "containPhoto": false,
      "depth": 76,
      "schematic": true,
      "sizes": [
        {
          "width": 600,
          "height": 600
        },
        {
          "width": 800,
          "height": 1000
        },
        {
          "width": 1000,
          "height": 1200
        },
        {
          "width": 1200,
          "height": 1400
        },
        {
          "width": 1000,
          "height": 2100
        },
        {
          "width": 1200,
          "height": 2100
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "right",
          "label": "Dreh-Kipp rechts (Planungswunsch)"
        },
        {
          "id": "left",
          "label": "Dreh-Kipp links (Planungswunsch)"
        }
      ],
      "optionLabel": "Öffnungswunsch · Innenansicht",
      "optionNote": "Planungswunsch; die Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": []
    },
    {
      "id": "resin",
      "name": "GFK Fensterladensystem RESIN",
      "category": "shutters",
      "page": 22,
      "description": "Fensterladensystem aus Fiberglas mit geringem Gewicht und Beständigkeit gegen Witterung und Chemikalien; auch für feuchte Umgebungen geeignet.",
      "specs": [
        [
          "GFK",
          "Fiberglas"
        ],
        [
          "Lamellen",
          "Fensterladen"
        ],
        [
          "Leicht",
          "Material"
        ]
      ],
      "photo": "resin-fensterladen.webp",
      "detail": "resin-modell.webp",
      "detailLabel": "Detail",
      "containPhoto": false,
      "depth": null,
      "schematic": true,
      "sizes": [
        {
          "width": 600,
          "height": 800
        },
        {
          "width": 800,
          "height": 1000
        },
        {
          "width": 1000,
          "height": 1200
        },
        {
          "width": 1200,
          "height": 1400
        },
        {
          "width": 1000,
          "height": 2100
        },
        {
          "width": 1200,
          "height": 2100
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "louver",
          "label": "Lamellen-Fensterladen aus GFK"
        }
      ],
      "optionLabel": "Ausführung",
      "optionNote": "Planungswunsch; die Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": []
    },
    {
      "id": "resin-shutter",
      "name": "Resin Shutter",
      "category": "shutters",
      "page": 23,
      "description": "Geschlossener Fensterladen für vollständige Verdunkelung; Glasfaserprofile werden mit Stahl-Gewindestangen verbunden.",
      "specs": [
        [
          "Geschlossen",
          "Fensterladen"
        ],
        [
          "Glasfaser",
          "Profile"
        ],
        [
          "Verdunkelung",
          "Sichtschutz"
        ]
      ],
      "photo": "resin-shutter.webp",
      "detail": null,
      "detailLabel": "Profil",
      "containPhoto": false,
      "depth": null,
      "schematic": true,
      "sizes": [
        {
          "width": 600,
          "height": 800
        },
        {
          "width": 800,
          "height": 1000
        },
        {
          "width": 1000,
          "height": 1200
        },
        {
          "width": 1200,
          "height": 1400
        },
        {
          "width": 1000,
          "height": 2100
        },
        {
          "width": 1200,
          "height": 2100
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "closed",
          "label": "Geschlossener Verdunkelungsladen"
        }
      ],
      "optionLabel": "Ausführung",
      "optionNote": "Planungswunsch; die Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": []
    },
    {
      "id": "lumina",
      "name": "Lumina",
      "category": "shutters",
      "page": 24,
      "description": "Aluminium-Fensterladen mit abgeschrägten Rahmen- und Flügelprofilen.",
      "specs": [
        [
          "Aluminium",
          "Material"
        ],
        [
          "Variabel",
          "Lamellen"
        ],
        [
          "Rahmen / Wand",
          "Befestigung"
        ]
      ],
      "photo": "lumina-fassade.webp",
      "detail": null,
      "detailLabel": "Profil",
      "containPhoto": false,
      "depth": null,
      "schematic": true,
      "sizes": [
        {
          "width": 600,
          "height": 800
        },
        {
          "width": 800,
          "height": 1000
        },
        {
          "width": 1000,
          "height": 1200
        },
        {
          "width": 1200,
          "height": 1400
        },
        {
          "width": 1000,
          "height": 2100
        },
        {
          "width": 1200,
          "height": 2100
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "adjustable",
          "label": "Verstellbare Lamellen"
        },
        {
          "id": "fixed-open",
          "label": "Feste offene Ovalblenden"
        },
        {
          "id": "horizontal",
          "label": "Horizontale Lamellen"
        },
        {
          "id": "vertical",
          "label": "Vertikale Lamellen"
        }
      ],
      "optionLabel": "Ausführung",
      "optionNote": "Rahmen- oder Wandbefestigung nach Abstimmung. Lamellenausführungen laut Katalog; Details und Mehrpreise im verbindlichen Angebot.",
      "catalogOptions": [
        "Rahmenbefestigung oder Wandbefestigung.",
        "Verstellbare Lamellen, feste offene Ovalblenden, horizontale oder vertikale Lamellen."
      ]
    },
    {
      "id": "fibralux",
      "name": "FibraLux",
      "category": "sliding",
      "page": 27,
      "description": "Schlankes Hebe-Schiebesystem aus Glasfaser mit 48 mm Dreifach-Isolierglas und thermisch abgesenkter Schwelle.",
      "specs": [
        [
          "Glasfaser",
          "Material"
        ],
        [
          "Hebe-Schiebe",
          "System"
        ],
        [
          "48 mm",
          "Dreifachglas"
        ]
      ],
      "photo": "fibralux-terrasse.webp",
      "detail": "fibralux-profil.webp",
      "detailLabel": "Profil",
      "containPhoto": false,
      "depth": null,
      "schematic": true,
      "sizes": [
        {
          "width": 1600,
          "height": 1200
        },
        {
          "width": 1800,
          "height": 2100
        },
        {
          "width": 2400,
          "height": 2100
        },
        {
          "width": 2800,
          "height": 2200
        },
        {
          "width": 3000,
          "height": 2200
        },
        {
          "width": 3500,
          "height": 2400
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "lift-slide",
          "label": "Hebe-Schiebeelement"
        }
      ],
      "optionLabel": "Ausführung",
      "optionNote": "Planungswunsch; die Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [
        "Hebe-Schiebeöffnung.",
        "Rahmen außen vollständig in der Wand verdeckbar.",
        "Schwelle innen vollständig bodenbündig installierbar."
      ]
    },
    {
      "id": "parallel-schiebe-kipp",
      "name": "Parallel Schiebe Kipp",
      "category": "sliding",
      "page": 28,
      "description": "Parallelschiebesystem als Fenster oder Fenstertür; umlaufender Verschluss mit Anpressdruck an mehreren Stellen.",
      "specs": [
        [
          "Schieben / Kippen",
          "Öffnung"
        ],
        [
          "Umlaufend",
          "Verschluss"
        ],
        [
          "Fenster / Tür",
          "Einsatz"
        ]
      ],
      "photo": "parallel-schiebe-kipp-kueche.webp",
      "detail": "parallel-schiebe-kipp-detail.webp",
      "detailLabel": "Detail",
      "containPhoto": false,
      "depth": null,
      "schematic": true,
      "sizes": [
        {
          "width": 1600,
          "height": 1200
        },
        {
          "width": 1800,
          "height": 2100
        },
        {
          "width": 2400,
          "height": 2100
        },
        {
          "width": 2800,
          "height": 2200
        },
        {
          "width": 3000,
          "height": 2200
        },
        {
          "width": 3500,
          "height": 2400
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "parallel-kipp",
          "label": "Parallel-Schiebe-Kipp"
        }
      ],
      "optionLabel": "Ausführung",
      "optionNote": "Planungswunsch; die Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [
        "Als Fenster oder Fenstertür ausführbar.",
        "Schieben/Kippen durch Modellüberschrift bezeichnet; keine Öffnungsschema-Tabelle."
      ]
    },
    {
      "id": "schiebeelement",
      "name": "Schiebeelement",
      "category": "sliding",
      "page": 29,
      "description": "Inline-Schiebesystem mit wahlweise 2 oder 3 Schienen.",
      "specs": [
        [
          "2 / 3",
          "Schienen"
        ],
        [
          "Inline",
          "Schiebesystem"
        ],
        [
          "Individuell",
          "Angebot"
        ]
      ],
      "photo": "inline-schiebeelement.webp",
      "detail": "inline-schiebeelement-schienen.webp",
      "detailLabel": "Detail",
      "containPhoto": true,
      "depth": null,
      "schematic": true,
      "sizes": [
        {
          "width": 1600,
          "height": 1200
        },
        {
          "width": 1800,
          "height": 2100
        },
        {
          "width": 2400,
          "height": 2100
        },
        {
          "width": 2800,
          "height": 2200
        },
        {
          "width": 3000,
          "height": 2200
        },
        {
          "width": 3500,
          "height": 2400
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "two-rails",
          "label": "2 Schienen (Beispiel)"
        },
        {
          "id": "three-rails",
          "label": "3 Schienen (Beispiel)"
        }
      ],
      "optionLabel": "Ausführung",
      "optionNote": "2 oder 3 Schienen laut Katalog. Der Preis gilt nur für die gewählte und vollständig zugeordnete Ausführung. Weitere Aufteilungen und Maße bieten wir individuell an.",
      "catalogOptions": [
        "2 Schienen oder 3 Schienen."
      ]
    },
    {
      "id": "tuer-futur70",
      "name": "Tür Futur70",
      "category": "doors",
      "page": 31,
      "description": "5-Kammer-Türsystem mit 2 Dichtungen und Verglasungen oder Füllungen bis 40 mm.",
      "specs": [
        [
          "70 mm",
          "Bautiefe"
        ],
        [
          "5",
          "Kammern"
        ],
        [
          "40 mm",
          "Füllung / Glas bis"
        ]
      ],
      "photo": "futur70-haustuer.webp",
      "detail": "futur70-haustuer-profil.webp",
      "detailLabel": "Profil",
      "containPhoto": false,
      "depth": null,
      "schematic": true,
      "sizes": [
        {
          "width": 900,
          "height": 2000
        },
        {
          "width": 1000,
          "height": 2000
        },
        {
          "width": 1000,
          "height": 2100
        },
        {
          "width": 1100,
          "height": 2100
        },
        {
          "width": 1100,
          "height": 2200
        },
        {
          "width": 1200,
          "height": 2200
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "right",
          "label": "DIN rechts (Planungswunsch)"
        },
        {
          "id": "left",
          "label": "DIN links (Planungswunsch)"
        }
      ],
      "optionLabel": "Anschlagwunsch",
      "optionNote": "Planungswunsch; die Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [
        "Verglasung oder Türfüllung bis 40 mm."
      ]
    },
    {
      "id": "tuer-klimalux",
      "name": "Tür KlimaLux",
      "category": "doors",
      "page": 32,
      "description": "3-Dichtung-System mit 7 Kammern im Rahmen und 5 Kammern im Türprofil; Verglasungen oder Füllungen bis 48 mm.",
      "specs": [
        [
          "80 mm",
          "Bautiefe"
        ],
        [
          "3",
          "Dichtungen"
        ],
        [
          "48 mm",
          "Füllung / Glas bis"
        ]
      ],
      "photo": "klimalux-haustuer.webp",
      "detail": "klimalux-haustuer-profil.webp",
      "detailLabel": "Profil",
      "containPhoto": false,
      "depth": null,
      "schematic": true,
      "sizes": [
        {
          "width": 900,
          "height": 2000
        },
        {
          "width": 1000,
          "height": 2000
        },
        {
          "width": 1000,
          "height": 2100
        },
        {
          "width": 1100,
          "height": 2100
        },
        {
          "width": 1100,
          "height": 2200
        },
        {
          "width": 1200,
          "height": 2200
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "right",
          "label": "DIN rechts (Planungswunsch)"
        },
        {
          "id": "left",
          "label": "DIN links (Planungswunsch)"
        }
      ],
      "optionLabel": "Anschlagwunsch",
      "optionNote": "Planungswunsch; die Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [
        "Verglasung oder Türfüllung bis 48 mm.",
        "Vollständig überdeckendes Türblatt auf Wunsch."
      ]
    },
    {
      "id": "tuer-klimablind",
      "name": "Tür KlimaBlind",
      "category": "doors",
      "page": 33,
      "description": "Maßgefertigte, verstärkte PVC-Eingangstür mit Sicherheitsklasse RC3, spezieller Füllungsstruktur und Diebstahlsicherungsbeschlägen.",
      "specs": [
        [
          "RC3",
          "Laut Katalog"
        ],
        [
          "Verstärkt",
          "PVC-System"
        ],
        [
          "Nach Maß",
          "Fertigung"
        ]
      ],
      "photo": "klimablind-eingang.webp",
      "detail": null,
      "detailLabel": "Profil",
      "containPhoto": false,
      "depth": null,
      "schematic": true,
      "sizes": [
        {
          "width": 900,
          "height": 2000
        },
        {
          "width": 1000,
          "height": 2000
        },
        {
          "width": 1000,
          "height": 2100
        },
        {
          "width": 1100,
          "height": 2100
        },
        {
          "width": 1100,
          "height": 2200
        },
        {
          "width": 1200,
          "height": 2200
        }
      ],
      "defaultSize": 2,
      "colors": [
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "right",
          "label": "DIN rechts (Planungswunsch)"
        },
        {
          "id": "left",
          "label": "DIN links (Planungswunsch)"
        }
      ],
      "optionLabel": "Anschlagwunsch",
      "optionNote": "Planungswunsch; die Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [
        "Maßanfertigung."
      ],
      "sizeNote": "KlimaBlind wird laut Katalog nach Maß gefertigt. Die auswählbaren Maße sind reine Planungsbeispiele und keine Standardgrößen."
    },
    {
      "id": "schwingfenster",
      "name": "Schwingfenster · Finestra a Bilico",
      "category": "windows",
      "page": 64,
      "sourceHref": "../katalog-ergaenzungen/#seite-64",
      "sourceLabel": "Gesamtkatalog (IT) · PDF-Seite 64",
      "description": "Fenstersystem mit horizontaler Schwingachse. Beim Öffnen entstehen Lüftungsöffnungen oben und unten.",
      "specs": [
        [
          "Horizontal",
          "Schwingachse"
        ],
        [
          "Oben & unten",
          "Lüftungsöffnung"
        ],
        [
          "Individuell",
          "Angebot"
        ]
      ],
      "photo": "schwingfenster-original.webp",
      "detail": null,
      "detailLabel": "Detail",
      "containPhoto": true,
      "schematic": true,
      "sizes": [
        {
          "width": 0,
          "height": 0
        }
      ],
      "defaultSize": 0,
      "allowNoSize": true,
      "dimensionMinimum": 300,
      "colors": [
        "unspecified",
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "pivot",
          "label": "Horizontal schwingend"
        }
      ],
      "optionLabel": "Gewünschte Ausführung",
      "optionNote": "Planungswunsch. Die passende Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [],
      "dimensionNote": "Maße sind optional. Für eine räumliche Vorschau geben Sie Breite und Höhe ein. Bestellmaße und Ausführbarkeit bestätigen wir im Angebot."
    },
    {
      "id": "hebe-schiebe",
      "name": "Hebe-Schiebe · Scorrevole Alzante",
      "category": "sliding",
      "page": 72,
      "sourceHref": "../katalog-ergaenzungen/#seite-72",
      "sourceLabel": "Gesamtkatalog (IT) · PDF-Seite 72",
      "description": "Hebe-Schiebesystem für große Öffnungen mit Glasaufnahme bis 40 mm. Die Schwellenvariante wird passend zum Projekt abgestimmt.",
      "specs": [
        [
          "Hebe-Schiebe",
          "Öffnungsart"
        ],
        [
          "40 mm",
          "Glasaufnahme bis"
        ],
        [
          "Nach Abstimmung",
          "Schwelle"
        ]
      ],
      "photo": "hebe-schiebe-original.webp",
      "detail": null,
      "detailLabel": "Detail",
      "containPhoto": true,
      "schematic": true,
      "sizes": [
        {
          "width": 0,
          "height": 0
        }
      ],
      "defaultSize": 0,
      "allowNoSize": true,
      "dimensionMinimum": 300,
      "colors": [
        "unspecified",
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "lift",
          "label": "Hebe-Schiebe · Aufteilung abstimmen"
        }
      ],
      "optionLabel": "Gewünschte Ausführung",
      "optionNote": "Planungswunsch. Die passende Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [],
      "dimensionNote": "Maße sind optional. Für eine räumliche Vorschau geben Sie Breite und Höhe ein. Bestellmaße und Ausführbarkeit bestätigen wir im Angebot."
    },
    {
      "id": "persiana-klas",
      "name": "Klas · PVC-Lamellenladen",
      "category": "shutters",
      "page": 108,
      "sourceHref": "../katalog-ergaenzungen/#seite-108",
      "sourceLabel": "Gesamtkatalog (IT) · PDF-Seite 108",
      "description": "PVC-Fensterladensystem Klas mit Lamellen. Farbe, Befestigung und Flügelaufteilung werden für das Projekt festgelegt.",
      "specs": [
        [
          "PVC",
          "Material"
        ],
        [
          "Lamellen",
          "Ladenart"
        ],
        [
          "Nach Abstimmung",
          "Befestigung"
        ]
      ],
      "photo": "persiana-klas-original.webp",
      "detail": null,
      "detailLabel": "Detail",
      "containPhoto": true,
      "schematic": true,
      "sizes": [
        {
          "width": 0,
          "height": 0
        }
      ],
      "defaultSize": 0,
      "allowNoSize": true,
      "dimensionMinimum": 300,
      "colors": [
        "unspecified",
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "louvered",
          "label": "Lamellenladen · Aufteilung abstimmen"
        }
      ],
      "optionLabel": "Gewünschte Ausführung",
      "optionNote": "Planungswunsch. Die passende Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [],
      "dimensionNote": "Maße sind optional. Für eine räumliche Vorschau geben Sie Breite und Höhe ein. Bestellmaße und Ausführbarkeit bestätigen wir im Angebot."
    },
    {
      "id": "scurone-klas",
      "name": "Klas · geschlossener PVC-Laden",
      "category": "shutters",
      "page": 109,
      "sourceHref": "../katalog-ergaenzungen/#seite-109",
      "sourceLabel": "Gesamtkatalog (IT) · PDF-Seite 109",
      "description": "Geschlossener Außenladen aus PVC zur Verdunkelung. Wandbefestigung und genaue Aufteilung werden im Angebot abgestimmt.",
      "specs": [
        [
          "PVC",
          "Material"
        ],
        [
          "Geschlossen",
          "Ladenart"
        ],
        [
          "Außen",
          "Einbauort"
        ]
      ],
      "photo": "scurone-klas-original.webp",
      "detail": null,
      "detailLabel": "Detail",
      "containPhoto": true,
      "schematic": true,
      "sizes": [
        {
          "width": 0,
          "height": 0
        }
      ],
      "defaultSize": 0,
      "allowNoSize": true,
      "dimensionMinimum": 300,
      "colors": [
        "unspecified",
        "white",
        "anthracite",
        "wood"
      ],
      "options": [
        {
          "id": "closed",
          "label": "Geschlossener Laden · Aufteilung abstimmen"
        }
      ],
      "optionLabel": "Gewünschte Ausführung",
      "optionNote": "Planungswunsch. Die passende Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [],
      "dimensionNote": "Maße sind optional. Für eine räumliche Vorschau geben Sie Breite und Höhe ein. Bestellmaße und Ausführbarkeit bestätigen wir im Angebot."
    },
    {
      "id": "cassonetto-bora",
      "name": "Rollladenkasten Bora",
      "category": "accessories",
      "page": 110,
      "sourceHref": "../katalog-ergaenzungen/#seite-110",
      "sourceLabel": "Gesamtkatalog (IT) · PDF-Seite 110",
      "description": "Rollladenkasten Bora aus dem SIMAR-Zubehörprogramm. Bauanschluss, Abmessungen und Lieferumfang werden individuell geprüft.",
      "specs": [
        [
          "Bora",
          "Kastenmodell"
        ],
        [
          "Rollladen",
          "Anwendung"
        ],
        [
          "Individuell",
          "Anschluss"
        ]
      ],
      "photo": "cassonetto-bora-original.webp",
      "detail": null,
      "detailLabel": "Detail",
      "containPhoto": true,
      "schematic": false,
      "sizes": [
        {
          "width": 0,
          "height": 0
        }
      ],
      "defaultSize": 0,
      "allowNoSize": true,
      "dimensionMinimum": 1,
      "colors": [
        "unspecified"
      ],
      "options": [
        {
          "id": "bora",
          "label": "Bora · Anschluss abstimmen"
        }
      ],
      "optionLabel": "Gewünschte Ausführung",
      "optionNote": "Planungswunsch. Die passende Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [],
      "dimensionNote": "Maße sind optional. Nennen Sie Modellnummer, zugehöriges System und weitere Wünsche unter Ausstattung. Den vollständigen Lieferumfang bestätigen wir im Angebot."
    },
    {
      "id": "cassonetto-monoblocco",
      "name": "Rollladenkasten Monoblocco",
      "category": "accessories",
      "page": 110,
      "sourceHref": "../katalog-ergaenzungen/#seite-110",
      "sourceLabel": "Gesamtkatalog (IT) · PDF-Seite 110",
      "description": "Rollladenkasten Monoblocco aus dem SIMAR-Zubehörprogramm. Die Kombination mit Fenster und Rollladen wird im Angebot festgelegt.",
      "specs": [
        [
          "Monoblocco",
          "Kastenmodell"
        ],
        [
          "Rollladen",
          "Anwendung"
        ],
        [
          "Nach Prüfung",
          "Systemzuordnung"
        ]
      ],
      "photo": "cassonetto-monoblocco-original.webp",
      "detail": null,
      "detailLabel": "Detail",
      "containPhoto": true,
      "schematic": false,
      "sizes": [
        {
          "width": 0,
          "height": 0
        }
      ],
      "defaultSize": 0,
      "allowNoSize": true,
      "dimensionMinimum": 1,
      "colors": [
        "unspecified"
      ],
      "options": [
        {
          "id": "monoblocco",
          "label": "Monoblocco · System abstimmen"
        }
      ],
      "optionLabel": "Gewünschte Ausführung",
      "optionNote": "Planungswunsch. Die passende Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [],
      "dimensionNote": "Maße sind optional. Nennen Sie Modellnummer, zugehöriges System und weitere Wünsche unter Ausstattung. Den vollständigen Lieferumfang bestätigen wir im Angebot."
    },
    {
      "id": "cassonetto-rinnovazione",
      "name": "Rollladenkasten Rinnovazione",
      "category": "accessories",
      "page": 110,
      "sourceHref": "../katalog-ergaenzungen/#seite-110",
      "sourceLabel": "Gesamtkatalog (IT) · PDF-Seite 110",
      "description": "Rollladenkasten Rinnovazione aus dem SIMAR-Zubehörprogramm. Ausführung und Anschluss an die vorhandene Bausituation werden abgestimmt.",
      "specs": [
        [
          "Rinnovazione",
          "Kastenmodell"
        ],
        [
          "Rollladen",
          "Anwendung"
        ],
        [
          "Individuell",
          "Bauanschluss"
        ]
      ],
      "photo": "cassonetto-rinnovazione-original.webp",
      "detail": null,
      "detailLabel": "Detail",
      "containPhoto": true,
      "schematic": false,
      "sizes": [
        {
          "width": 0,
          "height": 0
        }
      ],
      "defaultSize": 0,
      "allowNoSize": true,
      "dimensionMinimum": 1,
      "colors": [
        "unspecified"
      ],
      "options": [
        {
          "id": "rinnovazione",
          "label": "Rinnovazione · Bauanschluss abstimmen"
        }
      ],
      "optionLabel": "Gewünschte Ausführung",
      "optionNote": "Planungswunsch. Die passende Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [],
      "dimensionNote": "Maße sind optional. Nennen Sie Modellnummer, zugehöriges System und weitere Wünsche unter Ausstattung. Den vollständigen Lieferumfang bestätigen wir im Angebot."
    },
    {
      "id": "cassonetto-prefabbricato",
      "name": "Rollladenkasten Prefabbricato",
      "category": "accessories",
      "page": 110,
      "sourceHref": "../katalog-ergaenzungen/#seite-110",
      "sourceLabel": "Gesamtkatalog (IT) · PDF-Seite 110",
      "description": "Rollladenkasten Prefabbricato mit frontseitiger Revisionsöffnung laut Katalog. Abmessungen und Bauanschluss werden im Angebot festgelegt.",
      "specs": [
        [
          "Prefabbricato",
          "Kastenmodell"
        ],
        [
          "Frontseitig",
          "Revision"
        ],
        [
          "Individuell",
          "Bauanschluss"
        ]
      ],
      "photo": "cassonetto-prefabbricato-original.webp",
      "detail": null,
      "detailLabel": "Detail",
      "containPhoto": true,
      "schematic": false,
      "sizes": [
        {
          "width": 0,
          "height": 0
        }
      ],
      "defaultSize": 0,
      "allowNoSize": true,
      "dimensionMinimum": 1,
      "colors": [
        "unspecified"
      ],
      "options": [
        {
          "id": "prefabbricato",
          "label": "Prefabbricato · Frontrevision"
        }
      ],
      "optionLabel": "Gewünschte Ausführung",
      "optionNote": "Planungswunsch. Die passende Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [],
      "dimensionNote": "Maße sind optional. Nennen Sie Modellnummer, zugehöriges System und weitere Wünsche unter Ausstattung. Den vollständigen Lieferumfang bestätigen wir im Angebot."
    },
    {
      "id": "veneziane",
      "name": "Jalousien im Glas",
      "category": "accessories",
      "page": 111,
      "sourceHref": "../katalog-ergaenzungen/#seite-111",
      "sourceLabel": "Gesamtkatalog (IT) · PDF-Seite 111",
      "description": "Im Scheibenzwischenraum angeordnete Jalousien. Der Katalog nennt manuelle oder motorisierte Bedienung; die passende Kombination mit Verglasung und Fenstersystem wird geprüft.",
      "specs": [
        [
          "Im Glas",
          "Anordnung"
        ],
        [
          "Manuell / Motor",
          "Bedienwunsch"
        ],
        [
          "Nach Prüfung",
          "Verglasung"
        ]
      ],
      "photo": "veneziane-original.webp",
      "detail": null,
      "detailLabel": "Detail",
      "containPhoto": true,
      "schematic": false,
      "sizes": [
        {
          "width": 0,
          "height": 0
        }
      ],
      "defaultSize": 0,
      "allowNoSize": true,
      "dimensionMinimum": 1,
      "colors": [
        "unspecified"
      ],
      "options": [
        {
          "id": "manual",
          "label": "Manuelle Bedienung anfragen"
        },
        {
          "id": "motor",
          "label": "Motorisierte Bedienung anfragen"
        }
      ],
      "optionLabel": "Gewünschte Ausführung",
      "optionNote": "Planungswunsch. Die passende Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [],
      "dimensionNote": "Maße sind optional. Nennen Sie Modellnummer, zugehöriges System und weitere Wünsche unter Ausstattung. Den vollständigen Lieferumfang bestätigen wir im Angebot."
    },
    {
      "id": "plissee",
      "name": "Plissees · Tende plissé",
      "category": "accessories",
      "page": 111,
      "sourceHref": "../katalog-ergaenzungen/#seite-111",
      "sourceLabel": "Gesamtkatalog (IT) · PDF-Seite 111",
      "description": "Plissee-Sonnenschutz aus dem SIMAR-Katalog. Einbaulage, Bedienung und Kombination mit dem gewählten Fenster werden im Angebot bestätigt.",
      "specs": [
        [
          "Plissee",
          "Sonnenschutz"
        ],
        [
          "Nach Abstimmung",
          "Bedienung"
        ],
        [
          "Nach Prüfung",
          "Systemzuordnung"
        ]
      ],
      "photo": "plissee-original.webp",
      "detail": null,
      "detailLabel": "Detail",
      "containPhoto": true,
      "schematic": false,
      "sizes": [
        {
          "width": 0,
          "height": 0
        }
      ],
      "defaultSize": 0,
      "allowNoSize": true,
      "dimensionMinimum": 1,
      "colors": [
        "unspecified"
      ],
      "options": [
        {
          "id": "plisse",
          "label": "Plissee-Ausführung abstimmen"
        }
      ],
      "optionLabel": "Gewünschte Ausführung",
      "optionNote": "Planungswunsch. Die passende Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [],
      "dimensionNote": "Maße sind optional. Nennen Sie Modellnummer, zugehöriges System und weitere Wünsche unter Ausstattung. Den vollständigen Lieferumfang bestätigen wir im Angebot."
    },
    {
      "id": "scurini",
      "name": "Innenläden · Scurini",
      "category": "accessories",
      "page": 112,
      "sourceHref": "../katalog-ergaenzungen/#seite-112",
      "sourceLabel": "Gesamtkatalog (IT) · PDF-Seite 112",
      "description": "Innenliegende Fensterläden zur Verdunkelung. Der Katalog zeigt glatte und gefräste Ausführungen mit zum Fensterprofil passenden Oberflächen.",
      "specs": [
        [
          "Innen",
          "Anordnung"
        ],
        [
          "Glatt / gefräst",
          "Ausführung"
        ],
        [
          "Nach Abstimmung",
          "Oberfläche"
        ]
      ],
      "photo": "scurini-original.webp",
      "detail": null,
      "detailLabel": "Detail",
      "containPhoto": true,
      "schematic": false,
      "sizes": [
        {
          "width": 0,
          "height": 0
        }
      ],
      "defaultSize": 0,
      "allowNoSize": true,
      "dimensionMinimum": 1,
      "colors": [
        "unspecified"
      ],
      "options": [
        {
          "id": "smooth",
          "label": "Glatte Ausführung anfragen"
        },
        {
          "id": "milled",
          "label": "Gefräste Ausführung anfragen"
        }
      ],
      "optionLabel": "Gewünschte Ausführung",
      "optionNote": "Planungswunsch. Die passende Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [],
      "dimensionNote": "Maße sind optional. Nennen Sie Modellnummer, zugehöriges System und weitere Wünsche unter Ausstattung. Den vollständigen Lieferumfang bestätigen wir im Angebot."
    },
    {
      "id": "tuerfuellungen",
      "name": "Türfüllungen & Paneelmodelle",
      "category": "accessories",
      "page": 93,
      "sourceHref": "../katalog-ergaenzungen/#seite-93",
      "sourceLabel": "Gesamtkatalog (IT) · PDF-Seite 93",
      "description": "Der SIMAR-Gesamtkatalog zeigt zahlreiche gefräste Türfüllungen und schmale Paneele. Wählen Sie Ihr Motiv in den Originalseiten und nennen Sie den Modellcode unter Ausstattung.",
      "specs": [
        [
          "Modellcode",
          "Im Katalog wählen"
        ],
        [
          "Türsystem",
          "Bitte angeben"
        ],
        [
          "Individuell",
          "Angebot"
        ]
      ],
      "photo": "tuerfuellungen-original.webp",
      "detail": null,
      "detailLabel": "Detail",
      "containPhoto": true,
      "schematic": false,
      "sizes": [
        {
          "width": 0,
          "height": 0
        }
      ],
      "defaultSize": 0,
      "allowNoSize": true,
      "dimensionMinimum": 1,
      "colors": [
        "unspecified"
      ],
      "options": [
        {
          "id": "standard",
          "label": "Türfüllung · Modellcode angeben"
        },
        {
          "id": "narrow",
          "label": "Schmales Paneel · Modellcode angeben"
        }
      ],
      "optionLabel": "Gewünschte Ausführung",
      "optionNote": "Planungswunsch. Die passende Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [
        "Originale Paneelmodelle: PDF-Seiten 93–99 des Gesamtkatalogs. Modellnummer und gewünschtes Türsystem unter Ausstattung angeben."
      ],
      "dimensionNote": "Maße sind optional. Nennen Sie Modellnummer, zugehöriges System und weitere Wünsche unter Ausstattung. Den vollständigen Lieferumfang bestätigen wir im Angebot."
    },
    {
      "id": "sonderformen",
      "name": "Bogenfenster & Sonderformen",
      "category": "accessories",
      "page": 116,
      "sourceHref": "../katalog-ergaenzungen/#seite-116",
      "sourceLabel": "Gesamtkatalog (IT) · PDF-Seite 116",
      "description": "SIMAR zeigt im Katalog Bogenformen und vom rechten Winkel abweichende Fensterausführungen. Kontur, Maße, Öffnung und geeignetes Profilsystem werden anhand Ihres Vorhabens geprüft.",
      "specs": [
        [
          "Bogen / schräg",
          "Formwunsch"
        ],
        [
          "Nach Prüfung",
          "Profilsystem"
        ],
        [
          "Individuell",
          "Aufmaß"
        ]
      ],
      "photo": "sonderformen-original.webp",
      "detail": null,
      "detailLabel": "Detail",
      "containPhoto": true,
      "schematic": false,
      "sizes": [
        {
          "width": 0,
          "height": 0
        }
      ],
      "defaultSize": 0,
      "allowNoSize": true,
      "dimensionMinimum": 1,
      "colors": [
        "unspecified"
      ],
      "options": [
        {
          "id": "arch",
          "label": "Bogenform anfragen"
        },
        {
          "id": "angled",
          "label": "Schräge Form anfragen"
        }
      ],
      "optionLabel": "Gewünschte Ausführung",
      "optionNote": "Planungswunsch. Die passende Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [],
      "dimensionNote": "Maße sind optional. Nennen Sie Modellnummer, zugehöriges System und weitere Wünsche unter Ausstattung. Den vollständigen Lieferumfang bestätigen wir im Angebot."
    },
    {
      "id": "griffe",
      "name": "Fenster- und Schiebegriffe",
      "category": "accessories",
      "page": 126,
      "sourceHref": "../katalog-ergaenzungen/#seite-126",
      "sourceLabel": "Gesamtkatalog (IT) · PDF-Seite 126",
      "description": "Griffe für Fenster und Schiebeelemente aus dem SIMAR-Programm. Form, Oberfläche und Kompatibilität werden passend zum gewählten System angeboten.",
      "specs": [
        [
          "Rund / eckig",
          "Griffform"
        ],
        [
          "Fenster / Schieben",
          "System"
        ],
        [
          "Nach Abstimmung",
          "Oberfläche"
        ]
      ],
      "photo": "griffe-original.webp",
      "detail": null,
      "detailLabel": "Detail",
      "containPhoto": true,
      "schematic": false,
      "sizes": [
        {
          "width": 0,
          "height": 0
        }
      ],
      "defaultSize": 0,
      "allowNoSize": true,
      "dimensionMinimum": 1,
      "colors": [
        "unspecified"
      ],
      "options": [
        {
          "id": "rounded",
          "label": "Runder Fenstergriff"
        },
        {
          "id": "square",
          "label": "Eckiger Fenstergriff"
        },
        {
          "id": "sliding",
          "label": "Griff für Schiebeelement"
        }
      ],
      "optionLabel": "Gewünschte Ausführung",
      "optionNote": "Planungswunsch. Die passende Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [],
      "dimensionNote": "Maße sind optional. Nennen Sie Modellnummer, zugehöriges System und weitere Wünsche unter Ausstattung. Den vollständigen Lieferumfang bestätigen wir im Angebot."
    },
    {
      "id": "beschlaege",
      "name": "Beschläge & Korrosionsschutz",
      "category": "accessories",
      "page": 127,
      "sourceHref": "../katalog-ergaenzungen/#seite-127",
      "sourceLabel": "Gesamtkatalog (IT) · PDF-Seite 127",
      "description": "SIMAR beschreibt eine auf Anfrage verfügbare Tricoat-Korrosionsschutzbehandlung für Fensterbeschläge. Die Eignung für das gewählte System wird im Angebot geprüft.",
      "specs": [
        [
          "Tricoat",
          "Auf Anfrage"
        ],
        [
          "Fensterbeschlag",
          "Anwendung"
        ],
        [
          "Nach Prüfung",
          "Kompatibilität"
        ]
      ],
      "photo": "beschlaege-original.webp",
      "detail": null,
      "detailLabel": "Detail",
      "containPhoto": true,
      "schematic": false,
      "sizes": [
        {
          "width": 0,
          "height": 0
        }
      ],
      "defaultSize": 0,
      "allowNoSize": true,
      "dimensionMinimum": 1,
      "colors": [
        "unspecified"
      ],
      "options": [
        {
          "id": "tricoat",
          "label": "Tricoat-Korrosionsschutz anfragen"
        }
      ],
      "optionLabel": "Gewünschte Ausführung",
      "optionNote": "Planungswunsch. Die passende Ausführung und Lieferbarkeit bestätigen wir im Angebot.",
      "catalogOptions": [],
      "dimensionNote": "Maße sind optional. Nennen Sie Modellnummer, zugehöriges System und weitere Wünsche unter Ausstattung. Den vollständigen Lieferumfang bestätigen wir im Angebot."
    }
  ]
};
  const retail = window.SimarRetail;
  data.colors.standard = {name:'Standardfarbe abstimmen',rgb:[128,139,138],swatch:'#808b8a'};
  for (const category of Object.values(data.categories)) {
    delete category.shipping; delete category.colorAdds;
    category.sizeNote = 'Breite × Höhe des Rahmenaußenmaßes, ohne Zusatzprofile. Die technische Ausführbarkeit und endgültigen Bestellmaße bestätigen wir im Angebot.';
    category.sizeLabel = 'Rahmenaußenmaß';
  }
  for (const model of data.products) {
    const prices = retail.byId[model.id];
    model.sizes.forEach(size => { delete size.base; });
    model.sizes.push(...prices.extraSizes);
    model.options.forEach(option => { delete option.add; });
    delete model.sizeNote; delete model.colorNote;
    if (model.dimensionNote) model.sizeNote = model.dimensionNote;
    if (prices.pricedColor === 'standard') {
      model.colors = ['standard','white','anthracite','wood'];
      model.colorNote = 'Standardfarbe: Beschichtung ohne gewählten Farbcode. Genauen Farbton und eventuelle Mehrkosten bestätigen wir im Angebot. Weiß durchgefärbt ist bei RESIN nicht verfügbar.';
    }
    if (model.id === 'schiebeelement') {
      model.options = [{id:'two-rails',label:'2 Flügel auf 2 Schienen'},{id:'three-rails',label:'3 Flügel auf 3 Schienen'}];
    }
    if (model.id === 'parallel-schiebe-kipp') {
      model.defaultSize = model.sizes.findIndex(s=>s.width===2300 && s.height===2100);
      model.options[0].label = 'Futur 70 · links schiebend, rechts fest';
      model.optionNote = 'Preisgrundlage: Futur-70-System mit festverglastem rechtem Seitenteil. Flügelgewicht und konkrete Aufteilung werden im Angebot geprüft.';
    }
    if (model.id === 'futur-70') model.defaultSize = 1;
  }
  const byId = Object.fromEntries(data.products.map(model => [model.id, model]));
  const money = new Intl.NumberFormat('de-DE', {style:'currency',currency:'EUR'});
  const number = new Intl.NumberFormat('de-DE');
  const formatSize = size => size.width===0 && size.height===0 ? 'Maße noch offen' : `${number.format(size.width)} × ${number.format(size.height)} mm`;
  function selectedSize(selection) {
    const model=byId[selection.model];
    if (!model) throw new RangeError('Unbekanntes Modell');
    if (selection.customSize) {
      const {width,height}=selection.customSize;
      const minimum=model.dimensionMinimum || 300;
      if (!Number.isInteger(width) || !Number.isInteger(height) || width<minimum || width>6000 || height<minimum || height>4000) throw new RangeError('Ungültiges Planungsmaß');
      return {width,height};
    }
    const size=model.sizes[selection.sizeIndex];
    if(!size || ((!size.width || !size.height) && !model.allowNoSize)) throw new RangeError('Ungültiges Planungsmaß');
    return size;
  }
  function calculate(selection,pricing=window.SimarPricing) {
    const model = byId[selection.model];
    if (!model) throw new RangeError('Unbekanntes Modell');
    const size=selectedSize(selection),option=model.options.find(o=>o.id===selection.opening);
    if (!size || !model.colors.includes(selection.color) || !option || !Number.isInteger(selection.quantity) || selection.quantity<1 || selection.quantity>20) throw new RangeError('Ungültige Auswahl');
    const modelPrices=retail.byId[model.id],entry=modelPrices.sizes[`${size.width}x${size.height}`];
    const variant=selection.opening==='three-rails' ? entry?.variants?.[selection.opening] : entry;
    let reason=modelPrices.reason;
    if (!reason && selection.color!==modelPrices.pricedColor) reason='Der Preis für diesen Farbwunsch wird nach Prüfung des genauen Farbtons und der Innen-/Außenausführung ermittelt.';
    if (!reason && !Number.isInteger(variant?.unitCents)) reason='Für dieses Maß liegt noch keine vollständig zugeordnete Kalkulation vor. Wir prüfen die gewünschte Ausführung im Angebot.';
    if (selection.equipmentWish?.trim()) reason='Für Ihre zusätzliche Ausstattung erstellen wir eine individuelle Gesamtkalkulation.';
    const known=!reason && Number.isInteger(variant?.unitCents);
    const key=[model.id,size.width+'x'+size.height,selection.color,selection.opening].join('|');
    const now=Date.now()+(pricing?.clockOffset||0),promo=known&&pricing?.active&&now>=pricing.startsAt&&now<pricing.endsAt?pricing.rows?.[key]:null;
    const unitCents=known?(Number.isInteger(promo?.unitCents)?promo.unitCents:variant.unitCents):null,unit=known?unitCents/100:null;
    let configuration=variant?.configuration || (model.id==='schiebeelement'
      ? `Gewünschte Ausführung: ${option.label}. Verglasung, Ausstattung und technische Ausführbarkeit werden im Angebot bestätigt.`
      : modelPrices.configuration || '');
    if(selection.color!==modelPrices.pricedColor) {
      configuration=configuration.replace(/ in Weiß/g,'').replace(/, weiß/g,'').replace(/RAL weiß/g,'RAL-Farbe nach Abstimmung');
      if(modelPrices.pricedColor==='standard') configuration='Ladenanlage in der gewählten Aufteilung. Beschichtung, Farbton und vollständige Ausstattung werden im Angebot festgelegt.';
    }
    return {known,unitCents,unit,base:unit,subtotal:known?unitCents*selection.quantity/100:null,shipping:null,total:null,
      reason,configuration,notes:variant?.notes || [],geometry:entry?.geometry || null,
      referenceCents:promo?.referenceCents||null,savingPercent:promo?.savingPercent||null};
  }
  function lowestPrice(model) {
    const color=retail.byId[model.id].pricedColor;
    if(!model.colors.includes(color)) return null;
    let best=null;
    model.sizes.forEach((size,sizeIndex)=>{
      const quote=calculate({model:model.id,sizeIndex,color,opening:model.options[0].id,quantity:1});
      if(quote.known && (!best || quote.unitCents<best.unitCents)) best={...quote,size,color};
    });
    return best;
  }
  function colorDescription(selection) {
    if(selection.color==='unspecified') return 'Farbe und Oberfläche im Angebot abstimmen';
    if(selection.model==='nature') return 'Holzfurnier innen; Außenseite und Furnier im Angebot abstimmen';
    if(selection.color==='standard') return 'Standardbeschichtung; genauer Farbton noch offen, 3D-Farbe nur schematisch';
    return `${data.colors[selection.color].name}${selection.color==='white'?'':' als Farbwunsch; genaue Innen-/Außenausführung und Farbcode im Angebot abstimmen'}`;
  }
  function inquiryText(selection) {
    const model=byId[selection.model],price=calculate(selection),category=data.categories[model.category];
    const option=model.options.find(o=>o.id===selection.opening);
    const priceText=price.known
      ? `Vorläufiger MG-Haus-Preis pro Element inkl. 19 % MwSt.: ${money.format(price.unit)}\nVorläufiger Warenwert inkl. 19 % MwSt.: ${money.format(price.subtotal)}`
      : `Produktpreis: auf Anfrage\n${price.reason}`;
    return `Guten Tag MG Haus,\n\nbitte erstellen Sie mir ein unverbindliches Angebot:\n\nProduktgruppe: ${category.name}\nModell: ${model.name}\n${category.sizeLabel}: ${formatSize(selectedSize(selection))}\nFarbe: ${colorDescription(selection)}\n${model.optionLabel}: ${option.label}\nZusätzliche Ausstattung: ${selection.equipmentWish?.trim() || 'Keine Zusatzwünsche'}\nMontagewunsch: ${selection.installation ? 'Bitte separat anbieten' : 'Nicht angefragt'}\nAnzahl: ${selection.quantity}\n\nAusführung / Preisgrundlage: ${price.configuration || 'Individuell im Angebot festzulegen.'}\n${price.notes.join(' ')}\n\n${priceText}\nLieferung: auf Anfrage\nMontage: optional auf Anfrage, nicht enthalten\nGesamtpreis inkl. Lieferung: im Angebot\n\nPreisgrundlage: SIMAR 2024.2, vorläufige Kalkulation; aktuelle Gültigkeit und Ausführung noch zu bestätigen. Dies ist keine Bestellung. Bitte bestätigen Sie technische Ausführbarkeit, vollständige Ausstattung, Lieferbarkeit, verbindlichen Gesamtpreis und Lieferzeit.\n\nName:\nTelefon:\nLieferadresse / PLZ:\nGewünschter Liefertermin:\nMontage gewünscht: Ja / Nein\n\nVielen Dank!`;
  }
  window.SimarCatalog=Object.freeze({...data,byId,formatSize,selectedSize,calculate,lowestPrice,colorDescription,inquiryText});
})();
