import { serve } from "inngest/next";
import { inngest,inngestClientUpdate,inngestClientDelete,inngestClient } from "../../../inngest/client";

// Create an API that serves zero functions
export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [
    /* your functions will be passed here later! */
    inngestClient,
    inngestClientUpdate,
    inngestClientDelete,
  ],
});