import Simulation from "../entity/Simulation";

export default interface SimulationRepository {
  get(): Promise<Simulation[]>;
  find(idSimulation: string): Promise<Simulation>;
  save(simulation: Simulation): Promise<string>;
}
