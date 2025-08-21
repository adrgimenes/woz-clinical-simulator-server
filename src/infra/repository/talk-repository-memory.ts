import Talk from "../../domain/entity/Talk";
import TalkRepository from "../../domain/repository/talk-repository";
import {
  talksInMemory,
  genericTalksInMemory,
  talkResponses,
} from "../database/talks";

type TalkNode = { simulationId: string; nodes: Nodes[] };
type Nodes = { id: string; next: string[] };

export default class TalkRepositoryMemory implements TalkRepository {
  talksNodes: TalkNode[] = [];

  constructor() {
    this.talksNodes = [
      {
        simulationId: "simulation-id-1",
        nodes: [
          { id: "talk-id-37", next: ["talk-id-05"] },
          { id: "talk-id-05", next: ["talk-id-39", "talk-id-01"] },
          { id: "talk-id-01", next: ["talk-id-02"] },
          { id: "talk-id-02", next: ["talk-id-04"] },
          { id: "talk-id-04", next: ["talk-id-13"] },
          { id: "talk-id-13", next: ["talk-id-10"] },

          { id: "talk-id-39", next: ["talk-id-40"] },
          { id: "talk-id-40", next: ["talk-id-43"] },
          { id: "talk-id-43", next: ["talk-id-44"] },
          { id: "talk-id-44", next: ["talk-id-45"] },
          { id: "talk-id-45", next: ["talk-id-46", "talk-id-47"] },
          { id: "talk-id-46", next: ["talk-id-10"] },
          { id: "talk-id-47", next: ["talk-id-48"] },
          { id: "talk-id-48", next: ["talk-id-10"] },

          { id: "talk-id-10", next: ["talk-id-21", "talk-id-14"] },
          { id: "talk-id-21", next: ["talk-id-49"] },
          { id: "talk-id-49", next: ["talk-id-15"] },
          { id: "talk-id-14", next: ["talk-id-15"] },
          { id: "talk-id-15", next: ["talk-id-22", "talk-id-50"] },
          { id: "talk-id-22", next: ["talk-id-50"] },
          { id: "talk-id-50", next: [] },
        ],
      },
      {
        simulationId: "simulation-id-2",
        nodes: [
          { id: "talk-id-37", next: ["talk-id-51"] },
          { id: "talk-id-51", next: ["talk-id-52"] },
          { id: "talk-id-52", next: ["talk-id-53", "talk-id-54"] },
          { id: "talk-id-53", next: ["talk-id-54", "talk-id-55"] },
          { id: "talk-id-54", next: ["talk-id-55"] },
          { id: "talk-id-55", next: ["talk-id-56"] },
          { id: "talk-id-56", next: ["talk-id-57"] },
          { id: "talk-id-57", next: ["talk-id-58"] },
          { id: "talk-id-58", next: ["talk-id-50"] },
          { id: "talk-id-50", next: [] },
        ],
      },
    ];
  }

  async get(id_talk: string): Promise<Talk> {
    const talk = await talksInMemory.find((talk) => talk.id === id_talk);
    if (!talk) {
      const genericTalk = await this.getGenericTalk(id_talk);
      if (!genericTalk) throw new Error("Talk not found");
      return genericTalk;
    }
    return talk;
  }

  async getGenericTalk(id_talk: string): Promise<Talk> {
    const talk = await genericTalksInMemory.find((talk) => talk.id === id_talk);
    if (!talk) throw new Error("Talk not found");
    return talk;
  }

  async getGenericTalks(): Promise<Talk[]> {
    return genericTalksInMemory;
  }

  async getTalkNodes(talkId: string, simulationId: string): Promise<Talk[]> {
    const talkNodesFromSimulation = this.talksNodes.find(
      (talk) => talk.simulationId === simulationId
    );
    if (!talkNodesFromSimulation) throw new Error("simulationId not found");
    const talkNodes = talkNodesFromSimulation.nodes.filter(
      (talk) => talk.id === talkId
    );
    if (talkNodes.length === 0) throw new Error("No talk nodes found");
    const talks: Talk[] = [];
    for (const talkNode of talkNodes) {
      for (const nextId of talkNode.next) {
        const nextTalk = await this.get(nextId);
        talks.push(nextTalk);
      }
    }
    return talks;
  }

  async getByType(
    type: "POSITIVE" | "NEGATIVE" | "NEUTRAL" | "QUESTION"
  ): Promise<Talk[]> {
    const talks = genericTalksInMemory.filter((talk) => talk.type === type);
    if (talks.length === 0) throw new Error("No talks found for this type");
    return talks;
  }

  async getTalkResponse(id: string): Promise<string> {
    const talkResponse = talkResponses.find(
      (talk: { talkId: string; response: string }) => talk.talkId === id
    );
    if (!talkResponse) return "Entendi...";
    return talkResponse.response;
  }
}
