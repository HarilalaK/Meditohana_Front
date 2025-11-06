import { UserRole, SidebarLink, Patient } from './types';
import { 
    DashboardIcon, 
    UsersIcon, 
    HeartPulseIcon, 
    BarChartIcon, 
    BuildingIcon, 
    SettingsIcon, 
    MapPinIcon,
    ClipboardListIcon,
    BeakerIcon,
    CalendarIcon,
    ChatBubbleLeftRightIcon
} from './components/icons';

export const SIDEBAR_LINKS: Record<UserRole, SidebarLink[]> = {
  [UserRole.Medecin]: [
    { name: 'Tableau de bord', icon: DashboardIcon },
    { name: 'Mes patients', icon: UsersIcon },
    { name: 'Consultations', icon: HeartPulseIcon },
    { name: 'Ordonnances', icon: ClipboardListIcon },
    { name: 'Analyses', icon: BeakerIcon },
    { name: 'Rendez-vous', icon: CalendarIcon },
    { name: 'Statistiques', icon: BarChartIcon },
    { name: 'Carte patients', icon: MapPinIcon },
    { name: 'Messages', icon: ChatBubbleLeftRightIcon },
    { name: 'Paramètres', icon: SettingsIcon },
  ],
  [UserRole.Hopital]: [
    { name: 'Dashboard Hôpital', icon: DashboardIcon },
    { name: 'Personnel Médical', icon: UsersIcon },
    { name: 'Patients', icon: UsersIcon },
    { name: 'Statistiques', icon: BarChartIcon },
    { name: 'Localisation', icon: MapPinIcon },
  ],
  [UserRole.Admin]: [
    { name: 'Dashboard National', icon: DashboardIcon },
    { name: 'Gestion Hôpitaux', icon: BuildingIcon },
    { name: 'Création Cartes', icon: UsersIcon },
    { name: 'Audit & Logs', icon: SettingsIcon },
    { name: 'Carte Nationale', icon: MapPinIcon },
  ],
};

export const USERS: Record<UserRole, { name: string; role: UserRole }> = {
    [UserRole.Medecin]: { name: 'Dr. Koto', role: UserRole.Medecin },
    [UserRole.Hopital]: { name: 'HJRA Ampefiloha', role: UserRole.Hopital },
    [UserRole.Admin]: { name: 'Admin National', role: UserRole.Admin },
};

export const MOCK_PATIENTS: Patient[] = [
    { id: 1, name: 'Rabe Jean', age: 45, lastVisit: '2024-07-15', mainCondition: 'Hypertension', avatarUrl: `https://i.pravatar.cc/150?u=rabejean` },
    { id: 2, name: 'Rakoto Fara', age: 32, lastVisit: '2024-07-12', mainCondition: 'Diabète de type 2', avatarUrl: `https://i.pravatar.cc/150?u=rakotofara` },
    { id: 3, name: 'Andria Lova', age: 28, lastVisit: '2024-07-10', mainCondition: 'Asthme', avatarUrl: `https://i.pravatar.cc/150?u=andrialova` },
    { id: 4, name: 'Rasoa Kanto', age: 67, lastVisit: '2024-07-09', mainCondition: 'Arthrose', avatarUrl: `https://i.pravatar.cc/150?u=rasoakanto` },
    { id: 5, name: 'Lita Mamy', age: 51, lastVisit: '2024-07-05', mainCondition: 'Cholestérol élevé', avatarUrl: `https://i.pravatar.cc/150?u=litamamy` },
    { id: 6, name: 'Soa Harena', age: 19, lastVisit: '2024-07-02', mainCondition: 'Anémie', avatarUrl: `https://i.pravatar.cc/150?u=soaharena` },
];