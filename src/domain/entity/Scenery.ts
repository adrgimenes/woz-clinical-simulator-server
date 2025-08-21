type SceneryDetail = {
  sintomas_iniciais: string;
  queixas_atuais: string;
};

export default class Scenery {
  constructor(
    readonly id: string,
    readonly code: string,
    readonly title: string,
    readonly details: SceneryDetail
  ) {
    if (title === "") throw new Error("Sceneryt title is required");
  }
}
