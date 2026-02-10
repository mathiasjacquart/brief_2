import {
  Entity,
  PrimaryColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';
import { ENUM_MEMBER_ROLE } from '../interfaces/members.interface';

@Entity('member')
export class MemberEntity {
  @PrimaryColumn('varchar', { length: 36 })
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ name: 'first_name' })
  firstName: string;

  @Column({ name: 'last_name' })
  lastName: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ type: 'varchar', length: 20, default: ENUM_MEMBER_ROLE.PLAYER })
  role: ENUM_MEMBER_ROLE;
}
