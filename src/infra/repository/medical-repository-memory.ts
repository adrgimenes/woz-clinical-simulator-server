import Medical from "../../domain/entity/Medical";
import MedicalRepository from "../../domain/repository/medical-repository";
import { medicalsInMemory } from "../database/medicals";

export default class MedicalRepositoryMemory implements MedicalRepository {
  constructor() {}

  async get(idMedical: string): Promise<Medical> {
    const medical = await medicalsInMemory.find(
      (medical) => medical.id === idMedical
    );
    if (!medical) throw new Error("Medical not found");
    return medical;
  }
  async save(name: string): Promise<string> {
    const id = `medical-id-${medicalsInMemory.length + 1}`;
    const medical = new Medical(id, name);
    medicalsInMemory.push(medical);
    return id;
  }

  async findAll(): Promise<Medical[]> {
    const medicalsData = await medicalsInMemory;
    const medicals: Medical[] = [];

    for (const medicalData of medicalsData) {
      const medical = new Medical(medicalData.id, medicalData.name);
      medicals.push(medical);
    }
    return medicals;
  }
}
