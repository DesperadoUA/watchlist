import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor(config: ConfigService) {
    const host = config.getOrThrow<string>('DB_HOST');
    const port = config.getOrThrow<string>('DB_PORT');
    const user = config.getOrThrow<string>('DB_USER');
    const password = config.get<string>('DB_PASSWORD') ?? '';
    const name = config.getOrThrow<string>('DB_NAME');

    const auth = password ? `${user}:${password}` : user;
    const url = `mysql://${auth}@${host}:${port}/${name}`;

    super({
      datasources: {
        db: { url },
      },
    });
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
