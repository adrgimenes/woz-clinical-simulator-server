import Reaction from "../domain/entity/Reaction";
import Symptom from "../domain/entity/Symptom";
import Talk from "../domain/entity/Talk";
import HistoricalRepository from "../domain/repository/historical-repository";
import MedicalRepository from "../domain/repository/medical-repository";
import ReactionRepository from "../domain/repository/reaction-repository";
import SceneryRepository from "../domain/repository/scenery-repository";
import SimulationRepository from "../domain/repository/simulation-repository";
import SymptomRepository from "../domain/repository/symptom-repository";
import TalkRepository from "../domain/repository/talk-repository";

type getSimulationResponse = {
  id: string;
  title: string;
  medical: {
    name: string;
  };
  scenery: {
    code: string;
    title: string;
  };
  historical: {
    code: string;
    title: string;
  };
  talks: Talk[];
  reactions: Reaction[];
  symptoms: Symptom[];
};

export default class SimulationService {
  constructor(
    readonly simulationRepository: SimulationRepository,
    readonly medicalRepository: MedicalRepository,
    readonly sceneryRepository: SceneryRepository,
    readonly historicalRepository: HistoricalRepository,
    readonly talkRepository: TalkRepository,
    readonly reactionRepository: ReactionRepository,
    readonly symptomRepository: SymptomRepository
  ) {}

  async getSimulations(): Promise<getSimulationResponse[]> {
    const simulations = await this.simulationRepository.get();
    const output: getSimulationResponse[] = [];
    for (const simulation of simulations) {
      const medical = await this.medicalRepository.get(simulation.medicalId);
      const scenery = await this.sceneryRepository.get(simulation.sceneryId);
      const talks: Talk[] = [];
      simulation.talks_id.map(async (talk_id) => {
        const { id, title, description, unity_code, type } =
          await this.talkRepository.get(talk_id);
        talks.push(new Talk(id, title, description, unity_code, type));
      });
      const reactions: Reaction[] = [];
      simulation.reactions_id.map(async (reaction_id) => {
        const { id, title, description, unity_code } =
          await this.reactionRepository.get(reaction_id);
        reactions.push(new Reaction(id, title, description, unity_code));
      });
      const symptoms: Symptom[] = [];
      simulation.symptoms_id.map(async (symptom_id) => {
        const { id, title, unity_code, description } =
          await this.symptomRepository.get(symptom_id);
        symptoms.push(new Symptom(id, title, unity_code, description));
      });
      const historical = await this.historicalRepository.get(
        simulation.historicalId
      );
      output.push({
        id: simulation.id,
        title: simulation.title,
        medical: {
          name: medical.name,
        },
        scenery: {
          code: scenery.code,
          title: scenery.title,
        },
        historical: {
          code: historical.code,
          title: historical.title,
        },
        talks,
        reactions,
        symptoms,
      });
    }
    return output;
  }

  async findSimulation(id: string): Promise<getSimulationResponse> {
    const simulation = await this.simulationRepository.find(id);

    const medical = await this.medicalRepository.get(simulation.medicalId);
    const scenery = await this.sceneryRepository.get(simulation.sceneryId);
    const talks: Talk[] = [];
    simulation.talks_id.map(async (talk_id) => {
      const { id, title, description, unity_code, type } =
        await this.talkRepository.get(talk_id);
      talks.push(new Talk(id, title, description, unity_code, type));
    });
    const reactions: Reaction[] = [];
    simulation.reactions_id.map(async (reaction_id) => {
      const { id, title, description, unity_code } =
        await this.reactionRepository.get(reaction_id);
      reactions.push(new Reaction(id, title, description, unity_code));
    });
    const symptoms: Symptom[] = [];
    simulation.symptoms_id.map(async (symptom_id) => {
      const { id, title, unity_code, description } =
        await this.symptomRepository.get(symptom_id);
      symptoms.push(new Symptom(id, title, unity_code, description));
    });
    const historical = await this.historicalRepository.get(
      simulation.historicalId
    );

    return {
      id: simulation.id,
      title: simulation.title,
      medical: {
        name: medical.name,
      },
      scenery: {
        code: scenery.code,
        title: scenery.title,
      },
      historical: {
        code: historical.code,
        title: historical.title,
      },
      talks,
      reactions,
      symptoms,
    };
  }
}
