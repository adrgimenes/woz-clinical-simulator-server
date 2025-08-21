import ReactionRepository from "../domain/repository/reaction-repository";
import WebSocket from "../infra/http/WebSocket";

export default class ReactionService {
  constructor(
    readonly reactionRepository: ReactionRepository,
    readonly wss: WebSocket
  ) {}

  async sendReactionToUnity(id: string): Promise<void> {
    const reaction = await this.reactionRepository.get(id);
    this.wss.send(reaction.unity_code);
  }
}
