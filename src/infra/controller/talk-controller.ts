import Http from "../http/Http";
import TalkRepository from "../../domain/repository/talk-repository";
import TalkService from "../../service/TalkService";
import WebSocket from "../http/WebSocket";

export default class TalkController {
  constructor(
    readonly http: Http,
    readonly ws: WebSocket,
    readonly talkRepository: TalkRepository
  ) {
    http.route("get", "/talks/", async function (params: any, body: any) {
      const talkService = new TalkService(talkRepository, ws);
      return await talkService.getGenericTalks();
    });

    http.route(
      "get",
      "/talks/latest/:talkId/:simulationId",
      async function (params: any, body: any) {
        const talkService = new TalkService(talkRepository, ws);
        const talkId = params.talkId;
        const simulationId = params.simulationId;
        if (!talkId || !simulationId) throw new Error("Talk ID is required");
        return await talkService.getLatestList(talkId, simulationId);
      }
    );

    http.route(
      "get",
      "/talks/positive",
      async function (params: any, body: any) {
        const talkService = new TalkService(talkRepository, ws);
        return await talkService.getByType("POSITIVE");
      }
    );

    http.route(
      "get",
      "/talks/negative",
      async function (params: any, body: any) {
        const talkService = new TalkService(talkRepository, ws);
        return await talkService.getByType("NEGATIVE");
      }
    );

    http.route(
      "get",
      "/talks/question",
      async function (params: any, body: any) {
        const talkService = new TalkService(talkRepository, ws);
        return await talkService.getByType("QUESTION");
      }
    );

    http.route(
      "get",
      "/talks/neutral",
      async function (params: any, body: any) {
        const talkService = new TalkService(talkRepository, ws);
        return await talkService.getByType("NEUTRAL");
      }
    );

    http.route(
      "get",
      "/talks/:talk_id",
      async function (params: any, body: any) {
        const talkService = new TalkService(talkRepository, ws);
        await talkService.sendTalkToUnity(params.talk_id);
      }
    );

    http.route(
      "get",
      "/talks/response/:talk_id",
      async function (params: any, body: any) {
        const talkService = new TalkService(talkRepository, ws);
        const talkResponse = await talkService.getTalkResponse(params.talk_id);
        return { response: talkResponse };
      }
    );
  }
}
