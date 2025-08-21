export default class Historical {
  constructor(
    readonly id: string,
    readonly code: string,
    readonly title: string
  ) {
    if (title === "") throw new Error("Historical title is required");
  }
}
