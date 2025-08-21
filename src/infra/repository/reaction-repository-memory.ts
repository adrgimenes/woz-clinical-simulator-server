import Reaction from "../../domain/entity/Reaction";
import ReactionRepository from "../../domain/repository/reaction-repository";
import { reactionsInMemory } from "../database/reactions";

export default class ReactionRepositoryMemory implements ReactionRepository {
  constructor() {}

  async get(id_reaction: string): Promise<Reaction> {
    const reaction = await reactionsInMemory.find(
      (reaction) => reaction.id === id_reaction
    );
    if (!reaction) throw new Error("Reaction not found");
    return reaction;
  }
}
