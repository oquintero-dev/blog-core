import { InMemoryViewsCounter } from '../../src/views/in-memory-views-counter.ts';
import { viewsCounterContract } from './views-counter.contract.ts';

viewsCounterContract('InMemoryViewsCounter', () => new InMemoryViewsCounter());
