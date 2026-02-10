import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
  ForbiddenException,
} from '@nestjs/common';
import { MatchsService } from './matchs.service';
import { MembersService } from '../members/members.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateMatchDto } from './dto/create-match.dto';
import { UpdateMatchDto } from './dto/update-match.dto';
import { ENUM_MEMBER_ROLE } from '../members/interfaces/members.interface';

@Controller('matchs')
export class MatchsController {
  constructor(
    private readonly matchsService: MatchsService,
    private readonly membersService: MembersService,
  ) {}

  @Get()
  async findAll() {
    return this.matchsService.findAllWithParticipants();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.matchsService.findOneWithParticipants(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(@Body() dto: CreateMatchDto, @Request() req: any) {
    const role = req.user.role as string;
    if (role !== ENUM_MEMBER_ROLE.COACH) {
      throw new ForbiddenException(
        "Seul un adhérent coach peut saisir des matchs",
      );
    }
    const date = new Date(dto.date);
    return this.matchsService.createMatch(
      dto.label,
      date,
      dto.opponent,
      dto.scoreFinal,
    );
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateMatchDto,
    @Request() req: any,
  ) {
    const role = req.user.role as string;
    if (role !== ENUM_MEMBER_ROLE.COACH) {
      throw new ForbiddenException(
        "Seul un adhérent coach peut modifier les matchs",
      );
    }
    return this.matchsService.updateMatch(id, dto);
  }

  @Post(':matchId/register')
  @UseGuards(JwtAuthGuard)
  async register(@Param('matchId') matchId: string, @Request() req: any) {
    const memberId = req.user.memberId;
    const role = req.user.role as string;
    if (role !== ENUM_MEMBER_ROLE.PLAYER) {
      throw new ForbiddenException(
        'Seuls les adhérents ayant le rôle joueur peuvent s\'inscrire aux matchs',
      );
    }
    await this.matchsService.registerToMatch(memberId, matchId);
    return { message: 'Inscription au match effectuée' };
  }

  @Delete(':matchId/unregister')
  @UseGuards(JwtAuthGuard)
  async unregister(@Param('matchId') matchId: string, @Request() req: any) {
    const memberId = req.user.memberId;
    await this.matchsService.unregisterFromMatch(memberId, matchId);
    return { message: 'Désinscription du match effectuée' };
  }
}
