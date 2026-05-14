export type ClientStatus = 'Active' | 'Inactive';

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  status: ClientStatus;
}