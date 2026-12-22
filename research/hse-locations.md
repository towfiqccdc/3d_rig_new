# Inspection locations in the walkthrough

These are proposed standing points [x,y,z] in world metres. Ground y is nominal. Check clearance in the running scene before use. Proxy means the named installation was not independently identified in the model. No proxy confirms equipment availability.

Base coordinates come from data/site-layout.json. Paths below are relative to src. simulations/mud-system.js lines 5 and 46–63 apply x −4.5 and z −3 to local tank equipment. character/routes.js moves the power house and VFD back 2.5 along z. Rooms rotated π/2 map local (x,z) to (z,−x).

| # | Stop | Point | Source and rationale |
|---|---|---|---|
|1|Gate|[-41,0.2,59]|environment/gate.js gate centre (−41,61.5), inside barrier|
|2|Duty room|[-37,0.2,51.4]|Proxy at guard cabin (−34.2,51.4), environment/entrance.js|
|3|Material room|[-58,0.2,-19.9]|Proxy at workshop B door, equipment/workshops.js lines 1–2 and core/site-layout.js|
|4|Fire equipment room|[-17.1,0.2,45]|equipment/fire-room.js lines 3–9, door x offset −1.5, front z 46.7|
|5|Repair shop|[-58,0.2,-2.6]|Workshop A door, equipment/workshops.js lines 1–2,44–74 bench and drill|
|6|BOP remote unit|[-15.5,0.2,-5]|equipment/power/koomey.js lines 2–4, front door local (1,2.5)|
|7|Pipe rack|[-8,0.2,49.4]|Raised western stack at −4.1, equipment/pipe-yard.js lines 19–26|
|8|Kill manifold|[-12,0.2,-2.8]|Proxy by kill connection (−11,−1.6), equipment/well-control.js lines 49–52|
|9|Wellhead BOP|[0,0.2,6]|equipment/well-control.js lines 14–30, positive z side of 7 m cellar|
|10|Choke manifold|[15.9,0.2,4.3]|equipment/mud/choke-manifold.js line 4, local (20.4,4.2)|
|11|Mud gas separator|[19.7,0.2,8.6]|equipment/mud/gas-separator.js line 2, local (24.2,8.5)|
|12|Rig floor|[7.2,10.5,8.2]|Front stairs at (7.2,9.5), floorHeight and stairs in layout|
|13|Circulating tanks|[24.9,0.2,8]|equipment/mud/mud-tank.js line 31, tank 1 positive z stair side|
|14|Mud pumps|[14.7,0.2,-36]|equipment/mud/mud-pump.js triplexPorts and layout pumpStations at world z −30 and −33.2|
|15|Weighting house|[16.5,0.2,-23.3]|Proxy near hopper on mixing train, equipment/mud/hopper.js lines 3–9, local (24,−20.3)|
|16|Mud material house|[-50,0.2,-34]|Proxy by chemical store, environment/security-and-storage.js chemStore, z edge −36.5|
|17|Reserve tanks|[16.4,0.2,-15.6]|equipment/mud/mud-tank.js line 49, tank 4 local (24,−12.6)|
|18|Generator house|[0,0.2,-26.2]|equipment/power/generator-room.js lines 2–4 and character/routes.js roomNear, door local (2.4,4.2)|
|19|R/RCC/MCC|[5.8,0.2,-26.2]|Partial proxy at VFD room with MCC, equipment/power/vfd.js lines 2–6|
|20|Air supply|[-0.2,0.2,-30.4]|Compressor end of shared power house, equipment/power/generator-room.js lines 47–62, local x 2.9 and 5.5|
|21|Oil basket house|[-9,0.2,-34]|Proxy near oil storage, equipment/oil-storage.js and equipment/diesel-yard.js line 5, yard edge −35.4|
|22|Sub basket house|[8,0.2,49.4]|Proxy at eastern raised rack, equipment/pipe-yard.js lines 19–26|
|23|Fire sand|[-11,0.2,45]|Proxy along fire room frontage, equipment/fire-room.js lines 3–9|
|24|Monkey board escape device|[-5,37.7,7.2]|character/routes.js escNear and equipment/monkey-board.js line 6, 10.5 + 27.2|
|25|Rig floor slide|[-10.2,10.5,5.2]|character/routes.js nearSlideGate interaction range|
|26|V-door catwalk|[0,0.2,33]|equipment/pipe-yard.js lines 4–9, centre gap at z 31.75|
|27|Drill pipe rack|[8,0.2,25.8]|Ground stack at (3.9,25.8), equipment/pipe-yard.js lines 19–26|
|28|Fuel and water|[4,0.2,-34]|Partial proxy at diesel yard, equipment/diesel-yard.js line 5. Water installation unconfirmed|
|29|Clean production|[27,0.2,5]|Proxy near disposal pit corner (27.7,2.4), equipment/mud/disposal-pit.js lines 2–5|
|30|Camp|[-56,0.2,36.75]|environment/camp.js trailer at (−62,36.75)|
