# Selected security findings

- [x] Restore map basemaps across all 14 Leaflet map surfaces; desktop and mobile homepage tests confirm real tiles and museum markers load without runtime errors. Unrelated security changes remain pending.

- [ ] Protect catalog imports and image fetches — awaiting approval to restrict trusted sources and privileged access.
- [ ] Replace header-based visitor ownership with verified accounts — awaiting approval; legacy guest records cannot safely be assigned to accounts.
- [ ] Replace avatar edit/delete permissions with verified ownership — awaiting approval because guest avatar changes would stop working.
- [x] Limit artwork-cache update/delete permissions to the server role; database checks and a fresh scan confirm both findings are gone.
- [x] Use secure random identifiers for new visitors; regression test passed.
- [ ] Retire old predictable visitor identifiers — awaiting approval because existing guest preferences could become inaccessible.
- [x] Verify the safe changes and update only the two fully resolved selected findings; 15 selected findings remain active pending approval.