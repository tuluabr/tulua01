
export enum DNSStatus {
  ACTIVE = 'ACTIVE',
  EXPIRING_SOON = 'EXPIRING_SOON',
  EXPIRED = 'EXPIRED'
}

export interface DNSHost {
  id: string;
  hostname: string;
  targetIp: string;
  createdAt: number;
  expiresAt: number;
  lastRefreshed: number;
  notes?: string;
}

export interface UserAccount {
  email: string;
  status: 'connected' | 'disconnected';
}
