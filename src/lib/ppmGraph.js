export function getColumns(programMap) {
  return programMap?.programPathwayColumns ?? [];
}

export function flattenCards(columns) {
  return columns.flatMap((col) => col?.programPathwayCards ?? []);
}

export function normalizeConnections(columns) {
  const cards = flattenCards(columns);
  const byId = new Map(cards.map((card) => [card.id, card]));

  cards.forEach((card) => {
    if (!Array.isArray(card.connections)) card.connections = [];
    if (!Array.isArray(card.inverseConnections)) card.inverseConnections = [];
  });

  // Build inverseConnections from outgoing connections if needed
  cards.forEach((card) => {
    card.connections.forEach((conn) => {
      const targetId = typeof conn === "string" ? conn : conn?.id;
      if (!targetId) return;
      const target = byId.get(targetId);
      if (!target) return;

      const alreadyExists = target.inverseConnections.some((c) => {
        const existingId = typeof c === "string" ? c : c?.id;
        return existingId === card.id;
      });

      if (!alreadyExists) {
        target.inverseConnections.push({ id: card.id });
      }
    });
  });

  return columns;
}

export function buildLines(columns) {
  const cards = flattenCards(columns);
  const lines = [];

  cards.forEach((card) => {
    (card.connections || []).forEach((conn) => {
      const toId = typeof conn === "string" ? conn : conn?.id;
      if (!toId) return;
      lines.push({
        fromId: card.id,
        toId,
      });
    });
  });

  return lines;
}

export function getOpportunityId(card) {
  const opp = card?.opportunity;
  if (!opp) return null;

  return (
    opp.masterRecordId ||
    opp.mappedCourseId ||
    opp.courseId ||
    opp.id ||
    null
  );
}

export function getCardDisplayCode(card) {
  const opp = card?.opportunity;
  return (
    opp?.courseCode ||
    card?.title ||
    "Untitled Course"
  );
}

export function getCardDisplayName(card) {
  const opp = card?.opportunity;
  return (
    card?.shortDescription ||
    opp?.courseName ||
    ""
  );
}

export function getUnitsText(card) {
  if (card?.minUnits == null && card?.maxUnits == null) return "";

  if (card.minUnits === card.maxUnits) {
    return `${Number(card.minUnits).toFixed(1)} Units`;
  }

  return `${Number(card.minUnits).toFixed(1)} - ${Number(card.maxUnits).toFixed(1)} Units`;
}

export function getRequirementClass(card) {
  const req = card?.requirementType || "";

  if (req.includes("MAJOR")) return "major";
  if (req.includes("ELECTIVE")) return "elective";
  if (req.includes("MILESTONE")) return "milestone";

  return "general";
}

export function hasGeneralDualRequirement(card) {
  return card?.dualRequirement === "GEN";
}

export function getTagText(card) {
  const req = card?.requirementType || "";
  const isGeneral = hasGeneralDualRequirement(card);

  let base = "GEN";
  if (req.includes("MAJOR")) base = "MAJ";
  else if (req.includes("ELECTIVE")) base = "ELEC";
  else if (req.includes("MILESTONE")) base = "MILE";

  if (base === "MAJ" && isGeneral) return "MAJ / GEN";
  return base;
}

export function createOrthogonalPath(fromRect, toRect) {
  const startX = fromRect.left + fromRect.width / 2;
  const startY = fromRect.top + fromRect.height;

  const endX = toRect.left + toRect.width / 2;
  const endY = toRect.top;

  const midY = startY + Math.max(18, (endY - startY) / 2);

  return `M ${startX} ${startY} L ${startX} ${midY} L ${endX} ${midY} L ${endX} ${endY}`;
}

function getConnectedIds(card) {
  const outgoing = (card?.connections || []).map((c) =>
    typeof c === "string" ? c : c?.id
  );
  const incoming = (card?.inverseConnections || []).map((c) =>
    typeof c === "string" ? c : c?.id
  );

  return { outgoing, incoming };
}

export function isLineActive(activeCard, fromId, toId) {
  if (!activeCard) return false;

  const { outgoing, incoming } = getConnectedIds(activeCard);

  if (activeCard.id === fromId && outgoing.includes(toId)) return true;
  if (activeCard.id === toId && incoming.includes(fromId)) return true;

  return false;
}