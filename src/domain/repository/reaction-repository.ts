import Reaction from "../entity/Reaction";

export default interface ReactionRepository {
  get(idTalk: string): Promise<Reaction>;
}
