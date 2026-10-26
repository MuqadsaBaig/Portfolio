import { Body, Controller, Get, Param, Patch, Post } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { AdminRole } from "@portfolio/shared";
import { Public } from "../common/public.decorator";
import { Roles } from "../common/roles.decorator";
import { ContactDto } from "./contact.dto";
import { ContactService } from "./contact.service";

@ApiTags("contact")
@Controller()
export class ContactController {
  constructor(private readonly contact: ContactService) {}
  @Public() @Post("contact") async submit(@Body() dto: ContactDto) {
    await this.contact.create(dto);
    return { message: "Thanks — your message has been received." };
  }
  @ApiBearerAuth() @Roles(AdminRole.Admin) @Get("admin/messages") list() {
    return this.contact.list();
  }
  @ApiBearerAuth()
  @Roles(AdminRole.Admin)
  @Patch("admin/messages/:id/reviewed")
  review(@Param("id") id: string) {
    return this.contact.review(id);
  }
}
