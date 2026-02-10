import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { MatchsModule } from './matchs/matchs.module';
import { NewsModule } from './news/news.module';
import { MembersModule } from './members/members.module';
import { MemberEntity } from './members/entities/member.entity';
import { MatchEntity } from './matchs/entities/match.entity';
import { MatchRegistration } from './matchs/entities/match-registration.entity';
import { NewsEntity } from './news/entities/news.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'sqlite',
        database: configService.get<string>('DB_PATH') ?? 'database.sqlite',
        entities: [MemberEntity, MatchEntity, MatchRegistration, NewsEntity],
        synchronize: true, // à mettre à false en production
        logging: configService.get<string>('NODE_ENV') === 'development',
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    MatchsModule,
    NewsModule,
    MembersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
