---
summary: Existing translations change in twelve locales
affectedExports:
  - BreadcrumbList
  - Card
  - DataTable
  - DatePicker
  - FullscreenButton
  - Pagination
  - SideNav
  - DataFilters
  - DataView
  - DateTimePicker
files:
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_cs.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_da.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_de.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_el.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_es.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_eu.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_fi.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_fr.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_ht.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_hu.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_id.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_it.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_ja.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_ko.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_ms.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_nb.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_nl_NL.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_pl.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_pt_BR.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_ro.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_ru.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_sv.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_th.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_tr.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_uk.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_vi.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_zh_CN.properties
  - packages/core/odyssey-react-mui/src/properties/translations/odyssey-react-mui_zh_TW.properties
commit: 871a245266cbcbaa5d14941ea5b1f46c08b71d3b
onlyRelevantIf: the app renders Odyssey in Czech, German, Greek, Haitian Creole, Hungarian, Indonesian, Korean, Malay, Norwegian Bokmål, Romanian, Swedish, or Traditional Chinese
---

A translation update rewrites strings that were already translated, so the text, tooltips, and accessible names below change in those locales. English is unchanged.

- `picker.view.name.meridiem` (the AM/PM section of date and time fields in DatePicker and DateTimePicker): `Meridiem` becomes `AM/PM` in Haitian Creole, Indonesian, Malay, and Romanian, `Napszak` in Hungarian, `Formiddag/ettermiddag` in Norwegian Bokmål, and `Förmiddag/eftermiddag` in Swedish.
- `picker.labels.range.end` (the end label of a date range): changes in Greek (`Τέλος` to `Λήξη`) and Romanian (`Sfârşit` to `Sfârșit`, cedilla to comma below).
- `breadcrumbs.label.text` (the BreadcrumbList navigation name): Haitian Creole `Pen griye` becomes `Chemen navigasyon`.
- `table.actions` (the Card actions menu tooltip): Korean `작업` becomes `조치`.
- `filters.filter.any` (DataFilters): German `Alle` becomes `Beliebige`.
- `fullscreen.button.label` (FullscreenButton): a Czech typo is fixed, `obazovky` to `obrazovky`.
- `pagination.rowsperpage` (Pagination, DataTable, DataView): Czech `Řádky na stránku` becomes `Počet řádků na stránku`.
- `sortable.list.drag.start` (the SideNav drag announcement): Traditional Chinese `已抓取可拖曳項目` becomes `已拾取可拖曳項目`.

The same update also adds translations for many strings that were English before, such as the data table toolbar, the app switcher, and drag instructions. Check tests, snapshots, and role-based queries that match any of these strings in the listed locales.
