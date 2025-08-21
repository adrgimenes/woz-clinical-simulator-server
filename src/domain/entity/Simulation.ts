export default class Simulation {
  constructor(
    readonly id: string,
    readonly title: string,
    readonly medicalId: string,
    readonly sceneryId: string,
    readonly historicalId: string,
    readonly reactions_id: string[],
    readonly talks_id: string[],
    readonly symptoms_id: string[]
  ) {
    if (medicalId === "") throw new Error("Medical is required");
  }
}
