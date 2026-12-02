import { identity } from './artwork.js';

export const machineOf = terminal => terminal.address.includes('/') ? terminal.address.split('/')[0] : null;

function paneSpaces(spaces = [], panes = []) {
  const tabSpace = new Map();
  for (const s of spaces) for (const t of s.tabs ?? []) tabSpace.set(t.id, s.id);
  const out = new Map();
  for (const p of panes) {
    if (!p.terminal) continue;
    const sp = tabSpace.get(p.tab);
    if (sp && !out.has(p.terminal)) out.set(p.terminal, sp);
  }
  return out;
}

export function crewmembers(terminals, agents, spaces = [], panes = []) {
  const reported = new Set(agents.map(agent => agent.address));
  const openPanes = paneSpaces(spaces, panes);
  return terminals.filter(terminal => terminal.state === 'live' &&
    (terminal.program?.agent || reported.has(terminal.address) || openPanes.has(terminal.address)));
}

export function managedCrew(captain, terminals, agents, captains, spaces = [], panes = []) {
  if (!captains[identity(captain)] || captain.state !== 'live') return [];
  const space = agents.find(agent => agent.address === captain.address)?.space ?? paneSpaces(spaces, panes).get(captain.address);
  if (captainSpaces(terminals, agents, captains).get(space)?.address !== captain.address) return [];
  const members = new Set(agents.filter(agent => agent.space === space).map(agent => agent.address));
  for (const [addr, sp] of paneSpaces(spaces, panes)) if (sp === space) members.add(addr);
  return crewmembers(terminals, agents, spaces, panes).filter(terminal => members.has(terminal.address) && !captains[identity(terminal)]);
}

export function captainSpaces(terminals, agents, captains) {
  const live = new Map(terminals.filter(terminal => terminal.state === 'live')
    .map(terminal => [terminal.address, terminal]));
  // Native order changes when tabs are dragged, so the primary and then the oldest captain supply the ship.
  const rank = terminal => [captains[identity(terminal)].role === 'firstmate' ? 0 : 1, terminal.created_ms];
  const before = (a, b) => rank(a)[0] - rank(b)[0] || rank(a)[1] - rank(b)[1];
  const result = new Map();
  for (const agent of agents) {
    const terminal = live.get(agent.address);
    if (!terminal || !captains[identity(terminal)]) continue;
    const current = result.get(agent.space);
    if (!current || before(terminal, current) < 0) result.set(agent.space, terminal);
  }
  return result;
}

export function genericFleets(terminals, agents, captains, spaces = [], panes = []) {
  const led = captainSpaces(terminals, agents, captains);
  const members = new Map(crewmembers(terminals, agents, spaces, panes).map(terminal => [terminal.address, terminal]));
  const result = new Map();
  const seen = new Set();
  for (const agent of agents) {
    const terminal = members.get(agent.address);
    if (terminal && !led.has(agent.space) && !seen.has(terminal.address)) {
      seen.add(terminal.address);
      result.set(agent.space, [...(result.get(agent.space) ?? []), terminal]);
    }
  }
  for (const [addr, sp] of paneSpaces(spaces, panes)) {
    const terminal = members.get(addr);
    if (terminal && !led.has(sp) && !seen.has(terminal.address)) {
      seen.add(terminal.address);
      result.set(sp, [...(result.get(sp) ?? []), terminal]);
    }
  }
  return result;
}

// Firstmate starts workers in a Space of their own, so a fleet whose crewmates all carry one
// captain's home tag follows that captain. The tag only pairs an already detected captain with its workers.
export function followedCaptains(terminals, agents, captains, spaces = [], panes = []) {
  const homes = new Map(crewmembers(terminals, agents, spaces, panes).filter(terminal => captains[identity(terminal)]?.home)
    .map(terminal => [`${machineOf(terminal)}|${captains[identity(terminal)].home}`, terminal]));
  const result = new Map();
  for (const [space, fleet] of genericFleets(terminals, agents, captains, spaces, panes)) {
    const leaders = new Set(fleet.map(terminal => homes.get(`${machineOf(terminal)}|${terminal.labels?.['firstmate.home']}`)));
    if (leaders.size === 1 && !leaders.has(undefined)) result.set(space, [...leaders][0]);
  }
  return result;
}
