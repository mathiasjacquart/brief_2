import { Entity, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';
import { MemberEntity } from '../../members/entities/member.entity';
import { MatchEntity } from './match.entity';

@Entity('match_registration')
export class MatchRegistration {
  @PrimaryColumn({ name: 'member_id', type: 'varchar', length: 36 })
  memberId: string;

  @PrimaryColumn({ name: 'match_id', type: 'varchar', length: 36 })
  matchId: string;

  @ManyToOne(() => MemberEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'member_id' })
  member: MemberEntity;

  @ManyToOne(() => MatchEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'match_id' })
  match: MatchEntity;
}
