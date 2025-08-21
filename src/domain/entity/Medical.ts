export default class Medical {
  constructor(readonly id: string, readonly name: string) {
    if (name === "") throw new Error("Medical name is required");
  }
}
