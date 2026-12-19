# Surface blowout preventer assembly

Rig_HSE · Component study 01 · December 2026

**Scope.** A teaching model of the rig’s above-ground stack. It shows the sealing mechanisms and their relationships. Dimensions fit the existing scene. The model has no assigned working pressure, validated shear capacity, fabrication tolerances or certified configuration. Never use its motion or geometry to operate, size, repair or test pressure equipment.

## What the BOP does

The drilling fluid normally provides hydrostatic control. If the well takes an influx, the well-control system provides additional barriers and controlled flow paths. The BOP can close a selected path through the bore or around a tubular. The stack alone does not remove an influx or restore hydrostatic balance. The approved well program governs the response. [1, 2]

There are two distinct pressure systems. Well fluids act inside the wellhead, stack bore and connected well-control lines. Hydraulic control fluid moves pistons in separate chambers. The BOP working pressure is distinct from operator hydraulic pressure. The model's slider is a fraction of travel, never a pressure indication. [1, 2]

## Construction from the bottom up

| Position | Principal components | What to look for |
|---|---|---|
| Below the model | Conductor, casing head and wellhead connection | Existing rig geometry supports and aligns the stack. This is a boundary of the model. |
| 01 Drilling spool | Vertical barrel, upper and lower connections, opposing side outlets, flange hardware | The through-bore aligns with the stack. Choke and kill connections leave the barrel laterally. The model retains the rig's outlet elevation. [1, 2] |
| 02 Lower pipe ram | Lower cavity of a double housing, paired bonnets and operators, two profiled blocks, face packers, top seals | In top view the two semicircular openings surround the pipe. This is a fixed-size ram illustration. A matching pipe outside diameter is essential. [3, 4] |
| 03 Blind ram | Upper cavity of the same housing, separate opposing operators and flat sealing faces | The study removes the string at this level. Blind rams have no pipe recess and no shear blade. They are shown closing on an empty bore only. [3, 5] |
| 04 Upper pipe ram | Separate single housing with a second pair of pipe rams | This preserves the original viewer’s third ram function. The diagram is one illustrative arrangement. Other sites can have different orders and ram types. [1, 6] |
| 05 Annular | Lower housing, guide, operating piston, chamber space, seals, packing, reinforcement, wear ring, bolted head and top connection | Movement of the piston compresses reinforced rubber inward around the pipe. Steel segments support the rubber. The illustrated packing is spherical. Tapered units have a different geometry. [2, 6, 7] |
| Above the model | Bell nipple, return outlet and fill connection | Existing interfaces are retained. The bell nipple is outside the five teaching levels. |

The lower pipe and blind cavities form **one shared double body**. They stay together when the housings separate. Goldenman describes two independent cavities in one pressure body, with different ram combinations available. The choice of a double body below a single is a modeling assumption. Neither the source page nor the previous single Meshy mesh identifies the configuration installed on a particular rig. [3, 6]

## Ram mechanism

1. A hydraulic operator contains a piston and shaft. The bonnet provides access to the ram assembly and supports the operator. The model shows the outer cover, studs, lock spindle, handwheel, hose ferrules and gland region. Actual locking hardware and access arrangements vary by model. [3, 8]
2. The opposed pistons and rods move the two blocks along the same horizontal axis. The front packers meet and conform to their intended sealing profile. The top seal works against the ram cavity. A static upper view of the blocks is available by selecting a ram and choosing **Top view of ram faces**. [4, 6]
3. A fixed pipe ram is sized for a specific tubular. A variable-bore unit covers a qualified range. A blind ram closes an empty bore. Shear and blind-shear assemblies require specifically qualified hardware and tubular data. This scene contains no cutting function and makes no claim about tool joints, variable-bore range or shearable pipe. [1, 4, 5]

## Annular mechanism

The annular piston rises toward the reinforced packing unit. The outside of the packing is constrained by the head, causing elastomer to move toward the bore. The model shows the change of aperture and the movement of supporting inserts. Its sectional colors distinguish machined faces, seals, moving steel and chamber spaces. Rubber deformation, insert paths and seal contact are schematic. This study only demonstrates closure around pipe. Any open-hole capability must be established for the actual model. [2, 6, 7]

## Adjacent equipment

- **Hydraulic control unit.** Reservoir, pumps, accumulator bottles, regulators, control manifold and associated lines supply hydraulic functions. The visible hose routes show the relationship to the control unit. They are not a complete hydraulic schematic. [1, 2]
- **Choke line.** A pressure path between the stack outlet and choke manifold. The choke equipment provides controlled flow resistance. [9]
- **Kill line.** A separate high-pressure connection between the stack and pumps. Actual circulation paths depend on the approved well-control method. [10]
- **Connections.** Studs, nuts, washers, rings and visible joint lines distinguish the major assemblies. Actual interfaces require compatible bore, pressure class, connection type, seal profile and material suitability. The number and geometry of fasteners shown are illustrative. [1, 3]

## How this model maps to the rig

| Scene parameter | Value | Basis |
|---|---|---|
| Stack bottom and top | 1.71 m and 8.73 m in scene Y | Original wellhead and bell-nipple connections |
| Side outlet center | 2.10 m | Existing rig lines |
| Ram axes | 3.30, 4.70 and 6.10 m | Illustrative spacing within that envelope |
| Outside width across lock hardware | About 6.52 m | Fits the earlier approximately 6.6 m span |
| Visible pipe radius | 0.18 m | Existing enlarged training pipe. Not a real pipe specification |
| Teaching bore radius | 0.255 m | Clearance for that visual pipe. Not a selected nominal BOP size |

The reference photographs show product appearance. The study uses red enamel, darker recessed steel, machined faces, black seals, hose couplings, blue pipe-ram bands and a yellow blind-ram band. Bands are viewer identification aids. They are not an industry color standard. The model does not invent a serial number, pressure plate or certification mark.

The outer view and the longitudinal section are complementary teaching representations. Some external parts are omitted from the section for visibility. Well-control flow, pressure response, hydraulic timings, mechanical-lock operation, load-bearing threads and detailed internal passages are not simulated. Separating the housings illustrates the grouping and is not a disassembly procedure.

## Evidence needed for a site-specific revision

Obtain the actual stack general arrangement, identification plates, operator and bonnet photos, selected ram list with tubular compatibility, hydraulic connection drawing, and a side view showing outlets and supported lines. Match the wellhead connection, end-to-end dimensions, bolt pattern, individual body heights, port orientation, hose paths and clearances before claiming an exact model. Goldenman labels its product-table dimensions as preliminary. Details from different manufacturers below support the teaching concepts only.

## References

1. [Goldenman · Blowout preventer fundamentals, types and selection](https://goldenman.com/what-is-a-blowout-preventer/) — user-supplied guide, system overview, component functions and terminology.
2. [OSHA · Oil and gas drilling eTool, blowout preventers](https://www.osha.gov/etools/oil-and-gas/drilling/well-control-blowout-preventers) — figures 1–6, stack, annular cutaway, rams and accumulator.
3. [Goldenman · Double ram BOP](https://goldenman.com/products/api-16a-double-ram-bop/) — independent cavities, combinations, connection and locking variations.
4. [SLB Cameron · Pipe rams](https://www.slb.com/products-and-services/innovating-in-oil-and-gas/well-construction/rigs-and-equipment/pressure-control-equipment/bop-rams/pipe-rams) — body, packer, top seal and contact around pipe.
5. [SLB Energy Glossary · Blind ram](https://glossary.slb.com/en/terms/b/blind_ram) — empty-bore closure and distinction from pipe rams.
6. [NOV · Pressure Control, Land](https://www.nov.com/-/media/nov/files/products/rig/rig-equipment/pressure-control-systems/pressure-control-land-brochure.pdf) — Shaffer spherical BOP, packing element and 6012 single and double ram arrangements, printed pages 2–11.
7. [Goldenman · Annular BOP](https://goldenman.com/products/annular-bop-with-packing-element-used-in-oilfield/) — spherical and tapered designs.
8. [SLB Cameron · U ram-type BOP](https://www.slb.com/products-and-services/innovating-in-oil-and-gas/well-construction/rigs-and-equipment/pressure-control-equipment/ram-type-bops/u-ram-type-bop) — forged body, bonnet cylinders, pistons, seals and lock options.
9. [SLB Energy Glossary · Choke line](https://glossary.slb.com/en/terms/c/choke_line).
10. [SLB Energy Glossary · Kill line](https://glossary.slb.com/en/terms/k/kill_line).

