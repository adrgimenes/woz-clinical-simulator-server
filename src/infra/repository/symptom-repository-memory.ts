import Symptom from "../../domain/entity/Symptom";
import SymptomRepository from "../../domain/repository/symptom-repository";
import { symptomsInMemory } from "../database/symptoms";

export default class SymptomRepositoryMemory implements SymptomRepository {
  constructor() {}

  async get(id_symptom: string): Promise<Symptom> {
    const symptom = await symptomsInMemory.find(
      (symptom) => symptom.id === id_symptom
    );
    if (!symptom) throw new Error("Symptom not found");
    return symptom;
  }
}
