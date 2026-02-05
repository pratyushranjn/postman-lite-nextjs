import { BetterSqliteDriver } from "@mikro-orm/better-sqlite";
import { RequestHistorySchema } from "./entities/RequestHistory";

const mikroOrmConfig = {
  entities: [RequestHistorySchema],
  dbName: "requests.db",
  driver: BetterSqliteDriver,
};

export default mikroOrmConfig;
