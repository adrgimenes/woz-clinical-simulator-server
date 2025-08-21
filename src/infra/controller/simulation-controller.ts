import SimulationRepository from "../../domain/repository/simulation-repository";
import Http from "../http/Http";
import SimulationService from "../../service/SimulationService";
import MedicalRepository from "../../domain/repository/medical-repository";
import SceneryRepository from "../../domain/repository/scenery-repository";
import HistoricalRepository from "../../domain/repository/historical-repository";
import TalkRepository from "../../domain/repository/talk-repository";
import ReactionRepository from "../../domain/repository/reaction-repository";
import SymptomRepository from "../../domain/repository/symptom-repository";

export default class SimulationController {
  constructor(
    readonly http: Http,
    readonly simulationRepository: SimulationRepository,
    readonly medicalRepository: MedicalRepository,
    readonly sceneryRepository: SceneryRepository,
    readonly historicalRepository: HistoricalRepository,
    readonly talkRepository: TalkRepository,
    readonly reactionRepository: ReactionRepository,
    readonly symptomRepository: SymptomRepository
  ) {
    http.route("get", "/simulations", async function (params: any, body: any) {
      const simulationService = new SimulationService(
        simulationRepository,
        medicalRepository,
        sceneryRepository,
        historicalRepository,
        talkRepository,
        reactionRepository,
        symptomRepository
      );
      const simulations = await simulationService.getSimulations();
      return simulations;
    });
    http.route(
      "get",
      "/simulations/:id",
      async function (params: any, body: any) {
        const simulationService = new SimulationService(
          simulationRepository,
          medicalRepository,
          sceneryRepository,
          historicalRepository,
          talkRepository,
          reactionRepository,
          symptomRepository
        );
        const simulations = await simulationService.findSimulation(params.id);
        return simulations;
      }
    );
  }
}
