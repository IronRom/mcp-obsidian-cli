#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { spawn } from "child_process";

const OBSIDIAN_BIN = process.env.OBSIDIAN_BIN ?? "/usr/local/bin/obsidian";

function parseArgs(input: string): string[] {
  const args: string[] = [];
  let current = "";
  let inQuote: '"' | "'" | null = null;

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];

    if (inQuote) {
      if (ch === inQuote) {
        inQuote = null;
      } else {
        current += ch;
      }
    } else if (ch === '"' || ch === "'") {
      inQuote = ch;
    } else if (ch === " " || ch === "\t") {
      if (current.length > 0) {
        args.push(current);
        current = "";
      }
    } else {
      current += ch;
    }
  }

  if (current.length > 0) args.push(current);
  return args;
}

function runObsidian(args: string[]): Promise<string> {
  return new Promise((resolve) => {
    const proc = spawn(OBSIDIAN_BIN, args, {
      env: process.env,
    });

    let stdout = "";
    let stderr = "";

    proc.stdout.on("data", (d: Buffer) => { stdout += d.toString(); });
    proc.stderr.on("data", (d: Buffer) => { stderr += d.toString(); });

    proc.on("close", (code: number | null) => {
      if (code !== 0) {
        resolve(`[exit ${code}]\n${stderr || stdout}`);
      } else {
        resolve(stdout || stderr);
      }
    });

    proc.on("error", (err: Error) => {
      resolve(`[error] ${err.message}`);
    });
  });
}

const server = new Server(
  { name: "obsidian-cli", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "obsidian",
      description:
        'Run the Obsidian CLI. Pass everything after the `obsidian` binary as the args string. ' +
        'Examples: "vaults", "vault=MyVault files", "vault=MyVault search query=\\"my note\\" limit=5", ' +
        '"vault=MyVault tasknotes:capture title=\\"Buy milk\\" status=inbox"',
      inputSchema: {
        type: "object",
        properties: {
          args: {
            type: "string",
            description: "Arguments to pass to the obsidian CLI",
          },
        },
        required: ["args"],
      },
    },
  ],
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name !== "obsidian") {
    throw new Error(`Unknown tool: ${request.params.name}`);
  }

  const { args } = request.params.arguments as { args: string };
  const parsed = parseArgs(args);
  const output = await runObsidian(parsed);

  return {
    content: [{ type: "text", text: output }],
  };
});

const transport = new StdioServerTransport();
await server.connect(transport);
