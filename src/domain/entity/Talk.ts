export default class Talk<T = any> {
  constructor(
    readonly id: string,
    readonly title: string,
    readonly description: string,
    readonly unity_code: string,
    readonly type: ("POSITIVE" | "NEGATIVE" | "QUESTION" | "GENERIC") | T
  ) {}
}
