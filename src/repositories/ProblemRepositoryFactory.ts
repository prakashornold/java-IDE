import { IProblemRepository } from './IProblemRepository';
import { ApiProblemRepository } from './ApiProblemRepository';

export class ProblemRepositoryFactory {
  static create(): IProblemRepository {
    return new ApiProblemRepository();
  }
}
