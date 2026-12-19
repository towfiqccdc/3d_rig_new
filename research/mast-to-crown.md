# Floor to crown | ZJ70DZ

Single dimensional reference [A, 2000 HP ZJ70DZ supplier specification, Annex One](https://storage.kz.prom.st/24639_lastrizj70201210.25.pdf). Item numbers refer to the bilingual tables. This is a quoted configuration, not a fabrication drawing.

1. **APPROVED** A 1.1 lists a front-open JJ450/45-K mast, height 45 m, bottom span 9 m and upper spans 2.2 x 2.2 m. Only one bottom span is specified.
2. **APPROVED** A 1.2 gives the DZ450/9-S floor as 13.3 x 11.66 m at 9 m above ground.
3. **APPROVED** A 1.1.1 lists board mounting levels 24.5, 25.5 and 26.5 m. 1.1.4 includes a ladder climbing assist and two fall-arrest devices.
4. **APPROVED** A 1.4 and 1.1.4 specify a TC450 crown assembly measuring 3068 x 2906 x 3576 mm, with six main sheaves and one fast-line sheave, each 1524 mm outside diameter. Features include a slip-resistant deck, kick plate, protected timber bumper and maintenance crane.
5. **APPROVED** [US9163462B2, Figs. 9A-C, elements 503/504](https://patents.google.com/patent/US9163462B2/en) illustrates pinned shoes for a mast and front leg braces on a raisable substructure. Generic visual precedent only.
6. **APPROVED** [OSHA rigging up, mast photograph, figure 8 and component 4](https://www.osha.gov/etools/oil-and-gas/drilling/rigging-up) illustrates the mast, access and monkeyboard. The drilling line runs over crown and traveling block sheaves. Generic arrangement only.

## Scene observations and proposed interpretation

In app.js and src/equipment/{rig-floor,derrick,monkey-board,crown-block}.js the 22 x 20.5 m floor is at 10.5 m. Mast feet are at x,z = +/-4.5 about the well, with +Z open. Existing mast reaches 45 m above deck with 3.6 m upper span. Board deck is at +27.2 m. Crown has six 1.56 m wheels.

Retain this floor, well axis and square seat pattern. Use the 9 m seat spacing as scale, giving 5 spans to the mast head at world y = 55.5. Interpret the 45 m as floor to crown support, tapering linearly to half-width 1.1 m. Keep lattice sides and rear. Tie the board to the revised legs at +26.5 m if retaining the existing deck above the mount. Check ladder landings, stands, escape and moving tackle against the narrower envelope. Show connected shoe pins and supported crown framing. Exact sections, taper profile, ladder route, board offset, sheave arrangement and shoe details are illustrative. No load, engineering or compliance assessment.

## Independent HSE review for visual modeling

1. Annex 1.1 confirms mast type and all dimensions. Base depth remains illustrative.
2. Annex 1.2 confirms supplier floor dimensions and elevation. These differ from the existing scene.
3. Annex 1.1.1 confirms fixing levels only. Annex 1.1.4 lists the assist and two anti-fall devices.
4. Annex 1.4 confirms the envelope, count and sizes. Annex 1.1.4 confirms outside diameters, deck, bumper protection and crane.
5. Patent figures 9A and 9B identify rear pins 503p and front brace pins 504p. This is a separate design.
6. OSHA components 4, 7 and 3 and figure 8 confirm the illustrated equipment, reeving and access.

Scene baseline APPROVED. Floor geometry, siteLayout.floorHeight, wAt, P, MBY, SX and the sheave radius match the observations. The interpretation is suitable for illustration only. No field safety or structural approval is implied.



## Upper access supplement

7. **APPROVED** [JJ450/45-K manual, Accessories after Fig. 10, drawing JJ102.30.00](https://www.scribd.com/document/667174737/JJ450-45-K-Mast-User-Manual) specifies ladders and cages on both sides. [ZJ70/4500D specification, JJ450/45.5-K mast](https://pdfcoffee.com/zj704500drigcomponentsspecificationagreement-pdf-free.html) describes a left ladder from floor to crown and a right ladder ending at the board. Use this related variant only as visual precedent for extending the left route. A does not establish exact route or viewing direction.
8. **APPROVED** A §1.1.4 specifies one ladder climbing assist and a deadline anchor on the first section of the right leg. The precise anchor elevation, orientation and appearance of the assist are unspecified.

Review reasons for 7 and 8. The manual names both sides and drawing JJ102.30.00. The related specification confirms the two distinct endpoints only for its variant. Annex 1.1.4 confirms the single assist and right first-section deadline anchor. The exact positions remain illustrative.
