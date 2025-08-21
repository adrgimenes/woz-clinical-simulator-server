import Http from "../http/Http";
import SymptomService from "../../service/SymptomService";
import SymptomRepository from "../../domain/repository/symptom-repository";
import WebSocket from "../http/WebSocket";

export default class SymptomController {
  constructor(
    readonly http: Http,
    readonly wss: WebSocket,
    readonly symptomRepository: SymptomRepository
  ) {
    http.route(
      "get",
      "/symptoms/:symptom_id",
      async function (params: any, body: any) {
        const symptomService = new SymptomService(symptomRepository, wss);
        await symptomService.sendSymptomToUnity(params.symptom_id);
      }
    );
  }
}
