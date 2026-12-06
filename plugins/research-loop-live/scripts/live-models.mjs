/** A model's name or a reasoning effort as a CLI writes it: nothing else from a settings file leaves this computer. */
export const MODEL_NAME = /^[a-zA-Z0-9][a-zA-Z0-9._:/-]{0,119}$/, EFFORT = /^[a-zA-Z0-9_-]{1,24}$/;

/**
 * The models Codex's app-server lists (model/list, what its /model shows), as Research Loop is told them: each model's
 * name as a thread takes it, the efforts it runs with, and whether it is the CLI's own choice, in the CLI's order.
 * Hidden ones and anything that is not a name are left out; twelve models and eight efforts at most.
 */
export function codexModels(result) {
  const listed = (Array.isArray(result?.data) ? result.data : []).filter((entry) => entry && entry.hidden !== true && typeof entry.model === 'string' && MODEL_NAME.test(entry.model));
  return listed.filter((entry, at) => listed.findIndex((other) => other.model === entry.model) === at).slice(0, 12).map((entry) => ({
    name: entry.model,
    efforts: [...new Set((Array.isArray(entry.supportedReasoningEfforts) ? entry.supportedReasoningEfforts : []).map((option) => option?.reasoningEffort).filter((effort) => typeof effort === 'string' && EFFORT.test(effort)))].slice(0, 8),
    default: entry.isDefault === true,
  }));
}

/** One read from the local Codex app-server, without starting a model turn. */
async function readCodexMetadata(run, method, params, capabilities = null) {
  let write = () => undefined, end = () => undefined;
  let result;
  const send = (message) => write(`${JSON.stringify(message)}\n`);
  await run({
    async start(io) {
      ({ write, end } = io);
      send({ id: 1, method: 'initialize', params: { clientInfo: { name: 'research-loop-live', title: 'Research Loop Live', version: '1.1.0' }, capabilities } });
    },
    async line(text) {
      let message;
      try { message = JSON.parse(text); } catch { return; }
      if (!message || typeof message !== 'object' || 'method' in message) return;
      if (message.id === 1 && !message.error) { send({ method: 'initialized' }); send({ id: 2, method, params }); return; }
      if (message.id === 2) result = message.result;
      end();
    },
  });
  return result;
}

export async function readCodexModels(run) {
  return codexModels(await readCodexMetadata(run, 'model/list', { limit: 50 }));
}

/** Read installed plugins from Codex itself. Browsing every remote marketplace can stall even when the plugin is already installed. */
export async function readCodexPlugins(run) {
  const result = await readCodexMetadata(run, 'plugin/installed', {}, { experimentalApi: true });
  if (!Array.isArray(result?.marketplaces) || result.marketplaceLoadErrors?.length) return null;
  const installed = [];
  for (const market of result.marketplaces) {
    if (!Array.isArray(market?.plugins)) return null;
    for (const plugin of market.plugins) {
      if (!plugin?.installed || !plugin.enabled) continue;
      if (typeof plugin.id !== 'string' || typeof plugin.name !== 'string') return null;
      installed.push({ pluginId: plugin.id, name: plugin.name, enabled: true });
    }
  }
  return installed;
}

/** Only an explicit credential failure on this server calls for re-login. Older CLIs and timeouts keep their normal path. */
export async function codexNeedsFreshLogin(run, serverName) {
  const status = await readCodexMetadata(run, 'mcpServerStatus/list', { serverName, detail: 'toolsAndAuthOnly' }, { experimentalApi: true });
  const row = Array.isArray(status?.data) ? status.data.find(server => server?.name === serverName) : undefined;
  if (typeof row?.toolsError !== 'string' || Object.keys(row.tools ?? {}).length) return false;
  return /\b(?:invalid_grant|refresh_token_not_found|refresh_token_already_used)\b|OAuth token refresh failed:\s*Failed to parse server response/i.test(row.toolsError);
}
