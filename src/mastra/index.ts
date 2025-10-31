import { Mastra } from "@mastra/core/mastra";
import { PinoLogger } from "@mastra/loggers";
import { LibSQLStore } from "@mastra/libsql";
import { reportAgent } from "./agents/generate_reports_agents";
import { a2aAgentRoute } from "./routes/a2a_protocol";

export const mastra = new Mastra({
  agents: { reportAgent },
  storage: new LibSQLStore({ url: ":memory:" }),
  logger: new PinoLogger({
    name: "Mastra",
    level: "debug",
  }),
  observability: {
    default: { enabled: true },
  },
  server: {
    build: {
      swaggerUI: true,
      openAPIDocs: true,
    },
    apiRoutes: [a2aAgentRoute],
  },
});
