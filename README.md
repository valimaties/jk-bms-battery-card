# JK-BMS Battery Card
<p align="center"><img src="docs/screens.gif" alt="The JK BMS screen on the card: group, packs and cells pages" width="560"></p>
<p align="center"><a href="https://buymeacoffee.com/valimaties"><img src="https://img.shields.io/badge/Buy%20me%20a%20coffee-ffdd00?style=for-the-badge&logo=buymeacoffee&logoColor=black" alt="Buy me a coffee"></a></p>

A Home Assistant dashboard card for **JK-BMS** battery packs (ESPHome, [syssi/esphome-jk-bms](https://github.com/syssi/esphome-jk-bms)): one calm card per battery with the real pack drawn cell by cell, live current flow, balancing, a replica of the JK touch screen and optional Victron SmartShunt / MultiPlus data. No dependencies.

![Batteries with 16 and 8 cells](docs/layouts.png)

One complete battery card, with the BMS screen replica, the numbers, the facts table and the switches:

<p align="center"><img src="docs/card.png" alt="One battery card" width="420"></p>

Balancing: the highest cell gives to the lowest one and the two are joined by a lightning, wherever they are in the pack:

<p align="center"><img src="docs/balancing.gif" alt="Balancing between several pairs of cells" width="720"></p>

## What's new

<details name="whatsnew" open>
<summary><b>Latest: 1.0.6</b></summary>

- **Screen version 2**: a narrower frame around the JK screen, with a lower bottom band and a smaller button, so the display is larger. Pick it on the SETTING page of the screen, in the card editor or with `screen_version: 2`. Version 1 stays the default.
- **Zoom button on the left or on the right**: `zoom_button: left` (also in the editor).
- **Larger enlarged screen**: the help text under it is gone.
- **SETTING page**: the values in the open lists grow with the screen.

<p align="center">
  <img src="docs/screen-v2.jpg" alt="The main page of the screen, version 2" width="48%">
  &nbsp;
  <img src="docs/screen-settings.png" alt="The SETTING page of the screen, with the screen version v1 or v2" width="48%">
</p>

</details>

<details name="whatsnew">
<summary><b>Older versions</b></summary>

### 1.0.5

- **No name, no label**: a battery without a display name shows no name (the group list and the messages still use its entity name).
- **Victron, consumed since full**: a new tile for the `consumed_amphours` sensor (the Ah taken out since the last full charge), next to *Total consumed*.
- **Cycles · SOH** moved right after *Remaining*.
- **Enlarged views keep updating**: with the pack or the screen enlarged, rotating the phone no longer freezes the values and the animations (issue #12).
- **Enlarged pack on a phone**: held upright it uses the stacked layout (name, battery, numbers under it); held sideways the texts scale with the picture and the cell resistances are shown too.
- **iPhone**: the dashboard should no longer jump back up while you scroll below the battery cards (the card keeps its height while it refreshes).
- **Magnifier button** moved to the top right, so the battery name and the state badge start at the left edge; the badge no longer reaches the BMS screen.
- **`cell_resistance: false`** hides the cell resistances (also a checkbox in the card editor).

### 1.0.4

- **Automatic unit conversion**: an entity that reports millivolts, kilowatts, milliamps and the like (`mV`, `kV`, `mA`, `kW`, `mW`, `MW`, `mAh`) is converted by its `unit_of_measurement` to the V, A, W and Ah the card shows. Useful with other integrations (for example Gobel Battery Monitor) mapped through `batteries[].entities`, no helper sensors needed.
- **Other integrations**: each battery has an *Integration* option. Besides the default ESPHome one ([syssi/esphome-jk-bms](https://github.com/syssi/esphome-jk-bms)) there is [jean-luc1203/jkbms-rs485-addon](https://github.com/jean-luc1203/jkbms-rs485-addon) (JK-BMS over RS485 / Modbus with MQTT): set `integration: jkbms-rs485` and the `entity_base` of its entities (for example `bms_1_bms` for `sensor.bms_1_bms_cell_1_volt`) and the card finds the sensors by itself. Entities that you map by hand in `entities` still win.
- **"No BMS alarms" is no alarm**: the texts *No BMS alarms*, *OK*, *Normal* and *None* of the alarm sensor are no longer shown as an alarm.
- **Cleaner look**: without a `title` the card shows no title bar and no background of its own, with the same spacing on all sides; the battery and Victron boxes have a light outline and the same corner radius, and the cells have no frame around them.
- **Animations restart after the card was hidden**: after a screen rotation (or any moment the card was out of view) the electrons, the balancing lightning and the display ring start again even if the values did not change.

### 1.0.3

- **Screen-only mode**: the card can show nothing but the JK display, with the main screen, the cells screen, or both one under the other (see *Screen-only mode*).
- **SETTING page on the screen**: change the display mode, the battery name, the number of cells, the cell layout and the round button, and save it into the dashboard.
- **Balancing on the cells screen**: a moving line (a snake) goes from the highest cell to the lowest one through the free space between the numbers; red when the balancing current is positive, blue when it is negative.
- **Row of temperature sensors (T1…T4) and the MOS temperature with its unit** on the cells screen.
- **Labels and values aligned in every language**: the labels of the screen shrink to fit their column.
- **Tooltip on the round button** of the display: *Turn the display off* / *Turn the display on*.
- **Sections dashboards**: the card asks for the whole width of its section and the screens follow it (columns); if a saved width keeps it narrow, a notice with one button, *Use the full width*, fixes it. The *Language* label of the screen also works in screen-only mode.

> **Tested only with the JK BMS PB2A16S20P v19.** Using the card with another BMS (other model or firmware, different entity names or values) is your own responsibility: expect that things may not work as shown.
>
> **This card is distributed "as is"**, without any warranty of any kind and without any promise of support or fixes. You use it at your own risk.

### 1.0.2

- **8 cells in one row**, as an alternative to two rows of 4.
- **Manual sensor selection** for each battery in the editor, for BMS units whose entities do not have the standard names.
- **Heating button** can be shown or hidden.
- **Layout and editor improvements**: temperatures before the switches, more or fewer electrons depending on the cable length.
- New animations in the README.

### 1.0.1

- **Translations fixed**: all languages are bundled in the card file, so nothing else has to be installed (they were missing when installed from the Marketplace).

### 1.0.0

- First public release: one card per JK-BMS battery with the pack drawn cell by cell (8 or 16 cells), balancing view, BMS screen replica, master / slave groups, switches with confirmation, optional Victron data and a visual editor, in six languages.

</details>

## Features

- **Pack drawing** (2 rows of cells, 8 or 16 cells per battery): cell voltage and internal resistance, liquid level = SoC, highest cell (MAX) and lowest cell (MIN) marked from the BMS sensors `max_voltage_cell` / `min_voltage_cell`, busbars and cables, electrons moving in the real direction of the current.
- **Balancing**: the lightning between the highest and the lowest cell, and the status chip *balancing* while the balancer works.
- **BMS screen replica**: click it to enlarge. GROUP / PACKS / cells pages like the real display, the round button switches the `display_always_on` switch, the *Language* label changes the language of the whole card (see *Translations*).
- **SETTING page on the screen**: display mode (full card / screen only), battery name, number of cells, cell layout (8 cells) and the round button on every page. *Save to dashboard* (asks for a second click) writes the change into the dashboard configuration, so it needs a dashboard in the UI editor (not YAML mode) and an administrator account; otherwise use the card editor.
- **Balancing on the cells page of the screen**: a moving line goes from the highest cell to the lowest one, through the free space between the numbers; red for a positive balancing current, blue for a negative one.
- **Screen-only mode**: only the JK display, the main screen, the cells screen or both, for dashboards that just want the screen (see *Screen-only mode*).
- **Master / slave groups** (declared in the card, the integration sees every BMS separately): one card, a selector chooses the pack, the screen shows the group totals.
- **Safe switches**: charging / discharging / balancing / heating ask for confirmation.
- **Every value opens its entity** (more-info).
- **Languages**: English, Français, Deutsch, Italiano, Español, Română (bundled in the card, easy to extend).
- **Light rendering** for phones and tablets (automatic, or forced from the editor).
- Visual editor (battery detection, group roles, language, performance, show or hide the Heating button) with a **manual sensor selection for each battery**, for BMS units whose entities do not have the standard names.
- **Victron SmartShunt / MultiPlus data is optional**: a line with the SmartShunt, MultiPlus and history values under the batteries; leave `victron` out and nothing Victron-related is shown (see *Victron*).

## Installation

### HACS (custom repository)

1. HACS → ⋮ → **Custom repositories** → add `https://github.com/valimaties/jk-bms-battery-card`, type **Dashboard**.
2. Install **JK-BMS Battery Card**, then reload the browser (Ctrl+F5).
3. If the resource was not added automatically: *Settings → Dashboards → ⋮ → Resources* → add `/local/community/jk-bms-battery-card/jk-bms-battery-card.js` as **JavaScript module**.

### Manual

The repository always contains the built card in the **`dist/`** folder (`main` and `dev`). Copy the single file `jk-bms-battery-card.js` from `dist/` (or from the latest release) to `/config/www/community/jk-bms-battery-card/`, add the resource `/local/community/jk-bms-battery-card/jk-bms-battery-card.js` (JavaScript module) and reload the browser.

> Everything is in that one file, translations included: there is nothing else to copy.

## Usage

Add the card from the picker (**JK-BMS Battery**); it detects the batteries (`sensor.*_cell_voltage_1`) and the Victron entities it finds. Or in YAML:

```yaml
type: custom:jk-bms-battery-card
batteries:
  - name: Battery 1
    entity_base: jk_bms_bms0     # sensor.jk_bms_bms0_cell_voltage_1 -> base = jk_bms_bms0
    role: master                 # optional: master | slave
    cells: 16                    # 8 or 16 cells in this battery
    temps: 4                     # temperature sensors of this battery (0-4)
  - name: Battery 2
    entity_base: jk_bms_bms1
    role: slave
    cells: 8
    temps: 2
```

### Options

| Option | Default | Description |
|---|---|---|
| `title` | none | Card title; the header is not drawn when empty |
| `batteries[].name` | entity base | Name shown on the card |
| `batteries[].entity_base` | – | Entity id without `sensor.` and without the `_cell_voltage_1` suffix |
| `batteries[].entities` | – | Override single entities that do not have the standard names; the editor fills it in, see *Custom entity names* |
| `batteries[].layout` | `top-left` (1st), `bottom-left` (2nd) | Corner where cell 1 is drawn: `top-left`, `top-right`, `bottom-left`, `bottom-right` |
| `batteries[].cells` | `16` | Cells of this battery: 8 or 16 (the cells keep their size, the row just ends earlier) |
| `batteries[].temps` | `4` | Temperature sensors of this battery (0–4; the MOS temperature is read from its own sensor) |
| `batteries[].rows` | `2` | Only for 8 cells: `1` = one row of 8, `2` (default) = two rows of 4, see *8 cells* below |
| `batteries[].heating` | `true` | `false` hides the Heating button (for a BMS without heating plates). Without this option the button is shown when the BMS has the heating switch |
| `batteries[].role` | – | `master` for one battery, `slave` for the others: one card with a pack selector |
| `view` | `full` | `full` (the whole card) or `screen` (only the JK display: no BMS, cells, numbers or texts) |
| `view_page` | `group` | With `view: screen`: `group` (main screen) or `cells` (screen with the cell voltages). Add the card twice to show both |
| `screen_cells` | `false` | With `view: screen`: also draws the cells screen under the main screen (one card instead of two); the PACKS page is then switched off |
| `button_all_pages` | `true` | `false` draws the round display button only on the main page of the screen (not on the cells page) |
| `cell_resistance` | `true` | `false` hides the cell resistances, on the battery drawing and in the cell tooltip |
| `screen_version` | `1` | `2` draws the JK screen with a narrower frame (left, right and top), so the display is larger. Also in the editor and on the SETTING page of the screen. |
| `zoom_button` | `right` | `left` puts the zoom button in the left corner of the battery card. |
| `glare` | `true` | Light reflection on the BMS screen |
| `language` | `auto` | `auto` (Home Assistant language) or `en` `fr` `de` `it` `es` `ro` |
| `performance` | `auto` | `auto` (light on touch / weak devices), `full`, `lite` |
| `translations_path` | next to the card | Optional: URL of a folder with `translations/<code>.json` for a language that is not bundled |
| `victron` | – | Optional SmartShunt / MultiPlus entities, see below |

### Screen-only mode

For a dashboard that only needs the display, set `view: screen`: no BMS, no cells, no numbers or texts around it, just the JK screen with the display name of the battery (if you set one) in grey above it. You choose the page of the screen:

```yaml
type: custom:jk-bms-battery-card
view: screen
view_page: group        # group = main screen (default), cells = screen with the cell voltages
batteries:
  - name: Battery 1
    entity_base: jk_bms_bms0
```

To show the main screen and the cells screen one under the other, in the same card, add `screen_cells: true`:

```yaml
type: custom:jk-bms-battery-card
view: screen
screen_cells: true
batteries:
  - name: Battery 1
    entity_base: jk_bms_bms0
```

<p align="center"><img src="docs/screen-only.png" alt="Screen-only mode: the main screen and the cells screen" width="440"></p>

The **SETTING** page of the screen changes the display mode, the battery name, the number of cells and the screen version, and saves them in the dashboard:

<p align="center"><img src="docs/screen-settings.png" alt="The SETTING page of the screen, with the screen version v1 or v2" width="440"></p>

- With `screen_cells` the **PACKS page is off** (the tab is greyed out and the back arrow of the cells page is hidden): every battery has its own two screens. With a master / slave group a selector above the screens chooses the pack.
- The round button still switches the display on and off; its tooltip says what a click will do. `button_all_pages: false` draws it only on the main screen.
- The **SETTING** tab opens a page with the display mode (full card / screen only), the name of the battery, the number of cells, the cell layout (8 cells, full card), the screen version, the button option and the cells screen under the main one. **Save to dashboard** asks for a second click and then writes the change into the dashboard configuration: it needs a dashboard edited in the user interface (not YAML mode) and an administrator account; otherwise use the card editor. The name and the cells can only be saved for a battery that is written in the card (not an auto-detected one).

#### Layout in a sections dashboard

With several batteries the screens follow the **width of the section** the card is in (*Section configuration → Appearance → Width*); each screen needs about 340 px:

| Section width | Screens |
|---|---|
| **Single** | one under the other |
| **Double** | two columns |
| **Triple** | three columns |
| **Full width** | side by side over the whole width (one column per battery; the rest wrap to the next row) |

In a sections dashboard the card takes the **whole width of its section** by default (`columns: full`); to make it narrower use the *Layout* tab of the card (or `grid_options` in YAML).

> If the card stays narrow in a wide section (Home Assistant keeps the width it saved when the card was first placed, `grid_options: { columns: 12 }`, and a saved width wins over what the card asks for), the screen-only card shows a notice with a button **Use the full width**. One click writes the full width into the dashboard (it needs an administrator account); no YAML to edit. By hand: `grid_options: { columns: full, rows: auto }` in the card's YAML, or the *Layout* tab.
 A narrow screen (a phone) always stacks the screens. The full card (`view: full`) puts at most two batteries in a row.

#### Balancing on the cells screen

While the balancer works, a moving line runs from the highest cell, which gives energy, to the lowest one, which receives it. The sensor `balancing_current` only sets the colour: **red** when it is positive, **blue** when it is negative.

The line between the two cells follows the free space between the numbers and never crosses one.

<p align="center"><img src="docs/screen-balancing-snake.gif" alt="Balancing on the cells screen, with a positive and a negative current" width="560"></p>

### 8 cells: two rows of 4 or one row of 8

A battery with 8 cells can be drawn in two different ways, chosen per battery in the editor (**Cell layout**) or with `rows` in YAML:

- **2 rows of 4** (default): two rows joined at the right end by the reversed-C busbar, the cables run to the first cell of the top row and from the last cell of the bottom row.
- **1 row of 8** (`rows: 1`): all the cells in one row, centred on the BMS; there is no long busbar, the black cables go to the minus terminal of cell 1 (the one next to the BMS) and the red cable runs round the end of the row and under it, to the plus terminal of cell 8. In this layout cell 1 is always the one next to the BMS, so the *cell 1 position* option is not used.

```yaml
batteries:
  - name: Battery 1
    entity_base: jk_bms_bms0
    cells: 8
    rows: 1      # 1 = one row of 8, omit (or 2) = two rows of 4
```

The animations below show both layouts while the battery is charging and then discharging at 40 A, with the balancing going between the highest and the lowest cell:

<p align="center"><b>2 rows of 4</b><br><img src="docs/layout-2x4.gif" alt="8 cells in two rows of 4" width="440"></p>
<p align="center"><b>1 row of 8</b><br><img src="docs/layout-1x8.gif" alt="8 cells in one row of 8" width="440"></p>

### Entities used

For each battery (`<base>` = `entity_base`): `sensor.<base>_cell_voltage_1..16`, `_cell_resistance_1..16`, `_total_voltage`, `_current`, `_power`, `_state_of_charge`, `_state_of_health`, `_capacity_remaining`, `_charging_cycles`, `_min_cell_voltage`, `_max_cell_voltage`, `_min_voltage_cell`, `_max_voltage_cell`, `_delta_cell_voltage`, `_balancing`, `_balancing_current`, `_temperature_sensor_1..4`, `_power_tube_temperature`, `_errors`, `_hardware_version`, `_software_version`, `_total_runtime_formatted`; `switch.<base>_charging|discharging|balancer|heating|display_always_on`; `number.<base>_balance_starting_voltage|balance_trigger_voltage|total_battery_capacity`; `binary_sensor.<base>_online_status`. Missing entities simply show `–`.

### Custom entity names

If your BMS entities do not follow the standard names above (a different `entity_base`, renamed sensors, a different integration), you can choose every sensor by hand:

1. Open the card editor and, under the battery, open **Sensors (manual, for custom entity names)**.
2. Every field already shows the entity found under the standard name. Change only the ones that are different in your installation. The fields are grouped: main values, cell statistics, temperatures, cell voltages, cell resistances, switches and other.
3. Only the entities that differ from the standard name are saved, in `batteries[].entities`:

```yaml
batteries:
  - name: Battery 1
    entity_base: jk_bms_bms0
    entities:
      total_voltage: sensor.my_pack_voltage
      cell_voltage_3: sensor.cell3_v
      charging: switch.my_charge_mosfet
```

The key is the end of the standard name (`total_voltage`, `cell_voltage_3`, `temperature_sensor_1`, `power_tube_temperature`, `charging`, ...).

### Victron (optional)

Victron is **optional and tested only with Venus OS** (Cerbo / GX / Raspberry Pi running Venus OS, entities like `sensor.victron_mqtt_...`). Without a `victron:` block the card shows only the batteries. Map the entities yourself if yours are named differently:

```yaml
victron:
  soc: sensor.victron_mqtt_battery_1_battery_soc
  voltage: sensor.victron_mqtt_battery_1_battery_voltage
  current: sensor.victron_mqtt_battery_1_battery_current
  power: sensor.victron_mqtt_battery_1_battery_power
  # also: consumed_amphours, time_to_go, battery_state, multiplus_voltage, inverter_state, system_state,
  #       dc_temp, consumed_ah, cycles, last_full_charge, alarm_low_battery
```

## Translations

The language can also be changed from the BMS screen: enlarge the screen, click **Language** and pick one (or *Automatic*, which follows Home Assistant). The whole card changes at once. The choice is remembered in that browser and wins over the `language` option.

<p align="center"><img src="docs/screen-language.png" alt="The language menu on the BMS screen" width="560"></p>

`translations/<code>.json`, one file per language, all bundled into the card by the build; English is the fallback. To add a language copy `translations/en.json` to `translations/<code>.json`, translate the values (keep the keys and the `{name}`-style placeholders), set `"_name"` and add the language to the list at the top of `src/i18n.js`. Pull requests are welcome. The texts drawn on the BMS screen are translated too (`scr_*` keys).

## Performance

The drawing is SVG with CSS and a few light timers. On phones and tablets the card switches to *lite* automatically (no bubbles, waves or glows, fewer electrons, slower refresh); force it with `performance: lite`. While a card editor is open the cards stay still, and a card that is off screen does not animate or refresh.

## Development

The source is split into modules in `src/` (styles, translations, Victron discovery, pack drawing, card, editor); `esbuild` bundles them into one file, `dist/jk-bms-battery-card.js`, which is what Home Assistant loads.

```bash
npm install
npm run build        # dist/jk-bms-battery-card.js (dist/ is committed: always rebuild before committing)
npm run watch        # rebuild on every change
npm run deploy                                 # build into dist/ and print the resource URL (copy the file into Home Assistant by hand)
```

Releases: publish a GitHub release (tag `v1.2.3`); the workflow builds with that version and attaches `jk-bms-battery-card.js`.

## Support

The card is free. If it is useful to you and you want to say thanks, you can [buy me a coffee](https://buymeacoffee.com/valimaties). It is entirely optional and does not change anything about support or the license.

## Credits

Licensed under the [MIT License](LICENSE). Built for the entities of [syssi/esphome-jk-bms](https://github.com/syssi/esphome-jk-bms). JK-BMS, EVE and Victron are trademarks of their owners; this project is not affiliated with them.
