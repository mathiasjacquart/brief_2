import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MemberEntity } from './entities/member.entity';
import { Member, ENUM_MEMBER_ROLE } from './interfaces/members.interface';
import * as bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class MembersService {
  constructor(
    @InjectRepository(MemberEntity)
    private readonly memberRepository: Repository<MemberEntity>,
  ) {}

  async create(
    email: string,
    password: string,
    role: ENUM_MEMBER_ROLE,
    firstName: string,
    lastName: string,
  ): Promise<Member> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const entity = this.memberRepository.create({
      id: uuidv4(),
      email,
      password: hashedPassword,
      firstName,
      lastName,
      role,
    });
    const saved = await this.memberRepository.save(entity);
    return this.toMember(saved);
  }

  async findById(id: string): Promise<Member | null> {
    const entity = await this.memberRepository.findOne({ where: { id } });
    return entity ? this.toMember(entity) : null;
  }

  async findByEmail(email: string): Promise<Member | null> {
    const entity = await this.memberRepository.findOne({ where: { email } });
    return entity ? this.toMember(entity) : null;
  }

  async findAll(): Promise<Member[]> {
    const entities = await this.memberRepository.find({
      order: { createdAt: 'ASC' },
    });
    return entities.map((e) => this.toMember(e));
  }

  private toMember(entity: MemberEntity): Member {
    return {
      id: entity.id,
      email: entity.email,
      password: entity.password,
      firstName: entity.firstName,
      lastName: entity.lastName,
      createdAt: entity.createdAt,
      role: entity.role,
    };
  }
}
