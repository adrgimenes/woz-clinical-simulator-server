import Historical from "../../domain/entity/Historical";
import HistoricalRepository from "../../domain/repository/historical-repository";
import { historicalsInMemory } from "../database/historicals";

export default class HistoricalRepositoryMemory
  implements HistoricalRepository
{
  constructor() {}

  async get(idHistorical: string): Promise<Historical> {
    const historical = await historicalsInMemory.find(
      (historical) => historical.id === idHistorical
    );
    if (!historical) throw new Error("Historical not found");
    return historical;
  }

  async findAll(): Promise<Historical[]> {
    const historicalsData = await historicalsInMemory;
    const historicals: Historical[] = [];

    for (const historical of historicalsData) {
      historicals.push(
        new Historical(historical.id, historical.code, historical.title)
      );
    }
    return historicals;
  }
}
