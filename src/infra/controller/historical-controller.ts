import Http from "../http/Http";
import HistoricalRepository from "../../domain/repository/historical-repository";
import HistoricalService from "../../service/HistoricalService";

export default class HistoricalController {
  constructor(
    readonly http: Http,
    readonly historicalRepository: HistoricalRepository
  ) {
    http.route("get", "/historicals", async function (params: any, body: any) {
      const historicalService = new HistoricalService(historicalRepository);
      const historicals = await historicalService.getHistoricals();
      return historicals;
    });
  }
}
