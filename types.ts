// FIX: Import React to resolve 'React' namespace error for ComponentType.
import React from 'react';

export enum UserRole {
  Medecin = 'medecin',
  Hopital = 'hopital',
  Admin = 'admin',
}

export interface User {
  name: string;
  role: UserRole;
}

export interface Patient {
  id: number;
  name: string;
  age: number;
  lastVisit: string;
  mainCondition: string;
  avatarUrl: string;
}

export interface MedicalCenter {
  title: string;
  uri: string;
}

export interface GroundingChunk {
  maps: MedicalCenter;
}

export interface SidebarLink {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}