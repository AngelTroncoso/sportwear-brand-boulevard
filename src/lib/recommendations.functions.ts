import { createServerFn } from "@tanstack/react-start";
import { advisorSchema, type AdvisorResult } from "./recommendations";

export const recommendProducts = createServerFn({ method: "POST" })
  .inputValidator(advisorSchema)
  .handler(async ({ data }): Promise<AdvisorResult> => {
    const { recommend } = await import("./recommendations.server");
    return recommend(data);
  });
