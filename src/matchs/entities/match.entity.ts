import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';
import { v4 as uuidv4 } from 'uuid';

@Entity('match')
export class MatchEntity {
  @PrimaryColumn('varchar', { length: 36 })
  id: string;

  @Column()
  label: string;

  @Column('datetime')
  date: Date;

  @Column({ default: '' })
  opponent: string;

  @Column({ name: 'score_final', type: 'varchar', length: 20, default: '' })
  scoreFinal: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  static create(
    label: string,
    date: Date,
    opponent: string,
    scoreFinal?: string,
  ): MatchEntity {
    const m = new MatchEntity();
    m.id = uuidv4();
    m.label = label;
    m.date = date;
    m.opponent = opponent ?? '';
    m.scoreFinal = scoreFinal ?? '';
    return m;
  }
}
