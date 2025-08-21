import Medical from "../domain/entity/Medical";
import MedicalRepository from "../domain/repository/medical-repository";

export default class MedicalService {
  constructor(readonly medicalRepository: MedicalRepository) {}

  async getMedicals(): Promise<Medical[]> {
    const medical = await this.medicalRepository.findAll();
    return medical;
  }

  async getMedical(id: string): Promise<Medical> {
    const medical = await this.medicalRepository.get(id);
    if (!medical) throw new Error("Medical not found");
    return medical;
  }

  async saveMedical(name: string): Promise<{ id: string }> {
    const medical = await this.medicalRepository.save(name);
    if (!medical) throw new Error("Error on save medical");
    return { id: medical };
  }
}
