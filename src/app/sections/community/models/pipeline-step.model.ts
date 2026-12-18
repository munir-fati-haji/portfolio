export interface PipelineStep {
  title: string;
  detail: string;
  /** Set when the step deploys to one of ECAP's GitHub environments. */
  environment?: string;
}
