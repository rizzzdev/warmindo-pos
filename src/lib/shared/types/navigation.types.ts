import type { AppUserRole } from './common.types';

export interface NavLinkItem {
  type: 'link';
  id: string;
  path: string;
  icon: string;
  label: string;
}

export interface NavHeaderItem {
  type: 'header';
  label: string;
}

export interface NavRoleSwitchItem {
  type: 'role_switch';
  targetRole: AppUserRole;
  icon: string;
  label: string;
  path: string;
}

export type NavItem = NavLinkItem | NavHeaderItem | NavRoleSwitchItem;

export interface TabMetadata {
  title: string;
  subtitle: string;
}
