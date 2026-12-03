import {EventBus} from "../core/EventBus.js";
import {SimulationClock} from "../core/SimulationClock.js";
import {EntityRegistry} from "../core/EntityRegistry.js";
import {NeedsSystem} from "../npc/NeedsSystem.js";
import {ScheduleSystem} from "../npc/ScheduleSystem.js";
import {RelationshipGraph} from "../npc/RelationshipGraph.js";
import {MemoryStore} from "../npc/MemoryStore.js";
import {UtilityBrain} from "../npc/UtilityBrain.js";
import {BehaviorPlanner} from "../npc/BehaviorPlanner.js";
import {InteractionResolver} from "../npc/InteractionResolver.js";
import {DialogueEngine} from "../npc/DialogueEngine.js";
import {ConversationSystem} from "../npc/ConversationSystem.js";
import {NPCPerceptionSystem} from "../npc/NPCPerceptionSystem.js";
import {SocialNetworkAnalyzer} from "../npc/SocialNetworkAnalyzer.js";
import {CommunityGoalSystem} from "../community/CommunityGoalSystem.js";
import {GroupActivitySystem} from "../community/GroupActivitySystem.js";
import {HousingSystem} from "../life/HousingSystem.js";
import {HouseholdSystem} from "../life/HouseholdSystem.js";
import {HomeRoutineSystem} from "../life/HomeRoutineSystem.js";
import {AppointmentSystem} from "../life/AppointmentSystem.js";
import {NPCWalletSystem} from "../economy/NPCWalletSystem.js";
import {BudgetSystem} from "../economy/BudgetSystem.js";
import {MarketSystem} from "../economy/MarketSystem.js";
import {ShoppingSystem} from "../economy/ShoppingSystem.js";
import {UtilityBillingSystem} from "../economy/UtilityBillingSystem.js";
import {DailyLifeDirector} from "./DailyLifeDirector.js";
import {JobCatalog} from "../career/JobCatalog.js";
import {SkillSystem} from "../career/SkillSystem.js";
import {EmploymentSystem} from "../career/EmploymentSystem.js";
import {WorkScheduleSystem} from "../career/WorkScheduleSystem.js";
import {AttendanceSystem} from "../career/AttendanceSystem.js";
import {PayrollSystem} from "../career/PayrollSystem.js";
import {PerformanceSystem} from "../career/PerformanceSystem.js";
import {PromotionSystem} from "../career/PromotionSystem.js";
import {TrainingSystem} from "../career/TrainingSystem.js";
import {RecruitmentSystem} from "../career/RecruitmentSystem.js";
import {CareerDirector} from "./CareerDirector.js";
import {VehicleRegistry} from "../transport/VehicleRegistry.js";
import {VehicleOwnershipSystem} from "../transport/VehicleOwnershipSystem.js";
import {TransitNetwork} from "../transport/TransitNetwork.js";
import {BusStopSystem} from "../transport/BusStopSystem.js";
import {BusServiceSystem} from "../transport/BusServiceSystem.js";
import {TaxiDispatchSystem} from "../transport/TaxiDispatchSystem.js";
import {RoutePlanner} from "../transport/RoutePlanner.js";
import {TrafficFlowSystem} from "../transport/TrafficFlowSystem.js";
import {ParkingSystem} from "../transport/ParkingSystem.js";
import {CommuteDirector} from "../transport/CommuteDirector.js";
import {BehaviorDirector} from "./BehaviorDirector.js";
import {RoadNetwork} from "../infrastructure/RoadNetwork.js";
import {PedestrianNetwork} from "../infrastructure/PedestrianNetwork.js";
import {TrafficSignalSystem} from "../infrastructure/TrafficSignalSystem.js";
import {IntersectionSystem} from "../infrastructure/IntersectionSystem.js";
import {BridgeTunnelSystem} from "../infrastructure/BridgeTunnelSystem.js";
import {PowerGridSystem} from "../infrastructure/PowerGridSystem.js";
import {WaterSupplySystem} from "../infrastructure/WaterSupplySystem.js";
import {DrainageSystem} from "../infrastructure/DrainageSystem.js";
import {WasteManagementSystem} from "../infrastructure/WasteManagementSystem.js";
import {InfrastructureDirector} from "./InfrastructureDirector.js";
import {PublicFacilityRegistry} from "../services/PublicFacilityRegistry.js";
import {HealthcareSystem} from "../services/HealthcareSystem.js";
import {EducationSystem} from "../services/EducationSystem.js";
import {EmergencyServiceSystem} from "../services/EmergencyServiceSystem.js";
import {FireSafetySystem} from "../services/FireSafetySystem.js";
import {PublicSafetySystem} from "../services/PublicSafetySystem.js";
import {CivicRequestSystem} from "../services/CivicRequestSystem.js";
import {PermitSystem} from "../services/PermitSystem.js";
import {PublicServiceDirectory} from "../services/PublicServiceDirectory.js";
import {CityServicesDirector} from "./CityServicesDirector.js";
import {BusinessRegistry} from "../commerce/BusinessRegistry.js";
import {InventorySystem} from "../commerce/InventorySystem.js";
import {SupplyChainSystem} from "../commerce/SupplyChainSystem.js";
import {StoreSystem} from "../commerce/StoreSystem.js";
import {RestaurantSystem} from "../commerce/RestaurantSystem.js";
import {HotelSystem} from "../commerce/HotelSystem.js";
import {ManufacturingSystem} from "../commerce/ManufacturingSystem.js";
import {ContractSystem} from "../commerce/ContractSystem.js";
import {CustomerServiceSystem} from "../commerce/CustomerServiceSystem.js";
import {CommerceDirector} from "./CommerceDirector.js";
import {WeatherSystem} from "../environment/WeatherSystem.js";
import {DayNightSystem} from "../environment/DayNightSystem.js";
import {PlantEcologySystem} from "../environment/PlantEcologySystem.js";
import {AnimalSystem} from "../environment/AnimalSystem.js";
import {SeasonSystem} from "../environment/SeasonSystem.js";
import {BiomeSystem} from "../environment/BiomeSystem.js";
import {WaterBodySystem} from "../environment/WaterBodySystem.js";
import {AirQualitySystem} from "../environment/AirQualitySystem.js";
import {NoiseSystem} from "../environment/NoiseSystem.js";
import {WorldEcologyDirector} from "./WorldEcologyDirector.js";
import {BuildingRegistry} from "../building/BuildingRegistry.js";
import {BuildingConstructionSystem} from "../building/BuildingConstructionSystem.js";
import {BuildingUpgradeSystem} from "../building/BuildingUpgradeSystem.js";
import {ArchitectureStyleSystem} from "../building/ArchitectureStyleSystem.js";
import {InteriorSystem} from "../building/InteriorSystem.js";
import {FurniturePlacementSystem} from "../building/FurniturePlacementSystem.js";
import {BuildingDamageSystem} from "../building/BuildingDamageSystem.js";
import {BuildingMaintenanceSystem} from "../building/BuildingMaintenanceSystem.js";
import {ZoningSystem} from "../building/ZoningSystem.js";
import {CityPlanningDirector} from "./CityPlanningDirector.js";
import {WorldCoordinateSystem} from "../map/WorldCoordinateSystem.js";
import {TileGridSystem} from "../map/TileGridSystem.js";
import {TerrainSystem} from "../map/TerrainSystem.js";
import {ObjectPlacementSystem} from "../map/ObjectPlacementSystem.js";
import {CameraController} from "../map/CameraController.js";
import {PathfindingSystem} from "../map/PathfindingSystem.js";
import {MapInteractionSystem} from "../map/MapInteractionSystem.js";
import {WorldMapSystem} from "../map/WorldMapSystem.js";
import {WorldStreamingSystem} from "./WorldStreamingSystem.js";
import {WorldMapDirector} from "./WorldMapDirector.js";
import {WorldSimulationDirector} from "./WorldSimulationDirector.js";
import {ActivitySimulationDirector} from "./ActivitySimulationDirector.js";
import {LifeSimulationDirector} from "./LifeSimulationDirector.js";
import {LifeCycleDirector} from "./LifeCycleDirector.js";
import {PopulationSimulationDirector} from "./PopulationSimulationDirector.js";

import {LocalSaveStore} from "../persistence/LocalSaveStore.js";

export class WorldRuntime {
  constructor(){
    this.events=new EventBus();this.clock=new SimulationClock();this.entities=new EntityRegistry();
    this.needs=new NeedsSystem(this.entities,this.events);this.schedule=new ScheduleSystem(this.entities,this.events);
    this.relationships=new RelationshipGraph(this.events);this.memories=new MemoryStore(this.events);
    this.brain=new UtilityBrain();this.planner=new BehaviorPlanner();this.interactions=new InteractionResolver();
    this.dialogue=new DialogueEngine(this.relationships);this.conversations=new ConversationSystem(this.events,this.dialogue,this.relationships,this.memories,this.clock);
    this.perception=new NPCPerceptionSystem(this.entities);this.socialNetwork=new SocialNetworkAnalyzer(this.relationships);
    this.community=new CommunityGoalSystem(this.events);this.groups=new GroupActivitySystem(this.events);
    this.housing=new HousingSystem(this.events);this.households=new HouseholdSystem(this.events);this.chores=new HomeRoutineSystem(this.events);this.appointments=new AppointmentSystem(this.events);
    this.wallets=new NPCWalletSystem(this.events);this.budgets=new BudgetSystem();this.market=new MarketSystem(this.events);this.shopping=new ShoppingSystem();this.bills=new UtilityBillingSystem(this.events);
    this.jobCatalog=new JobCatalog();this.skills=new SkillSystem();this.employment=new EmploymentSystem(this.events,this.jobCatalog,this.skills);this.workSchedule=new WorkScheduleSystem(this.events,this.employment);this.attendance=new AttendanceSystem(this.events);this.payroll=new PayrollSystem(this.events,this.wallets);this.performance=new PerformanceSystem(this.events);this.promotions=new PromotionSystem(this.events,this.employment,this.performance,this.skills);this.training=new TrainingSystem(this.events,this.skills);this.recruitment=new RecruitmentSystem(this.events,this.employment,this.skills,this.jobCatalog);

    this.dailyLife=new DailyLifeDirector({clock:this.clock,entities:this.entities,housing:this.housing,households:this.households,chores:this.chores,appointments:this.appointments,wallets:this.wallets,budgets:this.budgets,market:this.market,shopping:this.shopping,bills:this.bills,events:this.events});
    this.behavior=new BehaviorDirector({registry:this.entities,perception:this.perception,planner:this.planner,interactions:this.interactions,conversations:this.conversations,events:this.events,clock:this.clock,relationships:this.relationships,needs:this.needs,memories:this.memories,brain:this.brain});
    this.career=new CareerDirector({clock:this.clock,entities:this.entities,employment:this.employment,schedule:this.workSchedule,attendance:this.attendance,payroll:this.payroll,performance:this.performance,promotions:this.promotions,training:this.training,events:this.events});
    this.vehicles=new VehicleRegistry();this.vehicleOwnership=new VehicleOwnershipSystem(this.events,this.vehicles);this.transit=new TransitNetwork();this.busStops=new BusStopSystem(this.transit,this.events);this.busService=new BusServiceSystem(this.transit,this.vehicles,this.events);this.taxis=new TaxiDispatchSystem(this.vehicles,this.events);this.routes=new RoutePlanner();this.traffic=new TrafficFlowSystem(this.events);this.parking=new ParkingSystem(this.events);
    this.commute=new CommuteDirector({clock:this.clock,entities:this.entities,employment:this.employment,housing:this.housing,planner:this.routes,events:this.events});
    this.roads=new RoadNetwork();this.pedestrians=new PedestrianNetwork();this.signals=new TrafficSignalSystem();this.intersections=new IntersectionSystem();this.structures=new BridgeTunnelSystem();this.power=new PowerGridSystem();this.water=new WaterSupplySystem();this.drainage=new DrainageSystem();this.waste=new WasteManagementSystem();
    this.roads.addNode({id:"home",name:"Khu dân cư"});this.roads.addNode({id:"center",name:"Trung tâm"});this.roads.addNode({id:"work",name:"Khu văn phòng"});
    this.roads.connect({id:"road-home-center",from:"home",to:"center",length:5,lanes:2,speed:40});this.roads.connect({id:"road-center-work",from:"center",to:"work",length:6,lanes:3,speed:50});
    this.pedestrians.addPath({id:"walk-home-center",from:"home",to:"center",length:1.2,surface:"sidewalk",accessible:true});this.pedestrians.addPath({id:"walk-center-work",from:"center",to:"work",length:1.5,surface:"crosswalk",accessible:true});
    this.signals.add({id:"signal-center",intersectionId:"junction-center",phases:[{name:"north-south-green",duration:35},{name:"all-red",duration:3},{name:"east-west-green",duration:30},{name:"all-red",duration:3}]});
    this.intersections.add({id:"junction-center",name:"Nút giao Trung tâm",signalId:"signal-center",roads:["road-home-center","road-center-work"]});
    this.structures.add({id:"bridge-river",name:"Cầu Sông Xanh",type:"bridge",capacity:80,condition:92,roadId:null});
    this.power.addSource({id:"grid-main",name:"Trạm điện khu vực",capacity:120});this.power.addConsumer({id:"power-homes",name:"Khu dân cư",demand:42,priority:1});this.power.addConsumer({id:"power-services",name:"Dịch vụ đô thị",demand:35,priority:2});
    this.water.addSource({id:"reservoir-main",name:"Bể chứa trung tâm",capacity:160});this.water.addConsumer({id:"water-homes",name:"Hộ dân",demand:65,priority:1});this.water.addConsumer({id:"water-public",name:"Công trình công cộng",demand:25,priority:2});
    this.drainage.addZone({id:"drain-center",name:"Khu trung tâm",capacity:90});this.drainage.addZone({id:"drain-home",name:"Khu dân cư",capacity:70});
    this.waste.addBin({id:"bin-center",name:"Thùng rác quảng trường",capacity:100,fill:28,zone:"central"});this.waste.addBin({id:"bin-home",name:"Thùng rác khu dân cư",capacity:100,fill:46,zone:"residential"});this.waste.addRoute({id:"route-sanitation-a",name:"Tuyến vệ sinh A",binIds:["bin-center","bin-home"]});
    this.infrastructure=new InfrastructureDirector({clock:this.clock,roads:this.roads,signals:this.signals,bridges:this.structures,power:this.power,water:this.water,drainage:this.drainage,waste:this.waste,events:this.events});
    this.facilities=new PublicFacilityRegistry();this.healthcare=new HealthcareSystem(this.events);this.education=new EducationSystem(this.events);this.emergency=new EmergencyServiceSystem(this.events);this.fireSafety=new FireSafetySystem(this.events);this.publicSafety=new PublicSafetySystem(this.events);this.civicRequests=new CivicRequestSystem(this.events);this.permits=new PermitSystem(this.events);this.serviceDirectory=new PublicServiceDirectory();
    this.facilities.add({id:"clinic-central",name:"Trạm y tế Trung tâm",type:"clinic",capacity:8,location:"Trung tâm"});this.facilities.add({id:"school-central",name:"Trường học Cộng đồng",type:"school",capacity:30,location:"Khu dân cư"});this.facilities.add({id:"civic-hall",name:"Trung tâm hành chính",type:"administration",capacity:12,location:"Quảng trường"});
    this.healthcare.addClinic({id:"clinic-central",name:"Trạm y tế Trung tâm",capacity:8,staff:3});this.education.addCourse({id:"digital-basics",title:"Kỹ năng số cơ bản",durationDays:4,skill:"digital",capacity:24});
    this.emergency.addStation({id:"station-central",name:"Trạm ứng cứu Trung tâm",type:"multi-service",location:"Trung tâm"});this.emergency.addUnit({id:"ambulance-01",stationId:"station-central",type:"medical"});this.emergency.addUnit({id:"firetruck-01",stationId:"station-central",type:"fire"});this.emergency.addUnit({id:"patrol-01",stationId:"station-central",type:"police"});
    this.publicSafety.addPatrol({id:"patrol-central",area:"Trung tâm",officers:3});this.serviceDirectory.add({id:"directory-health",name:"Chăm sóc sức khỏe ban đầu",category:"health",facilityId:"clinic-central"});this.serviceDirectory.add({id:"directory-education",name:"Đăng ký khóa học cộng đồng",category:"education",facilityId:"school-central"});this.serviceDirectory.add({id:"directory-civic",name:"Tiếp nhận phản ánh và thủ tục",category:"civic",facilityId:"civic-hall"});
    this.cityServices=new CityServicesDirector({clock:this.clock,education:this.education,emergency:this.emergency,events:this.events});
    this.businesses=new BusinessRegistry();this.inventory=new InventorySystem();this.supplyChain=new SupplyChainSystem(this.events);this.stores=new StoreSystem(this.events,this.businesses,this.inventory);this.restaurants=new RestaurantSystem(this.events,this.businesses);this.hotels=new HotelSystem(this.events,this.businesses);this.manufacturing=new ManufacturingSystem(this.events,this.inventory);this.contracts=new ContractSystem(this.events);this.customerService=new CustomerServiceSystem(this.events);
    this.businesses.register({id:"shop-central",name:"Cửa hàng Tiện ích NIAR",type:"shop",location:"Trung tâm",cash:800});
    this.businesses.register({id:"restaurant-central",name:"Nhà hàng Bếp NIAR",type:"restaurant",location:"Quảng trường",cash:1200});
    this.businesses.register({id:"hotel-central",name:"Khách sạn Riverside",type:"hotel",location:"Bờ sông",cash:2400});
    this.businesses.register({id:"supplier-central",name:"Kho cung ứng Thành phố",type:"supplier",location:"Khu công nghiệp",cash:5000});
    this.inventory.define("bottled-water","Nước đóng chai",40,"chai");this.inventory.define("rice","Gạo",60,"kg");this.inventory.define("meal-box","Suất ăn",0,"phần");
    this.hotels.addRoom({id:"room-101",businessId:"hotel-central",name:"Phòng 101",rate:85});this.hotels.addRoom({id:"room-102",businessId:"hotel-central",name:"Phòng 102",rate:110});
    this.manufacturing.defineRecipe({id:"recipe-meal",name:"Đóng gói suất ăn",inputs:[{itemId:"rice",quantity:2}],outputId:"meal-box",outputQty:4});
    this.supplyChain.order({id:"supply-rice-001",supplierId:"supplier-central",itemId:"rice",quantity:20,createdAt:0});
    this.contracts.create({id:"contract-supplier-shop",partyA:"supplier-central",partyB:"shop-central",description:"Cung ứng hàng tiêu dùng",value:600,dueDay:3});
    this.commerce=new CommerceDirector({clock:this.clock,businesses:this.businesses,restaurants:this.restaurants,hotels:this.hotels,contracts:this.contracts,events:this.events});
    this.weather=new WeatherSystem(this.events);this.dayNight=new DayNightSystem(this.clock,this.events);this.plants=new PlantEcologySystem(this.events);this.animals=new AnimalSystem(this.events);this.seasons=new SeasonSystem(this.clock,this.events);this.biomes=new BiomeSystem();this.waterBodies=new WaterBodySystem(this.events);this.airQuality=new AirQualitySystem(this.events);this.noise=new NoiseSystem(this.events);
    this.biomes.add({id:"biome-central",name:"Đô thị trung tâm",biome:"urban",area:12,vegetation:24,biodiversity:32});
    this.biomes.add({id:"biome-riverside",name:"Công viên ven sông",biome:"wetland",area:8,vegetation:78,biodiversity:72});
    this.plants.add({id:"tree-square-01",name:"Cây dầu quảng trường",species:"dipterocarp",zone:"biome-central",health:88,growth:62});
    this.plants.add({id:"mangrove-river-01",name:"Cụm cây ven sông",species:"mangrove",zone:"biome-riverside",health:94,growth:75});
    this.animals.add({id:"birds-park",species:"urban-birds",name:"Đàn chim công viên",population:18,habitat:"biome-riverside",food:78});
    this.animals.add({id:"fish-river",species:"river-fish",name:"Cá sông",population:42,habitat:"biome-riverside",food:72});
    this.waterBodies.add({id:"river-niar",name:"Sông NIAR",type:"river",volume:720,capacity:1000,quality:84});
    this.waterBodies.add({id:"lake-park",name:"Hồ Công viên",type:"lake",volume:320,capacity:500,quality:91});
    this.airQuality.addSource({id:"traffic-central",zone:"biome-central",emission:34});this.airQuality.addSource({id:"industry-edge",zone:"biome-riverside",emission:12});
    this.noise.addSource({id:"road-noise",zone:"biome-central",decibels:63});this.noise.addSource({id:"park-noise",zone:"biome-riverside",decibels:38});
    this.ecology=new WorldEcologyDirector({clock:this.clock,weather:this.weather,dayNight:this.dayNight,plants:this.plants,animals:this.animals,seasons:this.seasons,water:this.waterBodies,air:this.airQuality,noise:this.noise,biomes:this.biomes,events:this.events});
    this.buildings=new BuildingRegistry();this.zoning=new ZoningSystem();this.construction=new BuildingConstructionSystem(this.events,this.buildings);this.upgrades=new BuildingUpgradeSystem(this.events,this.buildings);this.architecture=new ArchitectureStyleSystem();this.interiors=new InteriorSystem();this.furniture=new FurniturePlacementSystem();this.buildingDamage=new BuildingDamageSystem(this.events,this.buildings);this.maintenance=new BuildingMaintenanceSystem(this.events,this.buildings);
    this.zoning.add({id:"zone-central",name:"Khu đô thị trung tâm",type:"mixed",area:30,maxHeight:40,density:.65});this.zoning.add({id:"zone-residential",name:"Khu dân cư",type:"residential",area:20,maxHeight:24,density:.55});this.zoning.add({id:"zone-commercial",name:"Khu thương mại",type:"commercial",area:18,maxHeight:55,density:.7});
    this.buildings.register({id:"building-home-a",name:"Chung cư A",type:"residential",zoneId:"zone-residential",levels:12,condition:94,status:"operational",footprint:5,capacity:36,style:"modern"});
    this.buildings.register({id:"building-plaza",name:"Trung tâm thương mại NIAR",type:"commercial",zoneId:"zone-commercial",levels:4,condition:98,status:"operational",footprint:7,capacity:80,style:"modern"});
    this.interiors.addRoom({id:"room-home-living",buildingId:"building-home-a",name:"Phòng khách căn hộ mẫu",type:"living",area:24});this.furniture.place({id:"furniture-sofa-01",roomId:"room-home-living",type:"sofa",name:"Ghế sofa",x:2,y:2});
    this.planning=new CityPlanningDirector({clock:this.clock,buildings:this.buildings,construction:this.construction,zoning:this.zoning,events:this.events});
    this.coordinates=new WorldCoordinateSystem(32);this.tileGrid=new TileGridSystem();this.terrain=new TerrainSystem(this.tileGrid);this.mapObjects=new ObjectPlacementSystem(this.tileGrid,this.events);this.camera=new CameraController();this.pathfinding=new PathfindingSystem(this.tileGrid,this.mapObjects);this.mapInteraction=new MapInteractionSystem(this.tileGrid,this.mapObjects,this.events);this.worldMap=new WorldMapSystem({grid:this.tileGrid,terrain:this.terrain,objects:this.mapObjects,events:this.events});this.worldMap.generateDemo();this.streaming=new WorldStreamingSystem(this.tileGrid);this.mapDirector=new WorldMapDirector({clock:this.clock,grid:this.tileGrid,objects:this.mapObjects,camera:this.camera,streaming:this.streaming,events:this.events});this.mapDirector.update();this.simulation=new WorldSimulationDirector({entities:this.entities,grid:this.tileGrid,objects:this.mapObjects,pathfinding:this.pathfinding,buildings:this.buildings,events:this.events});this.activities=new ActivitySimulationDirector({entities:this.entities,buildings:this.buildings,interiors:this.interiors,furniture:this.furniture,needs:this.needs,events:this.events});this.life=new LifeSimulationDirector({entities:this.entities,needs:this.needs,memories:this.memories,relationships:this.relationships,schedule:this.schedule,activities:this.activities,navigation:this.simulation.navigation,conversations:this.conversations,groups:this.groups,clock:this.clock,events:this.events,households:this.households,housing:this.housing});this.lifeCycle=new LifeCycleDirector({entities:this.entities,families:this.life.social.families,relationships:this.relationships,memories:this.memories,events:this.events,initializeResident:npc=>this.initializeResident(npc),maxPopulation:1000});this.population=new PopulationSimulationDirector({entities:this.entities,housing:this.housing,employment:this.employment,lifeCycle:this.lifeCycle,initializeResident:npc=>this.initializeResident(npc),events:this.events,maxPopulation:1000});






    this.vehicles.register({id:"bus-01",type:"bus",name:"Xe buýt tuyến A",x:0,y:0});this.vehicles.register({id:"taxi-01",type:"taxi",name:"Taxi 01",x:2,y:1});this.vehicles.register({id:"taxi-02",type:"taxi",name:"Taxi 02",x:8,y:3});
    this.transit.addStop({id:"stop-home",name:"Trạm Khu dân cư",x:0,y:0});this.transit.addStop({id:"stop-center",name:"Trạm Trung tâm",x:5,y:2});this.transit.addStop({id:"stop-office",name:"Trạm Khu văn phòng",x:10,y:5});this.transit.addRoute({id:"route-a",name:"Tuyến A · Khu dân cư - Văn phòng",stops:["stop-home","stop-center","stop-office"]});
    this.routes.connect("home","center",5);this.routes.connect("center","work",6);this.traffic.define("road-home-center",12);this.traffic.define("road-center-work",10);this.parking.addLot({id:"parking-center",name:"Bãi xe Trung tâm",capacity:12});
    this.saves=new LocalSaveStore();this.lastMinute=-1;this.transportLastMinute=-1;
    this.community.create({id:"campus-welcome",title:"Chào đón cư dân mới",description:"Cùng xây dựng một cộng đồng thân thiện.",target:12});
    this.housing.addHome({id:"home-a",name:"Căn hộ A-1204",capacity:3,rent:120});
    this.housing.addHome({id:"home-b",name:"Căn hộ B-0802",capacity:2,rent:95});
  }
  initializeResident(npc){this.wallets.open(npc.id,npc.money??250);this.skills.ensure(npc.id);this.budgets.set(npc.id,{dailyLimit:100,food:40,housing:35,leisure:15});}
  createNPC(options){return this.lifeCycle.createBirth(options)}
  getNPCPopulation(){const all=this.entities.all().filter(n=>n.kind==="npc");return {total:all.length,living:all.filter(n=>n.status!=="deceased").length,deceased:all.filter(n=>n.status==="deceased").length,limit:1000,available:Math.max(0,1000-all.length)}}
  tick(seconds){
    const elapsed=this.clock.advance(seconds);
    if(elapsed){this.needs.tick(elapsed);const absolute=(this.clock.day-1)*1440+this.clock.minuteOfDay;if(absolute!==this.lastMinute){this.schedule.update(this.clock.minuteOfDay);this.lastMinute=absolute}this.events.emit("world:tick",{clock:this.clock.snapshot(),elapsed})}
    this.dailyLife.tick();this.career.tick();const transportMinute=(this.clock.day-1)*1440+this.clock.minuteOfDay;if(transportMinute!==this.transportLastMinute){this.busService.advance();this.transportLastMinute=transportMinute}this.behavior.tick(seconds);this.infrastructure.tick();this.cityServices.tick();this.commerce.tick();this.ecology.tick();this.planning.tick();this.mapDirector.update();this.simulation.tick(seconds);this.activities.tick(seconds,this.simulation.navigation);this.life.tick(seconds,this.clock);this.lifeCycle.tick(this.clock.day,(this.clock.day-1)*1440+this.clock.minuteOfDay);this.population.tick(this.clock.day);
  }
  actForNPC(id){const npc=this.entities.get(id);if(!npc)return null;const action=this.brain.choose(npc);this.brain.execute(npc,action,this.needs);this.memories.remember(id,{tag:"autonomous_action",summary:`NPC tự chăm sóc: ${action}`,minute:(this.clock.day-1)*1440+this.clock.minuteOfDay});return action}
  meetNearest(id){
    const npc=this.entities.get(id),near=this.perception.nearby(id,12)[0]?.npc;if(!npc||!near)return null;
    const result=this.interactions.resolve(npc,near,"friendly_chat");if(!result)return null;
    this.relationships.change(npc.id,near.id,{affinity:result.affinity,trust:result.trust});
    this.needs.recover(npc.id,"social",result.socialA);this.needs.recover(near.id,"social",result.socialB);
    for(const [person,other] of [[npc,near],[near,npc]])this.memories.remember(person.id,{tag:"social_interaction",summary:result.text+" "+other.name,otherPersonId:other.id,minute:(this.clock.day-1)*1440+this.clock.minuteOfDay});
    this.events.emit("npc:social-interaction",result);return {other:near,result};
  }
  startConversation(aId,bId,topic="greeting"){const a=this.entities.get(aId),b=this.entities.get(bId);if(!a||!b)return null;return this.conversations.start(a,b,topic)}
  applyForBestJob(npcId){if(this.employment.get(npcId))return null;const candidates=this.jobCatalog.all().filter(job=>this.skills.bestFit(npcId,job)>=job.minSkill&&this.employment.count(job.id)<job.slots).sort((a,b)=>b.salary-a.salary);for(const job of candidates){const id="application-"+crypto.randomUUID();if(this.recruitment.apply(id,npcId,job.id)&&this.recruitment.decide(id,true)){const contract=this.employment.get(npcId);this.entities.update(npcId,{job:contract.title});return contract}}return null}
  trainResident(npcId,skill="technical"){const id="training-"+crypto.randomUUID();return this.training.enroll(id,npcId,skill,2)}
  reviewPromotion(npcId){return this.promotions.review(npcId)}
  promoteResident(npcId){const ok=this.promotions.promote(npcId);if(ok){const c=this.employment.get(npcId);this.entities.update(npcId,{job:c.title})}return ok}
  commuteToWork(npcId){const c=this.employment.get(npcId);if(!c)return null;return this.commute.request(npcId,{x:10,y:5,nodeId:"work"})}
  arriveAtWork(npcId){return this.commute.arrive(npcId)}
  callTaxi(npcId){const npc=this.entities.get(npcId),trip=this.commute.get(npcId);if(!npc)return null;return this.taxis.request(npcId,npc.position??{x:0,y:0},trip?.to??{x:10,y:5})}
  dispatchBus(){return this.busService.dispatch("route-a","bus-01")}
  boardBus(npcId,stopId="stop-home",routeId="route-a"){return this.busStops.board(npcId,stopId,routeId)}
  completeTaxi(rideId){return this.taxis.complete(rideId)}
  registerVehicleForNPC(npcId,vehicleId){return this.vehicleOwnership.registerOwner(npcId,vehicleId)}
  parkVehicle(vehicleId,lotId="parking-center"){return this.parking.park(vehicleId,lotId)}
  releaseVehicle(vehicleId){return this.parking.release(vehicleId)}
  purchase(npcId,itemId,quantity=1){const item=this.market.get(itemId),order=this.market.purchase(itemId,quantity);if(!item||!order)return null;if(!this.wallets.debit(npcId,order.total,"shopping:"+itemId)){this.market.setStock(itemId,item.stock);return null}this.shopping.add(npcId,itemId,quantity);this.events.emit("shopping:completed",{npcId,...order});return order}
  requestHealthcare(personId,need="general",severity=2){return this.healthcare.requestCare({id:"health-"+crypto.randomUUID(),personId,need,severity})}
  enrollCommunityCourse(personId,courseId="digital-basics"){return this.education.enroll(personId,courseId)}
  reportEmergency(type,location="Trung tâm",severity=2){return this.emergency.report({id:"incident-"+crypto.randomUUID(),type,location,severity})}
  reportCivicIssue(category,location,description,personId=null){return this.civicRequests.submit({id:"civic-"+crypto.randomUUID(),personId,category,location,description})}
  applyPermit(applicantId,type,location,details=""){return this.permits.apply({id:"permit-"+crypto.randomUUID(),applicantId,type,location,details})}
  createAppointment(npcId,title,minute,location="Khu sinh hoạt"){const id="appt-"+crypto.randomUUID();const offset=Math.max(0,Math.trunc(Number(minute)||0));const day=this.clock.day+Math.floor(offset/1440);return this.appointments.book({id,npcId,title,day,minute:offset%1440,location})}
  sellStoreItem(itemId="bottled-water",quantity=1,price=8){return this.stores.sell("shop-central",itemId,quantity,price)}
  placeRestaurantOrder(customerId,items=[{name:"Suất ăn",price:25,quantity:1}]){return this.restaurants.placeOrder({id:"restaurant-order-"+Date.now(),businessId:"restaurant-central",customerId,items})}
  bookHotelRoom(guestId,roomId="room-101",nights=1){return this.hotels.book({id:"hotel-booking-"+Date.now(),guestId,roomId,nights})}
  deliverSupply(orderId){return this.supplyChain.deliver(orderId,this.inventory)}
  startProduction(recipeId="recipe-meal"){return this.manufacturing.start("production-"+Date.now(),recipeId)}
  createSupportTicket(customerId,businessId="shop-central",message="Cần hỗ trợ đơn hàng"){return this.customerService.open({id:"support-"+Date.now(),customerId,businessId,message})}
  setWeather(type){return this.weather.set({type})}
  measureEnvironment(zoneId="biome-central"){return {air:this.airQuality.measure(zoneId,this.weather.state),noise:this.noise.measure(zoneId)}}
  enterHome(npcId){return this.activities.requestEntry(npcId,"entrance-home-a",this.simulation.navigation)}
  exitBuilding(npcId){return this.activities.exit(npcId)}
  moveInside(npcId,x=2,y=1){return this.activities.moveInside(npcId,x,y)}
  useFurniture(npcId,objectId="furniture-sofa-01"){return this.activities.useFurniture(npcId,objectId)}
  setNPCDestination(npcId,pointId){return this.simulation.setDestination(npcId,pointId)}
  moveNPCToTile(npcId,x,y){const npc=this.entities.get(npcId);if(!npc)return false;return this.simulation.navigation.setDestination(npcId,npc.position??{x:0,y:0},{x,y})}
  findMapPath(start,goal){return this.pathfinding.find(start,goal)}
  selectMapTile(x,y){return this.mapInteraction.select(x,y)}
  placeMapObject(v){return this.mapObjects.place(v)}
  panMap(dx,dy){const c=this.camera.pan(dx,dy);this.mapDirector.update();return c}
  zoomMap(factor,point){const c=this.camera.zoomAt(factor,point);this.mapDirector.update();return c}
  planBuilding(v){return this.planning.plan(v)}
  startBuildingProject(buildingId,cost=500,requiredWork=10){return this.construction.start({id:"construction-"+Date.now(),buildingId,cost,requiredWork})}
  advanceBuildingProject(projectId,work=1){return this.construction.advance(projectId,work)}
  upgradeBuilding(buildingId,levels=1){return this.upgrades.upgrade(buildingId,levels)}
  applyBuildingStyle(buildingId,styleId){return this.architecture.apply(buildingId,styleId,this.buildings)}
  reportBuildingDamage(buildingId,amount,reason){return this.buildingDamage.apply(buildingId,amount,reason)}
  scheduleBuildingMaintenance(buildingId,cost=100){return this.maintenance.schedule({id:"maintenance-"+Date.now(),buildingId,cost})}
  completeBuildingMaintenance(jobId){return this.maintenance.complete(jobId)}
  save(){return this.saves.save({clock:this.clock.snapshot(),entities:this.entities.snapshot(),relationships:this.relationships.snapshot(),memories:this.memories.snapshot(),community:this.community.snapshot(),groups:this.groups.snapshot(),conversations:this.conversations.snapshot(),housing:this.housing.snapshot(),households:this.households.snapshot(),chores:this.chores.snapshot(),appointments:this.appointments.snapshot(),wallets:this.wallets.snapshot(),budgets:this.budgets.snapshot(),market:this.market.snapshot(),shopping:this.shopping.snapshot(),bills:this.bills.snapshot(),skills:this.skills.snapshot(),employment:this.employment.snapshot(),attendance:this.attendance.snapshot(),payroll:this.payroll.snapshot(),performance:this.performance.snapshot(),training:this.training.snapshot(),applications:this.recruitment.snapshot(),career:this.career.snapshot(),vehicles:this.vehicles.snapshot(),vehicleOwners:this.vehicleOwnership.snapshot(),transit:this.transit.snapshot(),buses:this.busService.snapshot(),taxis:this.taxis.snapshot(),traffic:this.traffic.snapshot(),parking:this.parking.snapshot(),commutes:this.commute.snapshot(),roads:this.roads.snapshot(),pedestrians:this.pedestrians.snapshot(),signals:this.signals.snapshot(),intersections:this.intersections.snapshot(),structures:this.structures.snapshot(),power:this.power.snapshot(),water:this.water.snapshot(),drainage:this.drainage.snapshot(),waste:this.waste.snapshot(),infrastructure:this.infrastructure.snapshot(),facilities:this.facilities.snapshot(),healthcare:this.healthcare.snapshot(),education:this.education.snapshot(),emergency:this.emergency.snapshot(),fireSafety:this.fireSafety.snapshot(),publicSafety:this.publicSafety.snapshot(),civicRequests:this.civicRequests.snapshot(),permits:this.permits.snapshot(),serviceDirectory:this.serviceDirectory.snapshot(),cityServices:this.cityServices.snapshot(),businesses:this.businesses.snapshot(),inventory:this.inventory.snapshot(),supplyChain:this.supplyChain.snapshot(),storeSales:this.stores.snapshot(),restaurantOrders:this.restaurants.snapshot(),hotels:this.hotels.snapshot(),manufacturing:this.manufacturing.snapshot(),contracts:this.contracts.snapshot(),supportTickets:this.customerService.snapshot(),commerce:this.commerce.snapshot(),weather:this.weather.snapshot(),dayNight:this.dayNight.snapshot(),plants:this.plants.snapshot(),animals:this.animals.snapshot(),seasons:this.seasons.snapshot(),biomes:this.biomes.snapshot(),waterBodies:this.waterBodies.snapshot(),airQuality:this.airQuality.snapshot(),noise:this.noise.snapshot(),ecology:this.ecology.snapshot(),buildings:this.buildings.snapshot(),construction:this.construction.snapshot(),upgrades:this.upgrades.snapshot(),interiors:this.interiors.snapshot(),furniture:this.furniture.snapshot(),buildingDamage:this.buildingDamage.snapshot(),maintenance:this.maintenance.snapshot(),zoning:this.zoning.snapshot(),planning:this.planning.snapshot(),mapTiles:this.tileGrid.snapshot(),mapObjects:this.mapObjects.snapshot(),camera:this.camera.snapshot(),streaming:this.streaming.snapshot(),mapDirector:this.mapDirector.snapshot(),simulation:this.simulation.snapshot(),activities:this.activities.snapshot(),life:this.life.snapshot(),lifeCycle:this.lifeCycle.snapshot(),population:this.population.snapshot()})}
  load(){
    const d=this.saves.load();if(!d)return false;
    this.clock.restore(d.clock);this.entities.restore(d.entities);this.relationships.restore(d.relationships);this.memories.restore(d.memories);
    this.community.restore(d.community??[]);if(!this.community.get("campus-welcome"))this.community.create({id:"campus-welcome",title:"Chào đón cư dân mới",description:"Cùng xây dựng một cộng đồng thân thiện.",target:12});
    this.groups.restore(d.groups??[]);this.conversations.restore(d.conversations??[]);
    this.housing.restore(d.housing??[]);if(!this.housing.all().length){this.housing.addHome({id:"home-a",name:"Căn hộ A-1204",capacity:3,rent:120});this.housing.addHome({id:"home-b",name:"Căn hộ B-0802",capacity:2,rent:95});}this.households.restore(d.households??[]);this.chores.restore(d.chores??[]);this.appointments.restore(d.appointments??[]);
    this.wallets.restore(d.wallets??[]);this.skills.restore(d.skills??[]);this.employment.restore(d.employment??[]);this.attendance.restore(d.attendance??[]);this.payroll.restore(d.payroll??[]);this.performance.restore(d.performance??[]);this.training.restore(d.training??[]);this.recruitment.restore(d.applications??[]);this.career.restore(d.career??{});this.vehicles.restore(d.vehicles??[]);this.vehicleOwnership.restore(d.vehicleOwners??[]);this.transit.restore(d.transit??{stops:[{id:"stop-home",name:"Trạm Khu dân cư",x:0,y:0},{id:"stop-center",name:"Trạm Trung tâm",x:5,y:2},{id:"stop-office",name:"Trạm Khu văn phòng",x:10,y:5}],routes:[{id:"route-a",name:"Tuyến A",stops:["stop-home","stop-center","stop-office"]}]});this.busService.restore(d.buses??[]);this.taxis.restore(d.taxis??[]);this.traffic.restore(d.traffic??[]);this.parking.restore(d.parking??{});this.commute.restore(d.commutes??[]);this.roads.restore(d.roads??this.roads.snapshot());this.pedestrians.restore(d.pedestrians??this.pedestrians.snapshot());this.signals.restore(d.signals??this.signals.snapshot());this.intersections.restore(d.intersections??this.intersections.snapshot());this.structures.restore(d.structures??this.structures.snapshot());this.power.restore(d.power??this.power.snapshot());this.water.restore(d.water??this.water.snapshot());this.drainage.restore(d.drainage??this.drainage.snapshot());this.waste.restore(d.waste??this.waste.snapshot());this.infrastructure.restore(d.infrastructure??{});this.facilities.restore(d.facilities??this.facilities.snapshot());this.healthcare.restore(d.healthcare??this.healthcare.snapshot());this.education.restore(d.education??this.education.snapshot());this.emergency.restore(d.emergency??this.emergency.snapshot());this.fireSafety.restore(d.fireSafety??this.fireSafety.snapshot());this.publicSafety.restore(d.publicSafety??this.publicSafety.snapshot());this.civicRequests.restore(d.civicRequests??[]);this.permits.restore(d.permits??[]);this.serviceDirectory.restore(d.serviceDirectory??this.serviceDirectory.snapshot());this.cityServices.restore(d.cityServices??{});this.businesses.restore(d.businesses??this.businesses.snapshot());this.inventory.restore(d.inventory??this.inventory.snapshot());this.supplyChain.restore(d.supplyChain??[]);this.stores.restore(d.storeSales??[]);this.restaurants.restore(d.restaurantOrders??[]);this.hotels.restore(d.hotels??this.hotels.snapshot());this.manufacturing.restore(d.manufacturing??this.manufacturing.snapshot());this.contracts.restore(d.contracts??[]);this.customerService.restore(d.supportTickets??[]);this.commerce.restore(d.commerce??{});this.weather.restore(d.weather??{});this.dayNight.restore(d.dayNight??{});this.plants.restore(d.plants??this.plants.snapshot());this.animals.restore(d.animals??this.animals.snapshot());this.seasons.restore(d.seasons??{});this.biomes.restore(d.biomes??this.biomes.snapshot());this.waterBodies.restore(d.waterBodies??this.waterBodies.snapshot());this.airQuality.restore(d.airQuality??this.airQuality.snapshot());this.noise.restore(d.noise??this.noise.snapshot());this.ecology.restore(d.ecology??{});this.buildings.restore(d.buildings??this.buildings.snapshot());this.construction.restore(d.construction??[]);this.upgrades.restore(d.upgrades??[]);this.interiors.restore(d.interiors??this.interiors.snapshot());this.furniture.restore(d.furniture??this.furniture.snapshot());this.buildingDamage.restore(d.buildingDamage??[]);this.maintenance.restore(d.maintenance??[]);this.zoning.restore(d.zoning??this.zoning.snapshot());this.planning.restore(d.planning??{});if(d.mapTiles)this.tileGrid.restore(d.mapTiles);if(d.mapObjects)this.mapObjects.restore(d.mapObjects);this.camera.restore(d.camera??{});this.streaming.restore(d.streaming??[]);this.mapDirector.restore(d.mapDirector??{});this.simulation.restore(d.simulation??{});this.activities.restore(d.activities??{});this.life.restore(d.life??{});this.lifeCycle.restore(d.lifeCycle??{});this.population.restore(d.population??{});this.budgets.restore(d.budgets??[]);this.market.restore(d.market??[]);this.shopping.restore(d.shopping??[]);this.bills.restore(d.bills??[]);
    if(!this.vehicles.all().length){this.vehicles.register({id:"bus-01",type:"bus",name:"Xe buýt tuyến A",x:0,y:0});this.vehicles.register({id:"taxi-01",type:"taxi",name:"Taxi 01",x:2,y:1});this.vehicles.register({id:"taxi-02",type:"taxi",name:"Taxi 02",x:8,y:3});}if(!this.transit.stops().length){this.transit.addStop({id:"stop-home",name:"Trạm Khu dân cư",x:0,y:0});this.transit.addStop({id:"stop-center",name:"Trạm Trung tâm",x:5,y:2});this.transit.addStop({id:"stop-office",name:"Trạm Khu văn phòng",x:10,y:5});this.transit.addRoute({id:"route-a",name:"Tuyến A",stops:["stop-home","stop-center","stop-office"]});}if(!this.parking.lots().length)this.parking.addLot({id:"parking-center",name:"Bãi xe Trung tâm",capacity:12});for(const npc of this.entities.all().filter(n=>n.kind==="npc"))this.wallets.open(npc.id,npc.money??250);
    this.lastMinute=(this.clock.day-1)*1440+this.clock.minuteOfDay;this.dailyLife.lastDay=this.clock.day;this.dailyLife.lastMinute=this.clock.minuteOfDay;this.career.lastDay=this.clock.day;this.career.lastMinute=this.clock.minuteOfDay;this.transportLastMinute=(this.clock.day-1)*1440+this.clock.minuteOfDay;this.events.emit("world:loaded",{});return true;
  }
}