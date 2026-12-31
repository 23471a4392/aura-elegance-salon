# Aura Elegance — Domain Data Catalog

All structured static datasets live under `src/data/` and are validated by automated integrity suites (`tests/data*.test.ts`).

| Domain Group | Catalog Files |
| --- | --- |
| Core Operations & Branches | `seedData.ts`, `branchesData.ts`, `appointmentsData.ts`, `staffData.ts`, `attendanceRosterData.ts`, `shiftSwapData.ts`, `customerProfilesData.ts` |
| Treatments & Formulations | `servicesData.ts`, `extendedTreatmentsData.ts`, `serviceFormulasData.ts`, `trichologyData.ts`, `apothecaryData.ts`, `spaTherapyData.ts`, `podologyData.ts`, `microbiomeData.ts`, `skinAgeingData.ts`, `swarovskiData.ts`, `perfumeryData.ts` |
| Retail, Billing & Loyalty | `productsData.ts`, `invoicesData.ts`, `forexRatesData.ts`, `packagesData.ts`, `couponsData.ts`, `membershipsData.ts`, `loyaltyTiersData.ts`, `digitalWalletData.ts`, `campaignsData.ts` |
| Supply Chain & Inventory | `backbarConsumablesData.ts`, `suppliersData.ts`, `stockTransferData.ts`, `equipmentData.ts`, `brandPartnershipData.ts` |
| Bridal, Fleet & Hospitality | `bridalData.ts`, `trousseauData.ts`, `fleetData.ts`, `valetVaultData.ts`, `valetFleetData.ts`, `pantryMenuData.ts` |
| Safety, Hygiene & Legal | `cleaningChecklistsData.ts`, `linenLaundryData.ts`, `msdsSafetyData.ts`, `consentWaiversData.ts`, `salonLegalData.ts`, `franchiseData.ts` |
| Experience, AI & Facility | `reviewsAndFeedbackData.ts`, `sentimentData.ts`, `academyData.ts`, `aiStylistData.ts`, `ambienceData.ts`, `acousticsData.ts`, `iotSensorsData.ts`, `messagingAutomationData.ts`, `voiceIvrData.ts` |

## Invariants Enforced by Tests
- Unique `id`, `sku`, `code`, `serialNumber`, `invoiceNumber`, `manifestId`, and `bookingReferenceNumber` keys.
- Valid Indian GSTIN (15 alphanumeric), HSN (4–8 digits), SAC (6 digits), Bengaluru pincode (`560xxx`), CAS number, masked Aadhaar (`XXXX-XXXX-####`), and SHA-256 hash formats.
- Referential integrity across appointments → branches, purchase orders → suppliers, jewellery deposits → lockers, and crystal designs → Swarovski SKUs.
- Non-negative pricing, inventory quantities, valid ISO date ordering, and matching CGST/SGST splits.
