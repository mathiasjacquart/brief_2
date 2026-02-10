export interface Match {
  id: string;
  label: string;
  date: Date;
  opponent: string;
  scoreFinal: string;
  createdAt: Date;
}

export interface MatchParticipantDto {
  id: string;
  nom: string;
  prenom: string;
}

export interface MatchWithParticipantsDto extends Match {
  participants: MatchParticipantDto[];
}
