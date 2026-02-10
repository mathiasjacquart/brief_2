import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { MatchEntity } from './entities/match.entity';
import { MatchRegistration } from './entities/match-registration.entity';
import { MemberEntity } from '../members/entities/member.entity';
import {
  Match,
  MatchWithParticipantsDto,
  MatchParticipantDto,
} from './interfaces/match.interface';
import { UpdateMatchDto } from './dto/update-match.dto';

@Injectable()
export class MatchsService {
  constructor(
    @InjectRepository(MatchEntity)
    private readonly matchRepository: Repository<MatchEntity>,
    @InjectRepository(MatchRegistration)
    private readonly registrationRepository: Repository<MatchRegistration>,
    @InjectRepository(MemberEntity)
    private readonly memberRepository: Repository<MemberEntity>,
  ) {}

  private sameDay(d1: Date, d2: Date): boolean {
    const a = new Date(d1);
    const b = new Date(d2);
    return (
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate()
    );
  }

  async createMatch(
    label: string,
    date: Date,
    opponent: string,
    scoreFinal?: string,
  ): Promise<Match> {
    const existing = await this.matchRepository.find({ where: {} });
    const matchDay = new Date(date);
    const hasSameDay = existing.some((m) =>
      this.sameDay(m.date, matchDay),
    );
    if (hasSameDay) {
      throw new BadRequestException(
        'Il ne peut pas y avoir deux matchs le même jour',
      );
    }
    const entity = MatchEntity.create(label, date, opponent, scoreFinal);
    const saved = await this.matchRepository.save(entity);
    return this.toMatch(saved);
  }

  async updateMatch(
    id: string,
    dto: UpdateMatchDto,
  ): Promise<Match> {
    const entity = await this.matchRepository.findOne({ where: { id } });
    if (!entity) {
      throw new NotFoundException('Match non trouvé');
    }
    if (dto.scoreFinal !== undefined) entity.scoreFinal = dto.scoreFinal;
    if (dto.opponent !== undefined) entity.opponent = dto.opponent;
    const saved = await this.matchRepository.save(entity);
    return this.toMatch(saved);
  }

  async findAllMatches(): Promise<Match[]> {
    const entities = await this.matchRepository.find({
      order: { date: 'ASC' },
    });
    return entities.map((e) => this.toMatch(e));
  }

  async findAllWithParticipants(): Promise<MatchWithParticipantsDto[]> {
    const entities = await this.matchRepository.find({
      order: { date: 'ASC' },
    });
    const result: MatchWithParticipantsDto[] = [];
    for (const e of entities) {
      const participants = await this.getParticipantsForMatch(e.id);
      result.push({
        ...this.toMatch(e),
        participants,
      });
    }
    return result;
  }

  async findMatchById(id: string): Promise<Match | null> {
    const entity = await this.matchRepository.findOne({ where: { id } });
    return entity ? this.toMatch(entity) : null;
  }

  async findOneWithParticipants(id: string): Promise<MatchWithParticipantsDto> {
    const entity = await this.matchRepository.findOne({ where: { id } });
    if (!entity) {
      throw new NotFoundException('Match non trouvé');
    }
    const participants = await this.getParticipantsForMatch(id);
    return {
      ...this.toMatch(entity),
      participants,
    };
  }

  private async getParticipantsForMatch(
    matchId: string,
  ): Promise<MatchParticipantDto[]> {
    const regs = await this.registrationRepository.find({
      where: { matchId },
      relations: ['member'],
    });
    return regs.map((r) => ({
      id: r.member.id,
      nom: r.member.lastName,
      prenom: r.member.firstName,
    }));
  }

  getMatchIdsForMember(memberId: string): Promise<string[]> {
    return this.registrationRepository
      .find({ where: { memberId }, select: ['matchId'] })
      .then((regs) => regs.map((r) => r.matchId));
  }

  async getMatchesForMember(memberId: string): Promise<Match[]> {
    const regs = await this.registrationRepository.find({
      where: { memberId },
      select: ['matchId'],
    });
    const matchIds = regs.map((r) => r.matchId);
    if (matchIds.length === 0) return [];
    const entities = await this.matchRepository.find({
      where: { id: In(matchIds) },
    });
    return entities.map((e) => this.toMatch(e));
  }

  async registerToMatch(memberId: string, matchId: string): Promise<void> {
    const match = await this.findMatchById(matchId);
    if (!match) {
      throw new NotFoundException('Match non trouvé');
    }
    const existing = await this.registrationRepository.findOne({
      where: { memberId, matchId },
    });
    if (existing) {
      throw new BadRequestException(
        "L'adhérent est déjà inscrit à ce match",
      );
    }
    const reg = this.registrationRepository.create({ memberId, matchId });
    await this.registrationRepository.save(reg);
  }

  async unregisterFromMatch(memberId: string, matchId: string): Promise<void> {
    const match = await this.findMatchById(matchId);
    if (!match) {
      throw new NotFoundException('Match non trouvé');
    }
    const reg = await this.registrationRepository.findOne({
      where: { memberId, matchId },
    });
    if (!reg) {
      throw new BadRequestException(
        "L'adhérent n'est pas inscrit à ce match",
      );
    }
    await this.registrationRepository.remove(reg);
  }

  private toMatch(entity: MatchEntity): Match {
    return {
      id: entity.id,
      label: entity.label,
      date: entity.date,
      opponent: entity.opponent ?? '',
      scoreFinal: entity.scoreFinal ?? '',
      createdAt: entity.createdAt,
    };
  }
}
