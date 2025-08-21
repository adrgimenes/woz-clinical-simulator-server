import Http from "../http/Http";
import MedicalRepository from "../../domain/repository/medical-repository";
import MedicalService from "../../service/MedicalService";

export default class MedicalController {
  constructor(
    readonly http: Http,
    readonly medicalRepository: MedicalRepository
  ) {
    http.route("get", "/medicals", async function (params: any, body: any) {
      const medicalService = new MedicalService(medicalRepository);
      const medicals = await medicalService.getMedicals();
      return medicals;
    });

    http.route("get", "/medicals/:id", async function (params: any, body: any) {
      const medicalService = new MedicalService(medicalRepository);
      const medicals = await medicalService.getMedical(params.id);
      return medicals;
    });

    http.route("post", "/medicals", async function (params: any, body: any) {
      const medicalService = new MedicalService(medicalRepository);
      const medicalId = await medicalService.saveMedical(body.name);
      return medicalId;
    });
  }
}
