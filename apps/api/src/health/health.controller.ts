import { Controller, Get } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { DataSource } from "typeorm";
import { Public } from "../common/public.decorator";

@ApiTags("health")
@Controller("health")
export class HealthController {
  constructor(private readonly database: DataSource) {}

  @Public()
  @Get()
  async check() {
    await this.database.query("SELECT 1");
    return { status: "ok", database: "reachable" };
  }
}
