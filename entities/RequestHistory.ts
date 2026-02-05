import { EntitySchema } from "@mikro-orm/core";

export class RequestHistory {
  id!: number;
  method!: string;
  url!: string;
  body!: string;
  response!: string;
  createdAt: Date = new Date();
}

export const RequestHistorySchema = new EntitySchema<RequestHistory>({
  class: RequestHistory,
  properties: {
    id: { type: "number", primary: true },
    method: { type: "string" },
    url: { type: "string" },
    body: { type: "string" },
    response: { type: "string" },
    createdAt: { type: "Date" },
  },
});
