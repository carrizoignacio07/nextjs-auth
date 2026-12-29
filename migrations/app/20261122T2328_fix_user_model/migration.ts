#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/654c10be6706df3982ee157bfa104cc87d142cf4152452df653d47676f689dff/contract';
import startContract from '../../snapshots/654c10be6706df3982ee157bfa104cc87d142cf4152452df653d47676f689dff/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/8df04b034236bda6b5a8708c908d64ff49c74c645e084f6dc2e74ce4c37790e0/contract';
import endContract from '../../snapshots/8df04b034236bda6b5a8708c908d64ff49c74c645e084f6dc2e74ce4c37790e0/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.setNotNull({ schema: 'public', table: 'User', column: 'username' }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'User',
        column: 'password',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_username_key',
        columns: ['username'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
