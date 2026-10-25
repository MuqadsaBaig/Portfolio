import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ContentStatus } from '@portfolio/shared';
import { Repository } from 'typeorm';
import { ContentBlockEntity, ContentKind } from './content-block.entity';
import { CreateContentDto, CreateProjectDto, UpdateContentDto, UpdateProjectDto } from './content.dto';
import { ProjectEntity } from './project.entity';
import { CONTENT_REPOSITORY, PROJECT_REPOSITORY } from '../database/database.tokens';

@Injectable()
export class ContentService {
  constructor(
    @Inject(PROJECT_REPOSITORY) private readonly projects: Repository<ProjectEntity>,
    @Inject(CONTENT_REPOSITORY) private readonly blocks: Repository<ContentBlockEntity>,
  ) {}

  listProjects(publicOnly = false) {
    return this.projects.find({
      where: publicOnly ? { status: ContentStatus.Published } : {},
      order: { order: 'ASC', updatedAt: 'DESC' },
    });
  }

  async projectBySlug(slug: string) {
    const project = await this.projects.findOneBy({ slug, status: ContentStatus.Published });
    if (!project) throw new NotFoundException('Project not found.');
    return project;
  }

  createProject(dto: CreateProjectDto) { return this.projects.save(this.projects.create(dto)); }

  async updateProject(id: string, dto: UpdateProjectDto) {
    const project = await this.projects.preload({ id, ...dto });
    if (!project) throw new NotFoundException('Project not found.');
    return this.projects.save(project);
  }

  async deleteProject(id: string) {
    const result = await this.projects.delete(id);
    if (!result.affected) throw new NotFoundException('Project not found.');
    return { message: 'Project deleted.' };
  }

  listBlocks(publicOnly = false, kind?: ContentKind) {
    return this.blocks.find({
      where: { ...(publicOnly ? { status: ContentStatus.Published } : {}), ...(kind ? { kind } : {}) },
      order: { order: 'ASC', updatedAt: 'DESC' },
    });
  }

  createBlock(dto: CreateContentDto) { return this.blocks.save(this.blocks.create(dto)); }

  async updateBlock(id: string, dto: UpdateContentDto) {
    const block = await this.blocks.preload({ id, ...dto });
    if (!block) throw new NotFoundException('Content item not found.');
    return this.blocks.save(block);
  }

  async deleteBlock(id: string) {
    const result = await this.blocks.delete(id);
    if (!result.affected) throw new NotFoundException('Content item not found.');
    return { message: 'Content item deleted.' };
  }
}
