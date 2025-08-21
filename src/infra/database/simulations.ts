export const simulationsInMemory = [
  {
    id: "simulation-id-1",
    title: "Paciente com suspeita de apendicite",
    medicalId: "medical-id-1",
    sceneryId: "scenery-id-1", // Paciente com possível apendicite
    historicalId: "historical-id-1", // Sem doenças prévias conhecidas
    reactionsIds: [
      "reaction-id-07", // Dor abdominal após refeição
      "reaction-id-08", // Sensação estranha no abdômen
      "reaction-id-21", // Sensação incomum persistente
      "reaction-id-18", // Medo
    ],
    talksIds: [
      "talk-id-37", // Inicio de simulção: Bom dia Doutor me chamo fulano
    ],
    symptomsIds: [
      "symptom-id-04", // Dor abdominal
      "symptom-id-01", // Sudorese
      "symptom-id-10", // Medo
    ],
  },
  {
    id: "simulation-id-2",
    title: "simulation_id_2",
    medicalId: "medical-id-1",
    sceneryId: "scenery-id-2",
    historicalId: "historical-id-2",
    reactionsIds: [
      "reaction-id-31",
      "reaction-id-32",
      "reaction-id-33",
      "reaction-id-34",
    ],
    talksIds: [
      "talk-id-37", // Inicio de simulção: Bom dia Doutor me chamo fulano
    ],
    symptomsIds: [
      "symptom-id-13",
      "symptom-id-14",
      "symptom-id-15",
      "symptom-id-16",
      "symptom-id-17",
      "symptom-id-18",
    ],
  },
];
