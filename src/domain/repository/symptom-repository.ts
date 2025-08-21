import Symptom from "../entity/Symptom";

export default interface SymptomRepository {
  get(idSymptom: string): Promise<Symptom>;
}
