import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AdminRole } from '@portfolio/shared';
import { Public } from '../common/public.decorator';
import { Roles } from '../common/roles.decorator';
import { ContentKind } from './content-block.entity';
import { CreateContentDto, CreateProjectDto, UpdateContentDto, UpdateProjectDto } from './content.dto';
import { ContentService } from './content.service';

@ApiTags('content')
@Controller()
export class ContentController {
  constructor(private readonly content: ContentService) {}

  @Public() @Get('projects') publicProjects() { return this.content.listProjects(true); }
  @Public() @Get('projects/:slug') publicProject(@Param('slug') slug: string) { return this.content.projectBySlug(slug); }
  @Public() @Get('content') publicContent(@Query('kind') kind?: ContentKind) { return this.content.listBlocks(true, kind); }

  @ApiBearerAuth() @Roles(AdminRole.Admin) @Get('admin/projects') allProjects() { return this.content.listProjects(); }
  @ApiBearerAuth() @Roles(AdminRole.Admin) @Post('admin/projects') createProject(@Body() dto: CreateProjectDto) { return this.content.createProject(dto); }
  @ApiBearerAuth() @Roles(AdminRole.Admin) @Patch('admin/projects/:id') updateProject(@Param('id') id: string, @Body() dto: UpdateProjectDto) { return this.content.updateProject(id, dto); }
  @ApiBearerAuth() @Roles(AdminRole.Admin) @Delete('admin/projects/:id') deleteProject(@Param('id') id: string) { return this.content.deleteProject(id); }

  @ApiBearerAuth() @Roles(AdminRole.Admin) @Get('admin/content') allContent(@Query('kind') kind?: ContentKind) { return this.content.listBlocks(false, kind); }
  @ApiBearerAuth() @Roles(AdminRole.Admin) @Post('admin/content') createContent(@Body() dto: CreateContentDto) { return this.content.createBlock(dto); }
  @ApiBearerAuth() @Roles(AdminRole.Admin) @Patch('admin/content/:id') updateContent(@Param('id') id: string, @Body() dto: UpdateContentDto) { return this.content.updateBlock(id, dto); }
  @ApiBearerAuth() @Roles(AdminRole.Admin) @Delete('admin/content/:id') deleteContent(@Param('id') id: string) { return this.content.deleteBlock(id); }
}
