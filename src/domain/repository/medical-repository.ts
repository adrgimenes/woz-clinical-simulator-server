import Medical from "../entity/Medical";

export default interface MedicalRepository {
  findAll(): Promise<Medical[]>;
  get(medicalId: string): Promise<Medical>;
  save(name: string): Promise<string>;
}
