import {
  Controller,
  Get,
  Param,
  NotFoundException,
  UseGuards,
} from '@nestjs/common';
import { MembersService } from './members.service';
import { MatchsService } from '../matchs/matchs.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Match } from '../matchs/interfaces/match.interface';

export interface MemberWithMatchesDto {
  id: string;
  nom: string;
  prenom: string;
  dateInscription: Date;
  matchs: Match[];
}

@Controller('members')
export class MembersController {
  constructor(
    private readonly membersService: MembersService,
    private readonly matchsService: MatchsService,
  ) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  async findAll(): Promise<MemberWithMatchesDto[]> {
    const members = await this.membersService.findAll();
    return Promise.all(
      members.map((member) => this.toMemberWithMatches(member)),
    );
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async findOne(@Param('id') id: string): Promise<MemberWithMatchesDto> {
    const member = await this.membersService.findById(id);
    if (!member) {
      throw new NotFoundException('Adhérent non trouvé');
    }
    return this.toMemberWithMatches(member);
  }

  private async toMemberWithMatches(member: {
    id: string;
    firstName: string;
    lastName: string;
    createdAt: Date;
  }): Promise<MemberWithMatchesDto> {
    const matchs = await this.matchsService.getMatchesForMember(member.id);
    return {
      id: member.id,
      nom: member.lastName,
      prenom: member.firstName,
      dateInscription: member.createdAt,
      matchs,
    };
  }
}
