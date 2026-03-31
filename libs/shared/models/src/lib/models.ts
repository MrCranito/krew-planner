export interface KrewMember {
  id: string;
  name: string;
  role: string;
  email: string;
}

export interface KrewPlan {
  id: string;
  title: string;
  date: string;
  members: KrewMember[];
}
