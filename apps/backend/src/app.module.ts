import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from "./prisma/prisma.module.js";
import { ProjectModule } from './project/project.module.js';
import { ProjectController } from "./project/project.controller.js";
import { HealthController } from "./health/health.controller.js";

@Module({
  imports: [PrismaModule, ProjectModule],
  controllers: [AppController, ProjectController, HealthController],
  providers: [AppService],
})
export class AppModule { }
