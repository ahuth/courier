# Amberwind Isle

Build one compact, seamless island that rewards familiarity. Traversal is the core loop. Keep the low-poly style, dramatic clouds, northern peaks and visible coastal landmarks. Connect distinct, visible platforming levels with easygoing countryside. Leave room for conversation, exploration and occasional tricky shortcuts. Let players approach each finish from any direction without loading screens or gates. Keep the standalone HTML playable offline and on GitHub Pages.

Try one change at a time. Playtest each milestone before moving on. Commit each completed change to main with a short, simple message and no co-author footer.

## Playtest order

- [x] Mountain landmark, summit approaches and lighthouse loop
- [x] Minimal HUD, title in pause menu and a seal counter
- [x] Coastal village with accessible rooftops, wall jumps and narrow alleys
- [x] Autumn forest with traversable branches, fallen logs and streams
- [x] Highlands with ravines, long-jump gaps and steep slopes
- [x] Mountain expansion with exposed ledges, vertical routes and hidden passages. Use snow shelves and double jumps to reach West Spire.
- [x] Coastal cliffs with sea caves, isolated beaches and precarious trails
- [x] Lake and waterfalls with swimming, diving and underwater caves. Diving shares stamina with sprinting. The fox automatically surfaces when stamina runs out.
- [x] A static, illustrated field map drawn from the satchel with M. Collected seals mark their location and reveal nearby terrain. Approaching landmarks sketches them automatically, and traversing secret passages traces shortcuts. Save the journal locally. No minimap or live location marker.
- [x] Spread out the eight districts around the market town, with West Spire on the northern ridge. Connect them with rolling meadows, winding trails, rocky foothills, a western stream and coastal dunes. Keep the fox’s speed and local jump distances unchanged.
- [ ] Optional timed deliveries that reward learning routes. Keep free exploration untimed.
- [x] Place one golden seal at each finish until letter recipients take their place. Save seals with the journal.
- [x] Start in the upper market above South Quay. Give shopkeepers stalls and residents walking routes. Lead the west road across the orchard bridge to Fernwood.
- [ ] Conversations with residents and shopkeepers. Let the mechanics guide any story later.

Keep controls simple. Free Camera is the default. Preserve the existing jump, double jump, long jump, wall slide and wall kick. Kicks do not restore spent jumps or allow repeated kicks up the same face.

## Seamless levels

- The Old Aqueduct crosses the southeastern meadow. Its widening gaps teach double jumps, long jumps and a second jump after launch.
- The Watchtower spirals up the eastern keep.
- Windmill Ridge links moving sails to a horizontal wall run. Sprint into the painted chute at an angle, follow the arrows and kick off at gold.
- The Quarry climbs between cut rock faces north of the tower.
- Whispering Falls follows wet ledges across the lake cascades.
- The Smuggler’s Caves hide a seal in the eastern submerged tunnel.
- Follow the westbound signs from Start to Fernwood Canopy. Swinging vines connect the high branches.
- The Lighthouse wraps around the coastal stacks to the lantern balcony.
- The Summit follows the mountain routes to the West Spire flag.

## Future traversal progression

- [ ] Start with basic movement and jumping. Unlock double jump, long jump and other traversal abilities through play. Try a pair of courier boots for wall running. Consider gadgets such as a zip line or a slingshot.
- [ ] Design routes so players can spot destinations early and return with new abilities to reach them. Unlocks should also open shortcuts through familiar places.

Keep all current moves available during traversal playtests until progression becomes its own milestone. The unlock order and how players earn each ability are still open.

## Shared stamina

- [x] Keep wall slides and wall kicks free. Painted wall runs cost sprint stamina for up to two seconds per jump. Remove wall grabs, climbing and automatic ledge pull-ups.
- [x] A full bar supports 20 seconds of ground sprinting or just under 8 seconds of diving. Walking or resting refills it in 4 seconds. After exhaustion, sprinting resumes at a quarter bar. Long jumps remain available.
- [ ] Consider stamina upgrades for longer sprints and dives during playtesting.
