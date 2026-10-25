import { BadRequestException, Controller, Post, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { AdminRole } from '@portfolio/shared';
import { randomUUID } from 'crypto';
import { createWriteStream, mkdirSync } from 'fs';
import { resolve } from 'path';
import { pipeline } from 'stream/promises';
import { FastifyRequest } from 'fastify';
import { Roles } from '../common/roles.decorator';

const extensions: Record<string, string> = {
  'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/avif': '.avif',
};

@ApiTags('uploads')
@ApiBearerAuth()
@Roles(AdminRole.Admin)
@Controller('admin/uploads')
export class UploadsController {
  @Post()
  @ApiConsumes('multipart/form-data')
  async upload(@Req() request: FastifyRequest) {
    const file = await request.file({ limits: { fileSize: 5 * 1024 * 1024 } });
    if (!file || !extensions[file.mimetype]) {
      throw new BadRequestException('Choose a JPG, PNG, WebP, or AVIF image under 5 MB.');
    }
    const directory = resolve(process.cwd(), process.env.UPLOAD_DIR ?? '../../uploads');
    mkdirSync(directory, { recursive: true });
    const filename = `${randomUUID()}${extensions[file.mimetype]}`;
    await pipeline(file.file, createWriteStream(resolve(directory, filename), { flags: 'wx' }));
    if (file.file.truncated) throw new BadRequestException('The image exceeds the 5 MB limit.');
    return { filename, url: `/uploads/${filename}` };
  }
}
