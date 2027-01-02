import { InMemoryCommentsRepository } from '../../src/comments/in-memory-comments-repository.ts';
import { commentsRepositoryContract } from './comments-repository.contract.ts';

commentsRepositoryContract('InMemoryCommentsRepository', () => new InMemoryCommentsRepository());
