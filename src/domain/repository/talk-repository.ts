import Talk from "../entity/Talk";

export default interface TalkRepository {
  getTalkNodes(talkId: string, simulationId: string): Promise<Talk[]>;
  getGenericTalks(): Promise<Talk[]>;
  get(idTalk: string): Promise<Talk>;
  getByType(
    type: "POSITIVE" | "NEGATIVE" | "NEUTRAL" | "QUESTION"
  ): Promise<Talk[]>;
  getTalkResponse(id: string): Promise<string>;
}
