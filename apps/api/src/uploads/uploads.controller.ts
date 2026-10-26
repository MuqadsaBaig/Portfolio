import {
  BadRequestException,
  Controller,
  Post,
  Req,
  ServiceUnavailableException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { ApiBearerAuth, ApiConsumes, ApiTags } from "@nestjs/swagger";
import { AdminRole } from "@portfolio/shared";
import { randomUUID } from "crypto";
import { mkdirSync } from "fs";
import { writeFile } from "fs/promises";
import { resolve } from "path";
import { FastifyRequest } from "fastify";
import { v2 as cloudinary } from "cloudinary";
import { Roles } from "../common/roles.decorator";

const extensions: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/avif": ".avif",
};

@ApiTags("uploads")
@ApiBearerAuth()
@Roles(AdminRole.Admin)
@Controller("admin/uploads")
export class UploadsController {
  constructor(private readonly config: ConfigService) {}

  @Post()
  @ApiConsumes("multipart/form-data")
  async upload(@Req() request: FastifyRequest) {
    const file = await request.file({ limits: { fileSize: 5 * 1024 * 1024 } });
    if (!file || !extensions[file.mimetype]) {
      throw new BadRequestException(
        "Choose a JPG, PNG, WebP, or AVIF image under 5 MB.",
      );
    }
    const buffer = await file.toBuffer();
    if (file.file.truncated)
      throw new BadRequestException("The image exceeds the 5 MB limit.");

    const cloudName = this.config.get<string>("CLOUDINARY_CLOUD_NAME");
    const apiKey = this.config.get<string>("CLOUDINARY_API_KEY");
    const apiSecret = this.config.get<string>("CLOUDINARY_API_SECRET");
    if (cloudName && apiKey && apiSecret) {
      cloudinary.config({
        cloud_name: cloudName,
        api_key: apiKey,
        api_secret: apiSecret,
        secure: true,
      });
      const result = await new Promise<{ secure_url: string }>(
        (accept, reject) => {
          const upload = cloudinary.uploader.upload_stream(
            { folder: "portfolio/projects", resource_type: "image" },
            (error, uploaded) =>
              error || !uploaded
                ? reject(error ?? new Error("Upload failed."))
                : accept(uploaded),
          );
          upload.end(buffer);
        },
      );
      return {
        filename: result.secure_url.split("/").at(-1),
        url: result.secure_url,
      };
    }

    if (
      this.config.get("NODE_ENV") === "production" &&
      this.config.get("LOCAL_UPLOADS_ENABLED") !== "true"
    ) {
      throw new ServiceUnavailableException(
        "Persistent image storage is not configured.",
      );
    }

    const directory = resolve(
      process.cwd(),
      this.config.get<string>("UPLOAD_DIR", "../../uploads"),
    );
    mkdirSync(directory, { recursive: true });
    const filename = `${randomUUID()}${extensions[file.mimetype]}`;
    await writeFile(resolve(directory, filename), buffer, { flag: "wx" });
    return { filename, url: `/uploads/${filename}` };
  }
}
