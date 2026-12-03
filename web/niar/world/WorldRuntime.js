import {EventBus} from "../core/EventBus.js";
import {SimulationClock} from "../core/SimulationClock.js";
import {EntityRegistry} from "../core/EntityRegistry.js";
import {NeedsSystem} from "../npc/NeedsSystem.js";
import {ScheduleSystem} from "../npc/ScheduleSystem.js";
import {RelationshipGraph} from "../npc/RelationshipGraph.js";
import {MemoryStore} from "../npc/MemoryStore.js";
import {UtilityBrain} from "../npc/UtilityBrain.js";
import {LocalSaveStore} from "../persistence/LocalSaveStore.js";
export class WorldRuntime {
  constructor(){this.events=new EventBus();this.clock=new SimulationClock();this.entities=new EntityRegistry();this.needs=new NeedsSystem(this.entities,this.events);this.schedule=new ScheduleSystem(this.entities,this.events);this.relationships=new RelationshipGraph(this.events);this.memories=new MemoryStore(this.events);this.brain=new UtilityBrain();this.saves=new LocalSaveStore();this.lastMinute=-1}
  tick(seconds){const elapsed=this.clock.advance(seconds);if(!elapsed)return;this.needs.tick(elapsed);const absolute=(this.clock.day-1)*1440+this.clock.minuteOfDay;if(absolute!==this.lastMinute){this.schedule.update(this.clock.minuteOfDay);this.lastMinute=absolute}this.events.emit("world:tick",{clock:this.clock.snapshot(),elapsed})}
  actForNPC(id){const npc=this.entities.get(id);if(!npc)return null;const action=this.brain.choose(npc);this.brain.execute(npc,action,this.needs);this.memories.remember(id,{tag:"autonomous_action",summary:`NPC tự chăm sóc: ${action}`,minute:(this.clock.day-1)*1440+this.clock.minuteOfDay});return action}
  save(){return this.saves.save({clock:this.clock.snapshot(),entities:this.entities.snapshot(),relationships:this.relationships.snapshot(),memories:this.memories.snapshot()})}
  load(){const d=this.saves.load();if(!d)return false;this.clock.restore(d.clock);this.entities.restore(d.entities);this.relationships.restore(d.relationships);this.memories.restore(d.memories);this.lastMinute=(this.clock.day-1)*1440+this.clock.minuteOfDay;this.events.emit("world:loaded",{});return true}
}