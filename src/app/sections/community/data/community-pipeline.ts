import { PipelineStep } from '../models/pipeline-step.model';

// Mirrors ECAP's GitHub workflows and its four GitHub environments.
export const COMMUNITY_PIPELINE: PipelineStep[] = [
  { title: 'Issue', detail: 'Planned on GitHub Projects' },
  { title: 'Pull request', detail: 'One task, one branch' },
  { title: 'Checks', detail: 'Format, lint, tests, build' },
  { title: 'Preview', detail: 'Its own dev-<PR> site for every pull request', environment: 'development' },
  { title: 'Development', detail: 'Merged to develop, live on dev.uecap.pl', environment: 'development' },
  { title: 'Test', detail: 'Dependency audit, then test.uecap.pl', environment: 'test' },
  { title: 'Production', detail: 'Approved by hand, released to uecap.pl', environment: 'production' },
];
