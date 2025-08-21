import MedicalController from "./infra/controller/medical-controller";
import ReactionController from "./infra/controller/reaction-controller";
import SceneryController from "./infra/controller/scenery-controller";
import SimulationController from "./infra/controller/simulation-controller";
import SymptomController from "./infra/controller/symptom-controller";
import TalkController from "./infra/controller/talk-controller";
import ExpressAdapter from "./infra/http/ExpressAdapter";
import WebSocketAdapter from "./infra/http/WebSocketAdapter";
import HistoricalRepositoryMemory from "./infra/repository/historical-repository-memory";
import MedicalRepositoryMemory from "./infra/repository/medical-repository-memory";
import ReactionRepositoryMemory from "./infra/repository/reaction-repository-memory";
import SceneryRepositoryMemory from "./infra/repository/scenery-repository-memory";
import SimulationRepositoryMemory from "./infra/repository/simulation-repository-memory";
import SymptomRepositoryMemory from "./infra/repository/symptom-repository-memory";
import TalkRepositoryMemory from "./infra/repository/talk-repository-memory";

const websocket = new WebSocketAdapter();
const http = new ExpressAdapter(websocket);

const simulationRepository = new SimulationRepositoryMemory();
const medicalRepository = new MedicalRepositoryMemory();
const sceneryRepository = new SceneryRepositoryMemory();
const historicalRepository = new HistoricalRepositoryMemory();
const talkRepository = new TalkRepositoryMemory();
const reactionRepository = new ReactionRepositoryMemory();
const symptomRepository = new SymptomRepositoryMemory();

new SimulationController(
  http,
  simulationRepository,
  medicalRepository,
  sceneryRepository,
  historicalRepository,
  talkRepository,
  reactionRepository,
  symptomRepository
);
new MedicalController(http, medicalRepository);
new SceneryController(http, sceneryRepository);
new TalkController(http, websocket, talkRepository);
new ReactionController(http, websocket, reactionRepository);
new SymptomController(http, websocket, symptomRepository);

http.listen(3000, () => {
  console.log("App listen on port 3000");
});
