import Scenery from "../domain/entity/Scenery";
import SceneryRepository from "../domain/repository/scenery-repository";

type getSceneriesResponse = Scenery[];
type findSceneryResponse = Scenery;

export default class SceneryService {
  constructor(readonly sceneryRepository: SceneryRepository) {}

  async getSceneries(): Promise<getSceneriesResponse> {
    const sceneries = await this.sceneryRepository.findAll();
    return sceneries;
  }

  async findScenery(id: string): Promise<findSceneryResponse> {
    const scenery = await this.sceneryRepository.get(id);
    return scenery;
  }
}
