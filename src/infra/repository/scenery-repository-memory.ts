import Scenery from "../../domain/entity/Scenery";
import SceneryRepository from "../../domain/repository/scenery-repository";
import { sceneriesInMemory } from "../database/sceneries";

export default class SceneryRepositoryMemory implements SceneryRepository {
  constructor() {}

  async get(idScenery: string): Promise<Scenery> {
    const scenery = await sceneriesInMemory.find(
      (scenery) => scenery.id === idScenery
    );
    if (!scenery) throw new Error("Scenery not found");
    return new Scenery(scenery.id, scenery.code, scenery.title, {
      queixas_atuais: scenery.queixas_atuais,
      sintomas_iniciais: scenery.sintomas_iniciais,
    });
  }

  async findAll(): Promise<Scenery[]> {
    const sceneriesData = await sceneriesInMemory;
    const sceneries: Scenery[] = [];

    for (const scenery of sceneriesData) {
      sceneries.push(
        new Scenery(scenery.id, scenery.code, scenery.title, {
          queixas_atuais: scenery.queixas_atuais,
          sintomas_iniciais: scenery.sintomas_iniciais,
        })
      );
    }
    return sceneries;
  }
}
