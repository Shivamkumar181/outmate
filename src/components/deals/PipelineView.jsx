import { useMemo } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import DealColumn from "./DealColumn";
import DealCard from "./DealCard";

export default function PipelineView({
  deals,
  stages,
  onUpdate,
  onDelete,
  onReorder,
  onStagesChanged,
}) {
  const byStage = useMemo(() => {
    // Handle empty stages or deals
    if (!stages || !deals || stages.length === 0) {
      return {};
    }

    const map = Object.fromEntries(stages.map((s) => [s.name, []]));
    for (const d of deals) {
      // If deal stage doesn't exist in map, skip or add to default
      if (map[d.stage]) {
        map[d.stage].push(d);
      } else {
        // Create a new stage for this deal if it doesn't exist
        map[d.stage] = [d];
      }
    }
    for (const key of Object.keys(map)) {
      map[key].sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
    }
    return map;
  }, [deals, stages]);

  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    )
      return;

    // Check if source and destination exist in byStage
    if (!byStage[source.droppableId] || !byStage[destination.droppableId])
      return;

    const newByStage = Object.fromEntries(
      Object.entries(byStage).map(([k, v]) => [k, [...v]]),
    );
    const srcList = newByStage[source.droppableId];
    if (!srcList || srcList.length === 0) return;

    const [moved] = srcList.splice(source.index, 1);
    if (!moved) return;

    const updatedCard = { ...moved, stage: destination.droppableId };
    const destList = newByStage[destination.droppableId];
    destList.splice(destination.index, 0, updatedCard);

    const items = [];
    // Update positions for source stage
    newByStage[source.droppableId].forEach((d, idx) => {
      items.push({ id: d.id, stage: source.droppableId, position: idx });
    });
    // Update positions for destination stage (if different)
    if (source.droppableId !== destination.droppableId) {
      newByStage[destination.droppableId].forEach((d, idx) => {
        items.push({ id: d.id, stage: destination.droppableId, position: idx });
      });
    }
    onReorder(items);
  };

  // Check if stages exist before rendering
  if (!stages || stages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-zinc-500">
        <div className="text-center">
          <p>No stages available</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex-1 overflow-x-auto om-scroll"
      data-testid="pipeline-view"
    >
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-4 p-6 min-h-full w-max">
          {stages.map((stage) => {
            const items = byStage[stage.name] || [];
            const total = items.reduce(
              (sum, d) => sum + (Number(d.value) || 0),
              0,
            );
            return (
              <DealColumn
                key={stage.id}
                stage={stage}
                count={items.length}
                total={total}
                allStages={stages}
                onStagesChanged={onStagesChanged}
              >
                <Droppable droppableId={stage.name}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={[
                        "flex-1 px-2 pb-3 space-y-3 min-h-[120px] rounded-md transition-colors",
                        snapshot.isDraggingOver ? "bg-zinc-900/40" : "",
                      ].join(" ")}
                      data-testid={`column-${stage.name.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {items.length === 0 && !snapshot.isDraggingOver && (
                        <div className="mt-2 text-[11px] text-zinc-600 text-center py-8 border border-dashed border-zinc-900 rounded-md">
                          No deals in this stage
                        </div>
                      )}
                      {items.map((deal, idx) => (
                        <Draggable
                          draggableId={deal.id}
                          index={idx}
                          key={deal.id}
                        >
                          {(prov, snap) => (
                            <div
                              ref={prov.innerRef}
                              {...prov.draggableProps}
                              {...prov.dragHandleProps}
                              className={snap.isDragging ? "om-drag" : ""}
                            >
                              <DealCard
                                deal={deal}
                                stages={stages}
                                onUpdate={(patch) => onUpdate(deal.id, patch)}
                                onDelete={() => onDelete(deal.id)}
                              />
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </DealColumn>
            );
          })}
        </div>
      </DragDropContext>
    </div>
  );
}
