import Historical from "../domain/entity/Historical";
import HistoricalRepository from "../domain/repository/historical-repository";

type getHistoricalResponse = Historical[];

export default class HistoricalService {
  constructor(readonly historicalRepository: HistoricalRepository) {}

  async getHistoricals(): Promise<getHistoricalResponse> {
    const historicals = await this.historicalRepository.findAll();
    return historicals;
  }
}
