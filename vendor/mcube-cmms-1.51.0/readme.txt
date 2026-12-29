=== M-CUBE CMMS ===
Contributors: mcube
Tags: cmms, maintenance, work order, preventive, assets, facility
Requires at least: 5.8
Tested up to: 6.7
Requires PHP: 7.4
Stable tag: 1.6.4
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

The M-CUBE CMMS app — dashboard, preventive and corrective maintenance, assets, SCM / Project, WIR, WCR, administration, settings and access control — running inside WordPress.

== Description ==

M-CUBE CMMS puts the complete CMMS workspace described in the MCUBE manuals
(MCUBE-F-OE13, MCUBE-P-OE02..05, MCUBE-M-OE14) inside wp-admin:

* **Dashboard** — overview, work orders, assets, documents.
* **Preventive** — PM list (11 statuses), New PM, Edit PM, Report, Acknowledge, Verify, Confirm, Open, Assign.
* **Corrective** — the corrective work-order flow.
* **Assets** — overview, Asset List, New Asset (searchable site / location / section / group pickers), Asset Detail.
* **SCM / Project, WIR, WCR** — project and site-report modules, with demo feature switches.
* **Administration** — staff records and staff preview, access control.
* **Settings** — Overview, General Setting (welcome, system sites, security, work-order templates), Administration (position, department, project sites, staff fields, access), Notification, Rules & Automations, Preventive, Corrective, **Assets** (Group and Location & Section masters), Spare Part, MCUBE Setting.
* **Admin Access** — roles and permissions.

The whole app runs client side in a single page, so navigation is instant and no
additional database tables are created.

== Installation ==

1. Upload the `mcube-cmms` folder to `/wp-content/plugins/` (or upload the ZIP
   through **Plugins → Add New → Upload Plugin**).
2. Activate **M-CUBE CMMS**.
3. Open **M-CUBE CMMS** in the admin menu — the app fills the screen.

Optional: drop `[mcube_cmms]` into a page (ideally one using a blank / full-width
template) to publish the same app on the front end. `[mcube_cmms height="820px"]`
pins the frame height.

== Frequently Asked Questions ==

= Who can open the app? =

Any logged-in user by default. Filter `mcube_cmms_capability` to require a
stricter capability:

`add_filter( 'mcube_cmms_capability', fn() => 'manage_options' );`

= Where is the data stored? =

Inside the app's own in-page data model, exactly as the reference build. No
custom tables, no posts, no options beyond the version stamp.

= Can I deep-link to a screen? =

Yes. Every screen has a hash route, for example
`/wp-admin/admin.php?page=mcube-cmms#/assets/list` or
`…?page=mcube-cmms#/settings/assets/location`.

== Where the data lives ==

The demo has no server database: everything the app lets you change is kept in
this browser's local storage under the key `mcube-cmms:state:v1`, as a gzipped
snapshot of just the values that differ from the shipped demo data.

* Reload, close the tab, come back tomorrow — the data is still there.
* Another browser, another computer or another user does not see it: storage is
  per browser profile. Use `mcubeStore.export()` / `mcubeStore.load(json)` in the
  console to carry it across.
* Back to the demo data: `.../wp-admin/admin.php?page=mcube-cmms&mcube_reset=1`.

== Screenshots ==

1. Dashboard overview inside wp-admin.
2. Asset list.
3. Settings → Assets → Location & Section.

== Changelog ==

= 1.6.4 =
* New Asset always opens as a blank form: no values carried over from a previously viewed or edited
  asset. Only Status (Active) and Acquired Date are filled, and Acquired Date starts on the device's
  current date.
* Sidebar: Schedule Type and Asset Type are no longer listed under Settings → Assets (both are still
  on the page's own tab bar), and Import / Export is no longer listed under Assets.

= 1.6.3 =
* Completes the snapshot repair: an old save also had no view state for the two new sections, which
  made the page stop with "Cannot set properties of undefined (setting 'id')". The per-section view
  state is now rebuilt alongside the lists, and the page can no longer trip over a missing one.

= 1.6.2 =
* Fixed the real cause of "the Schedule Type and Asset Type tabs do nothing": a snapshot saved by an
  older version of the app was being restored over the newer settings data, so those two sections
  had nothing to draw and the click threw in the background. The app now repairs such a snapshot on
  load — code tables (the tab bar) always come from the build, and any data key added since the
  snapshot was written is seeded automatically. Nothing has to be cleared.
* A section that cannot be drawn now says so on the page instead of doing nothing, and the health
  line reports a used snapshot repair.
* When the app runs inside the admin frame it follows the host page's route, so a menu click in the
  host page also moves the app.

= 1.6.1 =
* Assets List Last Update now uses the real date on your machine (plus the time), so it moves to
  today the moment an asset is edited, saved or rescheduled.
* Settings → Assets: Schedule Type and Asset Type are now also two entries in the Settings sidebar
  (plain links, the same way you open every other page), so they are reachable without the tab bar.
* The Assets Setting page prints a one-line health check under the panels: build, whether the app
  runs inside a frame, whether storage works, how many clicks it has received and which section is
  open — so a blocked host can be identified instead of guessed at.

= 1.6.0 =
* Settings → Assets: the section now lives in the app's own state, so a host that refuses to change
  the URL can no longer bounce the page back to Group. Tab clicks and the picker both stick across
  re-renders, and if a host ever does block the switch the page says so instead of doing nothing.

= 1.5.9 =
* Assets List: Last Update is now really re-stamped on every change — date and time — and stamps
  written by older builds are cleared once so the column starts from the demo dates again; the
  first change on an asset visibly moves its date to today.
* Settings → Assets: besides the four tabs there is now a section picker next to Exit, so
  Schedule Type and Asset Type can be opened whatever the host does with a tab click. The tabs
  themselves no longer depend on the URL changing at all.
* The sidebar footer shows the build number (v1.5.9) so you can confirm which copy is loaded.

= 1.5.8 =
* Assets List: the Last Update column now follows every change on an asset. Editing an asset,
  switching its Status or saving its maintenance schedule re-stamps the row with today's date
  and the time of the change, so the column always shows the latest activity.
* Settings → Assets: the Schedule Type and Asset Type tabs are plain buttons driven by the app's
  own state instead of links, so they open even where navigation is blocked or a click is
  swallowed. The route still updates, so a refresh or a shared link lands on the same tab.
* MCUBE Setting → Vehicle, Parts, Problem, Proposed Action and Work Scope: choosing a row fills
  the Edit panel in the right-hand column exactly like Status — the left-hand drawer is gone for
  these five tabs, and New / Add / Update / Delete all happen in that panel.

= 1.6.4 =
* New Asset opens blank (Status Active + device date); sidebar trimmed as requested.

= 1.6.3 =
* Old saves now have their missing per-section view state rebuilt too.

= 1.6.2 =
* Old saved data is repaired on load, so the Schedule Type / Asset Type tabs work again.

= 1.6.1 =
* Last Update uses the real date; the two settings sections are in the sidebar; the page reports its build.

= 1.6.0 =
* Settings → Assets sections no longer depend on the URL: the tab and the picker always win.

= 1.5.9 =
* Last Update follows every asset change (date + time) and old stamps are cleared once.
* Settings → Assets gains a section picker beside Exit; tabs work even with the URL blocked.
* The build number is printed in the sidebar footer.

= 1.5.8 =
* Assets List Last Update follows every asset change (date + time).
* Settings → Assets Schedule Type / Asset Type tabs always open.
* MCUBE Setting Vehicle / Parts / Problem / Proposed Action / Work Scope edit in the right column.

= 1.5.7 =
* The Schedule Type and Asset Type tabs on Settings → Assets are clickable again: every tab
  now also runs through the app's own click handler, so it switches even when something
  upstream swallows the plain link.
* Edit Asset: Status is now an Active / In-Active picker on that page only (New Asset still
  shows it read-only and starts Active). The change saves to the asset, updates the Assets
  List status and is recorded in the asset's Logs.

= 1.5.6 =
* Settings → Assets gains two tabs. Schedule Type lists every schedule type with its name,
  frequency and generate time; the New / Edit panel takes a name, "Repeats every" (a number
  plus Day / Week / Month / Year), the generate time and the two disable & postpone fields,
  and the list shows the repeats-every as a frequency ("Every 2 months").
* Asset Type lists the asset types with the system sites they apply to and their remarks; the
  New / Edit panel mirrors the Group panel with an added System Site picker fed by General
  Setting → Project Sites.
* These two lists now drive the rest of the app: the Add schedule type picker on Assets →
  Schedule reads the Schedule Type list (and takes that type's Generate Time), and the Asset
  Type field on New Asset / Edit Asset reads the Asset Type list.

= 1.5.5 =
* Edit Asset: Asset Information moved underneath Asset Details, and it now holds Asset Type,
  Acquired Date, Expiration / Renewal Date and Expired Date (all optional, typed DD/MM/YYYY
  or picked from the calendar).
* A new Technical Information panel takes the column Asset Information used to sit in, with
  the thirteen fields of the reference: alternate asset no / name, model, serial, supplier,
  supplier since, scan code, manufacturer, brand, origin country, possession, criticality
  code and remarks. Every field is optional.
* Whatever is entered there is what the asset's Detail page shows — the Asset Information and
  Technical Information grids read the same record, so the Acquired Date, the type and the
  expiry dates now agree on both pages instead of being derived differently.

= 1.5.4 =
* Asset Detail → Logs tab is live. It opens the asset's own Logs page: a searchable,
  date-ranged, sortable list of every entry, edit and delete made on that asset, with a
  list/table toggle, a per-page picker and paging.
* Asset details are now tracked: registering an asset, every field changed in Edit Asset,
  a deleted asset and any change to the asset's maintenance schedule each add a log entry
  (who did it, what changed from → to, and when). The log survives a reload.

= 1.5.3 =
* Asset Schedule → Edit: the schedule-type panels are laid out in a three-column grid as
  well, so three types are configured side by side instead of in one long column.

= 1.5.2 =
* Asset Schedule: the Last / Next maintenance date fields are pickable again. Type the
  date as DD/MM/YYYY in the box (it is validated and a wrong date is refused) or press the
  calendar button to open the native picker; the next date recalculates as you type.
* The saved schedule list is a three-column grid, so it wraps into further rows however
  many schedules the asset has (two columns on a narrower screen, one on a phone).

= 1.5.1 =
* Asset Schedule: several schedule types can now be added to one asset — the type
  picker stays on the page and already-added types are greyed out.
* Next maintenance no longer lands 30 days later: every type except Daily and Weekly
  snaps to the 1st of the month it lands in (15/12 monthly → 01/01), and the dates are
  no longer shifted by timezone.
* Dates are shown and typed Day/Month/Year; the native picker still opens on click.
* The saved schedule card is much wider, so it no longer looks squished.

= 1.5.0 =
* Asset Detail → Schedule tab is live (image-103). It lists the asset's maintenance
  schedules, or says "No schedule yet." when there are none.
* Add / Edit schedule (image-104 … image-108): pick from the nine schedule types, then
  configure last / next maintenance (next follows the duration), time, planned hours,
  assign to, checklist template from Work Order Templates and its checklist tasks.
* Save schedules stores the schedules (they survive a reload) and returns to the
  read-only schedule card with Show Checklist (image-109). Category, PM SLA and
  Attachment are not part of the panel.

= 1.4.1 =
* Asset action bar tidied: Update Downtime and More Actions are gone from both the
  General and the Maintenance tab.
* Edit and Print asset label now only appear on the General tab; Maintenance keeps
  just New CM and New PM.

= 1.4.0 =
* Asset Detail → Maintenance tab is live. It opens an Assets Maintenance page with
  Preventive Maintenance, Corrective and SCM / Project panels (image-101), leaving
  out Maintenance Score, Checklist, Snapshot, Availability, Time Summary and Uptime.
* The panels collapse individually, Corrective and SCM are empty lists for now, and
  the Preventive rows link to the PM report and to its Assign stage.
* The top bar carries a date range picker and a View Report button that filters the
  Preventive and Corrective lists; the Help button is gone.

= 1.3.0 =
* Asset Detail → New PM: the New PM button is live again. It opens
  Preventive → New PM with the asset's System Site, Asset, Asset Location and
  Asset Section already filled in.
* That New PM page shows a "Back to Asset Detail" button, and only when the form
  was opened from an asset. Opened from the menu it stays blank with just Cancel.

= 1.2.1 =
* The Edit Asset page breadcrumb now reads `🏠 / Assets / List / Detail / Edit`:
  a house icon replaces the word "Home", levels are separated by slashes, and
  every level above the current page stays a link (Detail goes back to the asset).
  All other pages keep the existing breadcrumb style.

= 1.2.0 =
* Asset List → Detail: the **Edit** button is live. It opens an Edit Asset page
  built from the New Asset layout, filled with the selected asset's values.
* The Add button is replaced by **Update** and **Delete** (with the note that changes
  to an asset do not affect current work orders). Update saves the record and
  returns to the detail page; Delete asks first, then removes the asset and
  returns to the Asset List.
* Editing an asset number renames it everywhere; a duplicate number is refused.
* New locations, sections and groups typed while editing are still finalised in
  Settings → Assets, now on Update.
* The detail page shows the asset name under its number, so an edit is visible
  where it was made.

= 1.1.0 =
* Everything you change is now saved in the browser and comes back in the next
  session: new assets, PM statuses and remarks, settings lists (system sites,
  categories, groups, locations and sections), staff, templates and the filters
  you left on. The snapshot is gzipped and only holds what differs from the demo
  data, so new demo data still appears after an update.
* `mcubeStore.export()` / `mcubeStore.load(json)` in the browser console move the
  data to another browser or take a backup.
* Add `&mcube_reset=1` to the CMMS address (or run `mcubeStore.reset()`) to go
  back to the demo data.
* If browser storage is blocked (private mode, strict privacy settings) the app
  keeps working exactly as before, it just forgets between visits.

= 1.0.2 =
* The app now runs in its own document inside the admin screen, so no theme or
  plugin CSS can reach it. This is the real fix for the narrow lists: rules such
  as `.page{max-width:520px}` (and any other style aimed at generic class names)
  can no longer shrink the app.
* Deep links keep working: the address bar follows the app's routes and a
  `#/...` link opens the matching page.
* New filters for developers: `mcube_cmms_frame` (set false to render the app
  directly into the admin page) and `mcube_cmms_embed_url`.

= 1.0.1 =
* The app is now pinned to the browser viewport in wp-admin, so no parent
  container can narrow it.
* Lists span the full content width on every screen size (page width cap removed).

= 1.0.0 =
* First release: the full clickable CMMS bundled as a WordPress plugin, as an
  admin screen and as the `[mcube_cmms]` shortcode.

== Upgrade Notice ==

= 1.5.7 =
Clickable setting tabs and an editable asset Status.

= 1.5.6 =
Schedule Type and Asset Type masters, wired into the asset pages.

= 1.5.5 =
Asset / Technical Information fields that carry through to Asset Detail.

= 1.5.4 =
Asset Logs page with full entry / edit / delete history.

= 1.5.3 =
Three-column layout on the schedule edit page.

= 1.5.2 =
Pickable schedule dates and a three-column schedule grid.

= 1.5.1 =
Multi-type schedules, first-of-month next dates, D/M/Y dates, wider cards.

= 1.5.0 =
Asset Schedule tab with add / edit and saved schedules.

= 1.4.1 =
Leaner asset action bar.

= 1.4.0 =
Maintenance tab on Asset Detail, with a date-range report filter.

= 1.3.0 =
New PM works from Asset Detail and carries the asset across.

= 1.2.1 =
Breadcrumb restyled with a home icon and slash separators.

= 1.2.0 =
Edit Asset: update or delete an asset from its detail page.

= 1.1.0 =
Changes are now stored in the browser, so the app picks up where you left off.

= 1.0.2 =
The app is isolated from theme/plugin CSS, so lists are full width on every site.

= 1.0.1 =
Full-width lists and a viewport-pinned app frame.

= 1.0.0 =
First release.
