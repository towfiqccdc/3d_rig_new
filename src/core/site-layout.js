// Preserve scene insertion order for picking and walk collision.
escapeSlide();
window.__slipsLater&&window.__slipsLater();
workshop('workshopa',...siteLayout.workshopA,true);
workshop('workshopb',...siteLayout.workshopB,false);
entrance();
musterArea(...siteLayout.muster);
chemStore(...siteLayout.chemicalStore);
siteLayout.securityPosts.forEach((point, i) => secPost(i, ...point));
cabin();
dhouse(1);
dhouse(-1);
tong(1);
tong(-1);
siteLayout.oilStores.forEach(point => oilStore(...point));
oilYard(...siteLayout.oilYard);


const [musterX, musterZ, musterWidth, musterDepth] = siteLayout.muster;
const musterBounds = [musterX, musterX + musterWidth, musterZ, musterZ + musterDepth];
const musterCenter = [musterX + musterWidth / 2, musterZ + musterDepth / 2];
