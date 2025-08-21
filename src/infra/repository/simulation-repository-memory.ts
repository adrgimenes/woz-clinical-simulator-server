import Simulation from "../../domain/entity/Simulation";
import SimulationRepository from "../../domain/repository/simulation-repository";
import { simulationsInMemory } from "../database/simulations";

export default class SimulationRepositoryMemory
  implements SimulationRepository
{
  constructor() {}

  async find(idSimulation: string): Promise<Simulation> {
    const simulationData = await simulationsInMemory.find(
      (simulation) => simulation.id === idSimulation
    );
    if (!simulationData) throw new Error("Simulation not found");

    const simulation = new Simulation(
      simulationData.id,
      simulationData.title,
      simulationData.medicalId,
      simulationData.sceneryId,
      simulationData.historicalId,
      simulationData.reactionsIds,
      simulationData.talksIds,
      simulationData.symptomsIds
    );
    return simulation;
  }

  async save(simulation: Simulation): Promise<string> {
    throw new Error("Method not implemented. ");
  }

  async get(): Promise<Simulation[]> {
    const simulationsData = await simulationsInMemory;
    const simulations: Simulation[] = [];

    for (const simulationData of simulationsData) {
      const simulatton = new Simulation(
        simulationData.id,
        simulationData.title,
        simulationData.medicalId,
        simulationData.sceneryId,
        simulationData.historicalId,
        simulationData.reactionsIds,
        simulationData.talksIds,
        simulationData.symptomsIds
      );
      simulations.push(simulatton);
    }
    return simulations;
  }
}
