import { Controller, Get, Inject } from '@nestjs/common';
import { ConfigService, type ConfigType } from '@nestjs/config';
import { AppService } from './app.service';
import dbConfig from './config/db.config';
import dbConfigProduction from './config/db.config.production';

@Controller()
export class AppController {
  constructor(
    @Inject(dbConfig.KEY)
    private dbConfig: ConfigType<typeof dbConfigProduction>,
    private readonly appService: AppService,
    private configService: ConfigService,
  ) {}

  @Get()
  getHello() {
    const port = this.configService.get<string>('DATABASE_PORT');
    // // access the Custom configuration values with namespace
    const type = this.configService.get<string>('dbConfig.dev.type');

    return {
      nameSpaceAccess: type,
      port: port,
      strongTypedAccess: this.dbConfig.type,
      message: this.appService.getHello(),
    };
  }
}
