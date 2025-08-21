import SymptomRepository from "../domain/repository/symptom-repository";
import WebSocket from "../infra/http/WebSocket";

export default class SymptomService {
  constructor(
    readonly symptomRepository: SymptomRepository,
    readonly wss: WebSocket
  ) {}

  async sendSymptomToUnity(id: string): Promise<void> {
    const symptom = await this.symptomRepository.get(id);
    if (!symptom) {
      throw new Error("Symptom not found");
    }
    this.wss.send(symptom.unity_code);
  }
}
