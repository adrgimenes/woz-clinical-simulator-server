import Talk from "../domain/entity/Talk";
import TalkRepository from "../domain/repository/talk-repository";
import WebSocket from "../infra/http/WebSocket";

export default class TalkService {
  constructor(
    readonly talkRepository: TalkRepository,
    readonly wss: WebSocket
  ) {}

  async sendTalkToUnity(id: string): Promise<void> {
    const talk = await this.talkRepository.get(id);

    if (!talk) {
      throw new Error("Talk not found");
    }
    await this.wss.send(talk.unity_code);
  }

  async getGenericTalks(): Promise<Talk[]> {
    const genericTalks = await this.talkRepository.getGenericTalks();
    if (!genericTalks) {
      throw new Error("No generic talks found");
    }
    return genericTalks;
  }

  async getLatestList(talkId: string, simulationId: string): Promise<Talk[]> {
    const talks = await this.talkRepository.getTalkNodes(talkId, simulationId);
    return talks;
  }

  async getByType(
    type: "POSITIVE" | "NEGATIVE" | "NEUTRAL" | "QUESTION"
  ): Promise<Talk[]> {
    const talks = await this.talkRepository.getByType(type);
    return talks;
  }

  async getTalkResponse(id: string): Promise<string> {
    const talkResponse = await this.talkRepository.getTalkResponse(id);
    return talkResponse;
  }
}
