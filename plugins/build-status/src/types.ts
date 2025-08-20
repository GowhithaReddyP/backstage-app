export type BuildStatus = {
  id: string;
  name: string;
  system: string;
  status: 'success' | 'failed' | 'running' | 'warning';
  branch: string;
  startTime: string;
  duration: number;
  url: string;
};