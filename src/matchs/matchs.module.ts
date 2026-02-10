import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MatchsController } from './matchs.controller';
import { MatchsService } from './matchs.service';
import { MembersModule } from '../members/members.module';
import { MatchEntity } from './entities/match.entity';
import { MatchRegistration } from './entities/match-registration.entity';
import { MemberEntity } from '../members/entities/member.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([MatchEntity, MatchRegistration, MemberEntity]),
    forwardRef(() => MembersModule),
  ],
  controllers: [MatchsController],
  providers: [MatchsService],
  exports: [MatchsService],
})
export class MatchsModule {}
