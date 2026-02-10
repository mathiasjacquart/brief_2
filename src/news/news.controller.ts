import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Request,
  ForbiddenException,
} from '@nestjs/common';
import { NewsService } from './news.service';
import { CreateNewsDto } from './dto/create-news.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ENUM_MEMBER_ROLE } from '../members/interfaces/members.interface';

@Controller('news')
export class NewsController {
  constructor(private readonly newsService: NewsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(@Body() dto: CreateNewsDto, @Request() req: any) {
    const role = req.user.role as string;
    if (role !== ENUM_MEMBER_ROLE.CONTRIBUTOR) {
      throw new ForbiddenException(
        "Seuls les adhérents ayant le rôle contributeur peuvent publier des actualités",
      );
    }
    return this.newsService.create(dto, req.user.memberId);
  }

  @Get()
  async findAll() {
    return this.newsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.newsService.findOne(id);
  }
}
