import {
  Module,
  Injectable,
  Inject,
  OnApplicationShutdown,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

import * as schema from '@/database/schema.js';
import { DATABASE, PG_POOL } from '@/database/database.tokens.js';

export type CinebaseDatabase = NodePgDatabase<typeof schema>;

export type CinebaseTransaction = Parameters<Parameters<CinebaseDatabase['transaction']>[0]>[0];

@Injectable()
class DatabaseCleanup implements OnApplicationShutdown {
  constructor(
    @Inject(PG_POOL) private readonly pool: Pool
  ) {}

  async onApplicationShutdown(signal?: string) {
    await this.pool.end();
  }
}

@Module({
  providers: [
    {
      provide: PG_POOL,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const connectionString = config.get<string>('DATABASE_MIGRATION_URL');

        if (!connectionString) {
          throw new Error('DATABASE_MIGRATION_URL is missing');
        }

        return new Pool({
          connectionString,
          max: 10,
          connectionTimeoutMillis: 500,
        });
      },
    },
    {
      provide: DATABASE,
      inject: [PG_POOL],
      useFactory: (pool: Pool): CinebaseDatabase => {
        // We will initialize Drizzle using this same pool.
        return drizzle({ client: pool, schema });
      },
    },
    DatabaseCleanup,
  ],
  exports: [DATABASE],
})
export class DatabaseModule {}
