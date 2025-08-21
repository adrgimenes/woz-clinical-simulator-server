import Http from "../http/Http";
import SceneryRepository from "../../domain/repository/scenery-repository";
import SceneryService from "../../service/SceneryService";

export default class SceneryController {
  constructor(
    readonly http: Http,
    readonly sceneryRepository: SceneryRepository
  ) {
    http.route("get", "/sceneries", async function (params: any, body: any) {
      const sceneryService = new SceneryService(sceneryRepository);
      const sceneries = await sceneryService.getSceneries();
      return sceneries;
    });
    http.route(
      "get",
      "/sceneries/:id",
      async function (params: any, body: any) {
        const sceneryService = new SceneryService(sceneryRepository);
        const scenerie = await sceneryService.findScenery(params.id);
        return scenerie;
      }
    );
  }
}
