export enum ENUM_MEMBER_ROLE {
  PLAYER = 'player',
  COACH = 'coach',
  CONTRIBUTOR = 'contributor',
}

export interface Member {
  id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  createdAt: Date;
  role: ENUM_MEMBER_ROLE;
}
