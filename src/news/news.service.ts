import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NewsEntity } from './entities/news.entity';
import { CreateNewsDto } from './dto/create-news.dto';
import { v4 as uuidv4 } from 'uuid';

export interface NewsWithAuthorDto {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  auteur: {
    id: string;
    nom: string;
    prenom: string;
  };
}

@Injectable()
export class NewsService {
  constructor(
    @InjectRepository(NewsEntity)
    private readonly newsRepository: Repository<NewsEntity>,
  ) {}

  async create(
    dto: CreateNewsDto,
    authorId: string,
  ): Promise<NewsWithAuthorDto> {
    const entity = this.newsRepository.create({
      id: uuidv4(),
      title: dto.title,
      content: dto.content,
      authorId,
    });
    const saved = await this.newsRepository.save(entity);
    const withAuthor = await this.newsRepository.findOne({
      where: { id: saved.id },
      relations: ['author'],
    });
    return this.toNewsWithAuthor(withAuthor!);
  }

  async findAll(): Promise<NewsWithAuthorDto[]> {
    const list = await this.newsRepository.find({
      relations: ['author'],
      order: { createdAt: 'DESC' },
    });
    return list.map((e) => this.toNewsWithAuthor(e));
  }

  async findOne(id: string): Promise<NewsWithAuthorDto> {
    const entity = await this.newsRepository.findOne({
      where: { id },
      relations: ['author'],
    });
    if (!entity) {
      throw new NotFoundException('Actualité non trouvée');
    }
    return this.toNewsWithAuthor(entity);
  }

  private toNewsWithAuthor(entity: NewsEntity & { author: { id: string; firstName: string; lastName: string } }): NewsWithAuthorDto {
    return {
      id: entity.id,
      title: entity.title,
      content: entity.content,
      createdAt: entity.createdAt,
      auteur: {
        id: entity.author.id,
        nom: entity.author.lastName,
        prenom: entity.author.firstName,
      },
    };
  }
}
