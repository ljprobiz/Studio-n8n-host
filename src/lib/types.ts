export type InstanceStatus = 'Running' | 'Stopped' | 'Error';

export interface Instance {
  id: string;
  name: string;
  subdomain: string;
  url: string;
  status: InstanceStatus;
  createdAt: string;
}
