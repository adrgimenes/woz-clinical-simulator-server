import ReactionRepository from "../../domain/repository/reaction-repository";
import ReactionService from "../../service/ReactionService";
import Http from "../http/Http";
import WebSocket from "../http/WebSocket";

export default class ReactionController {
  constructor(
    readonly http: Http,
    readonly wss: WebSocket,
    readonly reactionRepository: ReactionRepository
  ) {
    http.route(
      "get",
      "/reactions/:reaction_id",
      async function (params: any, body: any) {
        const reactionService = new ReactionService(reactionRepository, wss);
        await reactionService.sendReactionToUnity(params.reaction_id);
      }
    );
  }
}
