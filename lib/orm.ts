import "reflect-metadata";
import { MikroORM } from "@mikro-orm/core";
import mikroOrmConfig from "../mikro-orm.config";

const globalForOrm = globalThis as unknown as {
  orm?: MikroORM;
};

export async function getOrm(): Promise<MikroORM> {
  if (!globalForOrm.orm) {
    globalForOrm.orm = await MikroORM.init(mikroOrmConfig);
    await globalForOrm.orm.schema.updateSchema();
  }
  return globalForOrm.orm;
}