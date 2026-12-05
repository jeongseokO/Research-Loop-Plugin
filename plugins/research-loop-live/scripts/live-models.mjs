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

/** How the listener asks Codex's app-server which models it offers: one question, and the server's input ends. */
function codexModelsTalk() {
  let write = () => undefined, end = () => undefined;
  const send = (message) => write(`${JSON.stringify(message)}\n`);
  const talk = {
    models: null,
    async start(io) {
      ({ write, end } = io);
      send({ id: 1, method: 'initialize', params: { clientInfo: { name: 'research-loop-live', title: 'Research Loop Live', version: '1.1.0' }, capabilities: null } });
    },
    async line(text) {
      let message;
      try { message = JSON.parse(text); } catch { return; }
      if (!message || typeof message !== 'object' || 'method' in message) return;
      if (message.id === 1 && !message.error) { send({ method: 'initialized' }); send({ id: 2, method: 'model/list', params: { limit: 50 } }); return; }
      if (message.id === 2) talk.models = codexModels(message.result);
      end();
    },
  };
  return talk;
}

export async function readCodexModels(run) {
  const talk = codexModelsTalk();
  await run(talk);
  return talk.models ?? [];
}
