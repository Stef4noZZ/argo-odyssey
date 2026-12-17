const SOLAR_MG_4 = {
  id: 'solar-mg-4',
  systemId: 'solar-system',
  stageNum: 4,
  difficulty: 'Ηλιακό Σύστημα • 4/4',
  name: 'ΑΠΟΣΤΟΛΗ 4 — ΠΕΡΑ ΑΠΟ ΤΗΝ ΗΛΙΟΣΦΑΙΡΑ',
  objective: 'Από τον Δία, σκάναρε τους δακτυλίους του Κρόνου και ακολούθησε το σήμα ως τον Ποσειδώνα. Συντόνισε τον δέκτη και φτάσε στην έξοδο του Ηλιακού Συστήματος.',
  returnText: 'Ο δέκτης συντονίστηκε. Συνέχισε προς την έξοδο της ηλιόσφαιρας.',
  completeText: 'Η Αργώ πέρασε τα όρια του Ηλιακού Συστήματος. Ο γαλαξιακός χάρτης αποκαλύπτεται για πρώτη φορά.',
  pointA: { x: 3710, y: 1410, label: 'ΣΤΑΘΜΟΣ ΔΙΑ' },
  pointB: { x: 200, y: 3350, label: 'ΕΞΟΔΟΣ ΗΛΙΟΣΦΑΙΡΑΣ' },
  waypoints: [
    { planetId: 'saturn', label: 'ΚΡΟΝΟΣ • ΔΑΚΤΥΛΙΟΙ' },
    { planetId: 'neptune', label: 'ΠΟΣΕΙΔΩΝΑΣ • ΣΥΝΤΟΝΙΣΜΟΣ', signalCalibrationRequired: true }
  ],
  routeMode: 'forward',
  useSystemLayout: true,
  systemHazards: ['breakable'],
  obstacles: [
    { kind: 'breakable', x: 1810, y: 1140, scale: 0.78, damage: 40 },
    { kind: 'breakable', x: 1910, y: 1300, scale: 0.68, damage: 40 }
  ]
};

const SOLAR_SYSTEM_CONFIG = {
  id: 'solar-system',
  name: 'Ηλιακό Σύστημα',
  data: SOLAR_SYSTEM_DATA,
  minigames: [SOLAR_MG_1, SOLAR_MG_2, SOLAR_MG_3, SOLAR_MG_4]
};

const GAME_SYSTEMS = {
  'solar-system': SOLAR_SYSTEM_CONFIG
};