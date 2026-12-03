import { NPCWellbeingModule } from "./NPCWellbeingModule.js";
import { NPCVitalStatsSystem } from "./NPCVitalStatsSystem.js";
import { NPCHealthConditionSystem } from "./NPCHealthConditionSystem.js";
import { NPCInjurySystem } from "./NPCInjurySystem.js";
import { NPCIllnessSystem } from "./NPCIllnessSystem.js";
import { NPCImmunitySystem } from "./NPCImmunitySystem.js";
import { NPCRecoverySystem } from "./NPCRecoverySystem.js";
import { NPCPainSystem } from "./NPCPainSystem.js";
import { NPCFatigueSystem } from "./NPCFatigueSystem.js";
import { NPCSleepDebtSystem } from "./NPCSleepDebtSystem.js";
import { NPCSleepScheduleSystem } from "./NPCSleepScheduleSystem.js";
import { NPCSleepQualitySystem } from "./NPCSleepQualitySystem.js";
import { NPCHungerSystem } from "./NPCHungerSystem.js";
import { NPCNutritionSystem } from "./NPCNutritionSystem.js";
import { NPCHydrationSystem } from "./NPCHydrationSystem.js";
import { NPCThirstSystem } from "./NPCThirstSystem.js";
import { NPCHygieneSystem } from "./NPCHygieneSystem.js";
import { NPCBathroomNeedsSystem } from "./NPCBathroomNeedsSystem.js";
import { NPCComfortSystem } from "./NPCComfortSystem.js";
import { NPCTemperatureRegulationSystem } from "./NPCTemperatureRegulationSystem.js";
import { NPCWeatherExposureSystem } from "./NPCWeatherExposureSystem.js";
import { NPCStaminaSystem } from "./NPCStaminaSystem.js";
import { NPCEnergySystem } from "./NPCEnergySystem.js";
import { NPCStressLoadSystem } from "./NPCStressLoadSystem.js";
import { NPCBurnoutSystem } from "./NPCBurnoutSystem.js";
import { NPCMentalWellbeingSystem } from "./NPCMentalWellbeingSystem.js";
import { NPCRelaxationSystem } from "./NPCRelaxationSystem.js";
import { NPCExerciseSystem } from "./NPCExerciseSystem.js";
import { NPCFitnessProgressSystem } from "./NPCFitnessProgressSystem.js";
import { NPCMobilitySystem } from "./NPCMobilitySystem.js";
import { NPCDisabilitySupportSystem } from "./NPCDisabilitySupportSystem.js";
import { NPCAccessibilityNeedsSystem } from "./NPCAccessibilityNeedsSystem.js";
import { NPCMedicationScheduleSystem } from "./NPCMedicationScheduleSystem.js";
import { NPCTreatmentPlanSystem } from "./NPCTreatmentPlanSystem.js";
import { NPCFirstAidSystem } from "./NPCFirstAidSystem.js";
import { NPCHealthRiskSystem } from "./NPCHealthRiskSystem.js";
import { NPCHealthHistorySystem } from "./NPCHealthHistorySystem.js";
import { NPCWellbeingGoalSystem } from "./NPCWellbeingGoalSystem.js";
import { NPCHabitTrackingSystem } from "./NPCHabitTrackingSystem.js";
import { NPCRoutineAdherenceSystem } from "./NPCRoutineAdherenceSystem.js";
import { NPCCaregiverSystem } from "./NPCCaregiverSystem.js";
import { NPCEmergencyResponseSystem } from "./NPCEmergencyResponseSystem.js";
import { NPCHealthServiceSystem } from "./NPCHealthServiceSystem.js";
import { NPCClinicQueueSystem } from "./NPCClinicQueueSystem.js";
import { NPCMedicalResourceSystem } from "./NPCMedicalResourceSystem.js";
import { NPCHealthInsuranceSystem } from "./NPCHealthInsuranceSystem.js";
import { NPCWellbeingAssessmentSystem } from "./NPCWellbeingAssessmentSystem.js";
import { NPCNeedsPrioritySystem } from "./NPCNeedsPrioritySystem.js";
import { NPCWellbeingRulesSystem } from "./NPCWellbeingRulesSystem.js";

// Batch 20 coordinator for existing resident entities. No NPC spawning is performed.
export class NPCWellbeingDirector extends NPCWellbeingModule {
 constructor(deps={}){super({...deps,key:"wellbeing-director",maxRecords:1000});this.modules={
   NPCVitalStatsSystem:new NPCVitalStatsSystem(deps),
   NPCHealthConditionSystem:new NPCHealthConditionSystem(deps),
   NPCInjurySystem:new NPCInjurySystem(deps),
   NPCIllnessSystem:new NPCIllnessSystem(deps),
   NPCImmunitySystem:new NPCImmunitySystem(deps),
   NPCRecoverySystem:new NPCRecoverySystem(deps),
   NPCPainSystem:new NPCPainSystem(deps),
   NPCFatigueSystem:new NPCFatigueSystem(deps),
   NPCSleepDebtSystem:new NPCSleepDebtSystem(deps),
   NPCSleepScheduleSystem:new NPCSleepScheduleSystem(deps),
   NPCSleepQualitySystem:new NPCSleepQualitySystem(deps),
   NPCHungerSystem:new NPCHungerSystem(deps),
   NPCNutritionSystem:new NPCNutritionSystem(deps),
   NPCHydrationSystem:new NPCHydrationSystem(deps),
   NPCThirstSystem:new NPCThirstSystem(deps),
   NPCHygieneSystem:new NPCHygieneSystem(deps),
   NPCBathroomNeedsSystem:new NPCBathroomNeedsSystem(deps),
   NPCComfortSystem:new NPCComfortSystem(deps),
   NPCTemperatureRegulationSystem:new NPCTemperatureRegulationSystem(deps),
   NPCWeatherExposureSystem:new NPCWeatherExposureSystem(deps),
   NPCStaminaSystem:new NPCStaminaSystem(deps),
   NPCEnergySystem:new NPCEnergySystem(deps),
   NPCStressLoadSystem:new NPCStressLoadSystem(deps),
   NPCBurnoutSystem:new NPCBurnoutSystem(deps),
   NPCMentalWellbeingSystem:new NPCMentalWellbeingSystem(deps),
   NPCRelaxationSystem:new NPCRelaxationSystem(deps),
   NPCExerciseSystem:new NPCExerciseSystem(deps),
   NPCFitnessProgressSystem:new NPCFitnessProgressSystem(deps),
   NPCMobilitySystem:new NPCMobilitySystem(deps),
   NPCDisabilitySupportSystem:new NPCDisabilitySupportSystem(deps),
   NPCAccessibilityNeedsSystem:new NPCAccessibilityNeedsSystem(deps),
   NPCMedicationScheduleSystem:new NPCMedicationScheduleSystem(deps),
   NPCTreatmentPlanSystem:new NPCTreatmentPlanSystem(deps),
   NPCFirstAidSystem:new NPCFirstAidSystem(deps),
   NPCHealthRiskSystem:new NPCHealthRiskSystem(deps),
   NPCHealthHistorySystem:new NPCHealthHistorySystem(deps),
   NPCWellbeingGoalSystem:new NPCWellbeingGoalSystem(deps),
   NPCHabitTrackingSystem:new NPCHabitTrackingSystem(deps),
   NPCRoutineAdherenceSystem:new NPCRoutineAdherenceSystem(deps),
   NPCCaregiverSystem:new NPCCaregiverSystem(deps),
   NPCEmergencyResponseSystem:new NPCEmergencyResponseSystem(deps),
   NPCHealthServiceSystem:new NPCHealthServiceSystem(deps),
   NPCClinicQueueSystem:new NPCClinicQueueSystem(deps),
   NPCMedicalResourceSystem:new NPCMedicalResourceSystem(deps),
   NPCHealthInsuranceSystem:new NPCHealthInsuranceSystem(deps),
   NPCWellbeingAssessmentSystem:new NPCWellbeingAssessmentSystem(deps),
   NPCNeedsPrioritySystem:new NPCNeedsPrioritySystem(deps),
   NPCWellbeingRulesSystem:new NPCWellbeingRulesSystem(deps)
  }}
 getModule(name){return this.modules[name]??null}
 ensureResident(npcId){if(npcId==null)return null;const result={npcId,attached:[]};for(const [name,module] of Object.entries(this.modules)){if(module.ensure(npcId))result.attached.push(name)}return result}
 tick(minutes=1,activeNpcIds=[]){const elapsed=Math.max(0,Math.min(1440,Number(minutes)||0));const ids=Array.isArray(activeNpcIds)?activeNpcIds.slice(0,1000):[];for(const module of Object.values(this.modules))module.tick(elapsed);return {elapsed,processed:ids.length,modules:Object.keys(this.modules).length}}
 snapshot(){const modules={};for(const [name,module] of Object.entries(this.modules))modules[name]=module.snapshot();return {key:this.key,modules}}
 restore(state={}){for(const [name,module] of Object.entries(this.modules))if(state.modules?.[name])module.restore(state.modules[name]);return true}
}
