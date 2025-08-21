import Historical from "../entity/Historical";

export default interface HistoricalRepository {
  findAll(): Promise<Historical[]>;
  get(idHistorical: string): Promise<Historical>;
}
