import Scenery from "../entity/Scenery";

export default interface SceneryRepository {
  findAll(): Promise<Scenery[]>;
  get(idScenery: string): Promise<Scenery>;
}
