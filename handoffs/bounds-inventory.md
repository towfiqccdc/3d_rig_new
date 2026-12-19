# Room inventory for boundary review

Source audit of data/site-layout.json, the room builders in src and the room actions in routes.js found eight walk-in spaces and two F-key interiors. Coordinates are world X,Z in metres. Footprints are nominal X by Z. Door positions use the outer wall plane.

| Room | Centre | Footprint | Entry |
|---|---|---|---|
| Fire | -15.6,49.4 | 13.4 x 5.4 | -17.1,46.7 |
| Meeting and induction | 17,49.4 | 16 x 5.4 | 10.5,46.7 |
| Duty / guard cabin | -34.2,51.4 | 2.2 x 2.6 | near -33.6,50.1 |
| Driller cabin | -6.3,-1.78 | 2.4 x 3.8 | -6.3,0.12 on rig floor |
| West doghouse | -10.9,-2.125 | 3.8 x 6.45 | -9,-1.5 on rig floor |
| East doghouse | 10.9,-2.125 | 3.8 x 6.45 | 9,-1.5 on rig floor |
| Workshop 1 | -62,-6 | 5 x 9 | -59.5,-2.6 |
| Workshop 2 | -62,-16.5 | 5 x 9 | -59.5,-19.9 |
| VFD | 2.4,-23.8 | 3.4 x 9 | F near 4.1,-26.2 |
| Power house | -5.4,-23.8 | 8.4 x 15.6 | F near -1.2,-26.2 |

The rig floor is at Y 10.5. The two F rooms account for the extra -2.5 Z shift in routes.js. The induction screen has a separate F action inside the meeting room.

Closed shells include three 3 x 9.5 camp trailers at X -62 and Z 24.75, 36.75, 48.75, the 25 x 12 chemical store centred at -50,-42.5, mud logging and mud lab (2.6 x 12.2 at X 30.5 and 35.5, Z 20), oil stores (12 x 2.6 at X -3.5, Z -39.2 and -44.8), the Koomey unit (4.2 x 5 at -16.5,-9), and four solid 1.7 x 1.7 security posts at X +/-66.5 and Z +/-51.5. Exterior steps, decorative doors, roof access and cutaway interiors do not provide room entry.

Next, verify movement and collisions in all ten intended interiors. This inventory alone does not confirm movement.
