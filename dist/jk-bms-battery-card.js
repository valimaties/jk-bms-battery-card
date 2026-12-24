(() => {
  // src/version.js
  var VERSION = true ? "1.0.6" : "dev";

  // src/state.js
  var ST = { lang: "en", editing: 0, langList: null };

  // translations/de.json
  var de_default = {
    _name: "Deutsch",
    title_default: "Batteriebank",
    voltage: "Spannung",
    current: "Strom",
    delta: "\u0394 Zellen",
    zoom: "Vergr\xF6\xDFern",
    close: "Schlie\xDFen",
    pick_battery: "Batterie w\xE4hlen",
    screen_tip: "BMS-Display \xB7 Klick: vergr\xF6\xDFern",
    pwr_tip: "BMS-Display: ein / aus (display_always_on)",
    pwr_off: "Display ausschalten",
    pwr_on: "Display einschalten",
    st_charging: "l\xE4dt",
    st_discharging: "entl\xE4dt",
    st_idle: "Ruhe",
    st_offline: "offline",
    remaining: "Verbleibend",
    temperature: "Temperatur",
    cycles_soh: "Zyklen \xB7 SOH",
    balancing: "Balancing",
    bal_off: "aus",
    bal_wait: "wartet",
    starts_at: "Startet bei",
    cells_ok: "Zellen ausgeglichen",
    cells_small: "Geringer Unterschied zwischen den Zellen",
    cells_bad: "Zellen unausgeglichen",
    a_offline: "{name}: keine Verbindung",
    a_imb: "{name}: {mv} mV Unterschied zwischen den Zellen",
    a_temp: "{name}: Temperatur {t}\xB0",
    lowbat_warn: "Warnung: Batterie schwach",
    group_name: "Gruppe \xB7 {n} Batterien",
    sw_charge: "Laden",
    sw_discharge: "Entladen",
    sw_balance: "Balancing",
    sw_heat: "Heizung",
    sw_charge_n: "das Laden",
    sw_discharge_n: "das Entladen",
    sw_balance_n: "das Balancing",
    sw_heat_n: "die Heizung",
    confirm_off: "{what} bei {name} ausschalten?",
    confirm_on: "{what} bei {name} einschalten?",
    yes_off: "Ja, ausschalten",
    yes_on: "Ja, einschalten",
    cancel: "Abbrechen",
    g_bat: "Batterie \xB7 SmartShunt",
    g_inv: "MultiPlus-II",
    g_hist: "Verlauf",
    vt_soc: "SoC SmartShunt",
    vt_voltage: "SmartShunt-Spannung",
    vt_current: "Strom",
    vt_power: "Leistung",
    vt_consumed_amphours: "Verbraucht seit voll",
    vt_time_to_go: "Restzeit",
    vt_battery_state: "Batteriestatus",
    vt_multiplus_voltage: "Multiplus-II-Spannung",
    vt_inverter_state: "Wechselrichterstatus",
    vt_system_state: "Systemstatus",
    vt_dc_temp: "DC-Temp.",
    vt_consumed_ah: "Gesamtverbrauch",
    vt_cycles: "Ladezyklen",
    vt_last_full_charge: "Letzte Volladung",
    vt_alarm_low_battery: "Alarm Batterie schwach",
    ed_batteries: "Batterien",
    ed_detect: "Batterien aus HA erkennen",
    ed_add: "+ Manuell hinzuf\xFCgen",
    ed_found: "{n} JK-BMS in Home Assistant gefunden.",
    ed_victron: "Victron SmartShunt / MultiPlus (optional \xB7 nur mit Venus OS getestet)",
    ed_vdetect: "Victron erkennen",
    ed_vsummary: "Victron-Entit\xE4ten (werden beim \xD6ffnen geladen)",
    ed_independent: "Unabh\xE4ngig",
    ed_delete: "Batterie l\xF6schen",
    ed_battery_n: "Batterie {n}",
    ed_name: "Anzeigename",
    ed_name_ph: "z. B. Alte Batterie",
    ed_entity: "JK-BMS-Entit\xE4t",
    ed_integration: "Integration",
    ed_choose: "\u2013 Batterie w\xE4hlen \u2013",
    ed_cell1: "Position von Zelle 1",
    pos_tl: "oben links",
    pos_tr: "oben rechts",
    pos_bl: "unten links",
    pos_br: "unten rechts",
    ed_role: "Rolle in der Gruppe",
    ed_display: "BMS-Display-Schalter (display always on, optional)",
    ed_display_hint: "ESPHome-Schalter, der das BMS-Display eingeschaltet l\xE4sst; die Taste auf dem Display in der Karte schaltet ihn ein oder aus. Wird meist automatisch ausgef\xFCllt.",
    lbl_title: "Titel",
    lbl_cells: "Zellen / Batterie",
    lbl_temps: "Temperatursensoren",
    ed_heating: "Heizung-Schaltfl\xE4che anzeigen (ausblenden, wenn dieses BMS keine Heizmatten hat)",
    ed_rows: "Anordnung der Zellen",
    ed_rows_2: "2 Reihen mit je 4",
    ed_rows_1: "1 Reihe mit 8",
    ed_sensors: "Sensoren (manuell, f\xFCr eigene Entit\xE4tsnamen)",
    ed_sensors_hint: "Jedes Feld zeigt bereits die unter dem Standardnamen gefundene Entit\xE4t. \xC4ndern Sie sie nur, wenn Ihre Sensoren eigene Namen haben.",
    ed_loading: "Entit\xE4tsauswahl wird geladen\u2026",
    eg_main: "Hauptwerte",
    eg_cellsum: "Zellstatistik",
    eg_temps: "Temperaturen",
    eg_cellv: "Zellspannungen",
    eg_cellr: "Zellwiderst\xE4nde",
    eg_switches: "Schalter",
    eg_other: "Sonstiges",
    ek_cell_voltage: "Spannung Zelle {n}",
    ek_cell_resistance: "Widerstand Zelle {n}",
    ek_temperature_sensor: "Temperatursensor {n}",
    ek_total_voltage: "Gesamtspannung",
    ek_current: "Strom",
    ek_power: "Leistung",
    ek_state_of_charge: "Ladezustand",
    ek_state_of_health: "Gesundheitszustand",
    ek_capacity_remaining: "Restkapazit\xE4t",
    ek_total_battery_capacity: "Gesamtkapazit\xE4t der Batterie",
    ek_charging_cycles: "Ladezyklen",
    ek_max_cell_voltage: "Max. Zellspannung",
    ek_min_cell_voltage: "Min. Zellspannung",
    ek_max_voltage_cell: "Zelle mit max. Spannung (Nummer)",
    ek_min_voltage_cell: "Zelle mit min. Spannung (Nummer)",
    ek_delta_cell_voltage: "Zellspannungsdifferenz",
    ek_average_cell_voltage: "Mittlere Zellspannung",
    ek_balancer_bitmask: "Balancer-Bitmaske",
    ek_power_tube_temperature: "MOS-Temperatur",
    ek_charging: "Laden",
    ek_discharging: "Entladen",
    ek_balancer: "Balancing",
    ek_heating: "Heizung",
    ek_balance_starting_voltage: "Balancing-Startspannung",
    ek_balance_trigger_voltage: "Balancing-Ausl\xF6sespannung",
    ek_online_status: "Online-Status",
    ek_errors: "Fehler",
    ek_hardware_version: "Hardware-Version",
    ek_software_version: "Software-Version",
    ek_total_runtime_formatted: "Gesamtlaufzeit",
    ek_charge_status: "Ladestatus",
    ek_operation_status: "Betriebsstatus",
    lbl_cellres: "Zellwiderst\xE4nde anzeigen",
    lbl_glare: "Lichtreflexion auf dem BMS-Display",
    lbl_btnall: "Runden Display-Knopf auf allen Seiten des Bildschirms zeigen (sonst nur auf der Hauptseite)",
    ed_advanced: "Erweiterte Einstellungen",
    lbl_language: "Sprache",
    lang_auto: "Automatisch (Home Assistant)",
    preview_off: "Die Live-Vorschau ist beim Bearbeiten ausgeschaltet (spart Ressourcen).",
    scr_vtg: "Spg.",
    scr_cur: "Str.",
    scr_batcap: "Bat.-Kapaz.(Ah)",
    scr_remcap: "Restkapaz.(Ah)",
    scr_maxcell: "Zelle Max",
    scr_mincell: "Zelle Min",
    scr_temp: "Temp",
    scr_pwr: "Leist.(kW)",
    scr_alarm: "Alarm",
    scr_balcur: "Bal.-Strom",
    scr_packs: "Packs",
    scr_chg: "LAD",
    scr_dch: "ENT",
    scr_tab_group: "GRUPPE",
    scr_tab_packs: "PACKS",
    scr_tab_setting: "EINSTELL.",
    scr_st_view: "Anzeigemodus",
    scr_st_name: "Batteriename",
    scr_st_cells: "Zellen",
    scr_st_rows: "Zellenanordnung",
    scr_st_ver: "Bildschirmversion",
    sver_1: "v1 (breiter Rahmen)",
    sver_2: "v2 (schmaler Rahmen)",
    lbl_zoompos: "Position der Lupe",
    pos_right: "Rechts",
    pos_left: "Links",
    scr_st_btn: "Knopf auf allen Seiten",
    scr_st_cells2: "Zellenbildschirm darunter",
    scr_st_save: "Im Dashboard speichern",
    scr_st_confirm: "Speichern best\xE4tigen",
    scr_st_saving: "Speichern\u2026",
    scr_st_ok: "Gespeichert",
    scr_st_nochg: "Nichts ge\xE4ndert",
    scr_st_err_ws: "Speichern geht nur in Home Assistant",
    scr_st_err_yaml: "Dashboard nicht \xE4nderbar (YAML-Modus oder keine Rechte): Karteneditor benutzen",
    scr_st_err_nf: "Diese Karte wurde im Dashboard nicht gefunden",
    scr_st_err_many: "Mehrere gleiche Karten: diese im Editor \xE4ndern",
    scr_st_err_save: "Speichern fehlgeschlagen: {e}",
    scr_st_err_auto: "Name und Zellen brauchen eine in der Karte eingetragene Batterie (nicht automatisch erkannt)",
    scr_note_narrow: "Die Karte nutzt nur einen Teil der Breite ihres Abschnitts.",
    scr_note_btn: "Volle Breite nutzen",
    scr_batcap2: "Bat.-Kapazit\xE4t",
    scr_remcap2: "Restkapazit\xE4t",
    scr_voldiff: "Spg.-Diff.",
    scr_cellsv: "Zellspannungen",
    scr_on: "AN",
    scr_off: "AUS",
    scr_normal: "Normal",
    scr_alarmv: "Alarm",
    scr_language: "Sprache",
    bms_hw: "HW",
    bms_sw: "SW",
    bms_time: "Zeit",
    st_balancing: "Balancing",
    lbl_perf: "Leistung",
    perf_auto: "Automatisch (schlanker auf Handy/Tablet)",
    perf_full: "Alle Effekte",
    perf_lite: "Leicht (ohne Blasen, Wellen und Leuchten)",
    lbl_view: "Ansicht",
    view_full: "Komplette Karte",
    view_screen: "Nur JK-Bildschirm",
    lbl_vpage: "Bildschirmseite",
    vpage_group: "Hauptbildschirm",
    vpage_cells: "Zellenbildschirm",
    lbl_scells: "Zellenbildschirm unter dem Hauptbildschirm (die Seite PACKS ist dann aus)"
  };

  // translations/en.json
  var en_default = {
    _name: "English",
    title_default: "Battery bank",
    voltage: "Voltage",
    current: "Current",
    delta: "\u0394 cells",
    zoom: "Enlarge",
    close: "Close",
    pick_battery: "Choose battery",
    screen_tip: "BMS screen \xB7 click: enlarge",
    pwr_tip: "BMS screen: on / off (display_always_on)",
    pwr_off: "Turn the display off",
    pwr_on: "Turn the display on",
    st_charging: "charging",
    st_discharging: "discharging",
    st_idle: "idle",
    st_offline: "offline",
    remaining: "Remaining",
    temperature: "Temperature",
    cycles_soh: "Cycles \xB7 SOH",
    balancing: "Balancing",
    bal_off: "off",
    bal_wait: "waiting",
    starts_at: "Starts at",
    cells_ok: "Cells balanced",
    cells_small: "Small difference between cells",
    cells_bad: "Cells unbalanced",
    a_offline: "{name}: no connection",
    a_imb: "{name}: {mv} mV imbalance between cells",
    a_temp: "{name}: temperature {t}\xB0",
    lowbat_warn: "low battery warning",
    group_name: "Group \xB7 {n} batteries",
    sw_charge: "Charging",
    sw_discharge: "Discharging",
    sw_balance: "Balancing",
    sw_heat: "Heating",
    sw_charge_n: "charging",
    sw_discharge_n: "discharging",
    sw_balance_n: "balancing",
    sw_heat_n: "heating",
    confirm_off: "Turn off {what} on {name}?",
    confirm_on: "Turn on {what} on {name}?",
    yes_off: "Yes, turn off",
    yes_on: "Yes, turn on",
    cancel: "Cancel",
    g_bat: "Battery \xB7 SmartShunt",
    g_inv: "MultiPlus-II",
    g_hist: "History",
    vt_soc: "SoC SmartShunt",
    vt_voltage: "SmartShunt voltage",
    vt_current: "Current",
    vt_power: "Power",
    vt_consumed_amphours: "Consumed since full",
    vt_time_to_go: "Time left",
    vt_battery_state: "Battery state",
    vt_multiplus_voltage: "Multiplus II voltage",
    vt_inverter_state: "Inverter state",
    vt_system_state: "System status",
    vt_dc_temp: "DC temp.",
    vt_consumed_ah: "Total consumed",
    vt_cycles: "Charge cycles",
    vt_last_full_charge: "Last full charge",
    vt_alarm_low_battery: "Low battery alarm",
    ed_batteries: "Batteries",
    ed_detect: "Detect batteries from HA",
    ed_add: "+ Add manually",
    ed_found: "{n} JK-BMS found in Home Assistant.",
    ed_victron: "Victron SmartShunt / MultiPlus (optional \xB7 tested only with Venus OS)",
    ed_vdetect: "Detect Victron",
    ed_vsummary: "Victron entities (loaded when opened)",
    ed_independent: "Independent",
    ed_delete: "Delete battery",
    ed_battery_n: "Battery {n}",
    ed_name: "Display name",
    ed_name_ph: "e.g. Old battery",
    ed_entity: "JK-BMS entity",
    ed_integration: "Integration",
    ed_choose: "\u2013 choose battery \u2013",
    ed_cell1: "Cell 1 position",
    pos_tl: "top-left",
    pos_tr: "top-right",
    pos_bl: "bottom-left",
    pos_br: "bottom-right",
    ed_role: "Role in group",
    ed_display: "BMS screen switch (display always on, optional)",
    ed_display_hint: "ESPHome switch that keeps the BMS screen on; the button on the screen in the card turns it on/off. Usually filled in automatically.",
    lbl_title: "Title",
    lbl_cells: "Cells / battery",
    lbl_temps: "Temperature sensors",
    ed_heating: "Show the Heating button (hide it if this BMS has no heating plates)",
    ed_rows: "Cell layout",
    ed_rows_2: "2 rows of 4",
    ed_rows_1: "1 row of 8",
    ed_sensors: "Sensors (manual, for custom entity names)",
    ed_sensors_hint: "Each field already shows the entity found under the standard name. Change it only if your sensors have custom names.",
    ed_loading: "Loading the entity pickers\u2026",
    eg_main: "Main values",
    eg_cellsum: "Cell statistics",
    eg_temps: "Temperatures",
    eg_cellv: "Cell voltages",
    eg_cellr: "Cell resistances",
    eg_switches: "Switches",
    eg_other: "Other",
    ek_cell_voltage: "Cell {n} voltage",
    ek_cell_resistance: "Cell {n} resistance",
    ek_temperature_sensor: "Temperature sensor {n}",
    ek_total_voltage: "Total voltage",
    ek_current: "Current",
    ek_power: "Power",
    ek_state_of_charge: "State of charge",
    ek_state_of_health: "State of health",
    ek_capacity_remaining: "Remaining capacity",
    ek_total_battery_capacity: "Total battery capacity",
    ek_charging_cycles: "Charging cycles",
    ek_max_cell_voltage: "Max cell voltage",
    ek_min_cell_voltage: "Min cell voltage",
    ek_max_voltage_cell: "Max voltage cell (number)",
    ek_min_voltage_cell: "Min voltage cell (number)",
    ek_delta_cell_voltage: "Cell voltage delta",
    ek_average_cell_voltage: "Average cell voltage",
    ek_balancer_bitmask: "Balancer bitmask",
    ek_power_tube_temperature: "MOS temperature",
    ek_charging: "Charging",
    ek_discharging: "Discharging",
    ek_balancer: "Balancer",
    ek_heating: "Heating",
    ek_balance_starting_voltage: "Balance starting voltage",
    ek_balance_trigger_voltage: "Balance trigger voltage",
    ek_online_status: "Online status",
    ek_errors: "Errors",
    ek_hardware_version: "Hardware version",
    ek_software_version: "Software version",
    ek_total_runtime_formatted: "Total runtime",
    ek_charge_status: "Charge status",
    ek_operation_status: "Operation status",
    lbl_cellres: "Show cell resistances",
    lbl_glare: "Light reflection on the BMS screen",
    lbl_btnall: "Show the round display button on every page of the screen (otherwise only on the main page)",
    ed_advanced: "Advanced settings",
    lbl_language: "Language",
    lang_auto: "Automatic (Home Assistant)",
    preview_off: "Live preview is switched off while editing (saves resources).",
    scr_vtg: "Vtg.",
    scr_cur: "Cur.",
    scr_batcap: "Bat-Capacity(Ah)",
    scr_remcap: "Rem-Capacity(Ah)",
    scr_maxcell: "Max.Cell",
    scr_mincell: "Min.Cell",
    scr_temp: "Temp",
    scr_pwr: "Pwr(kW)",
    scr_alarm: "Alarm",
    scr_balcur: "Bal.cur.",
    scr_packs: "Packs",
    scr_chg: "CHG",
    scr_dch: "DCH",
    scr_tab_group: "GROUP",
    scr_tab_packs: "PACKS",
    scr_tab_setting: "SETTING",
    scr_st_view: "Display mode",
    scr_st_name: "Battery name",
    scr_st_cells: "Cells",
    scr_st_rows: "Cell layout",
    scr_st_ver: "Screen version",
    sver_1: "v1 (wide frame)",
    sver_2: "v2 (narrow frame)",
    lbl_zoompos: "Zoom button position",
    pos_right: "Right",
    pos_left: "Left",
    scr_st_btn: "Button on every page",
    scr_st_cells2: "Cells screen below",
    scr_st_save: "Save to dashboard",
    scr_st_confirm: "Confirm save",
    scr_st_saving: "Saving\u2026",
    scr_st_ok: "Saved",
    scr_st_nochg: "Nothing changed",
    scr_st_err_ws: "Saving works only inside Home Assistant",
    scr_st_err_yaml: "Cannot edit this dashboard (YAML mode or no permission): use the card editor",
    scr_st_err_nf: "This card was not found in the dashboard",
    scr_st_err_many: "Several identical cards: change this one in the editor",
    scr_st_err_save: "Could not save: {e}",
    scr_st_err_auto: "Name and cells need a battery listed in the card (not auto-detected)",
    scr_note_narrow: "The card uses only part of the width of its section.",
    scr_note_btn: "Use the full width",
    scr_batcap2: "Bat-Capacity",
    scr_remcap2: "Rem-Capacity",
    scr_voldiff: "Vol.diff",
    scr_cellsv: "Cells Voltage",
    scr_on: "ON",
    scr_off: "OFF",
    scr_normal: "Normal",
    scr_alarmv: "Alarm",
    scr_language: "Language",
    bms_hw: "HW",
    bms_sw: "SW",
    bms_time: "Time",
    st_balancing: "balancing",
    lbl_perf: "Performance",
    perf_auto: "Automatic (lighter on phones/tablets)",
    perf_full: "Full effects",
    perf_lite: "Light (no bubbles, waves or glows)",
    lbl_view: "View",
    view_full: "Full card",
    view_screen: "JK screen only",
    lbl_vpage: "Screen page",
    vpage_group: "Main screen",
    vpage_cells: "Cells screen",
    lbl_scells: "Cells screen under the main screen (the PACKS page is then off)"
  };

  // translations/es.json
  var es_default = {
    _name: "Espa\xF1ol",
    title_default: "Banco de bater\xEDas",
    voltage: "Tensi\xF3n",
    current: "Corriente",
    delta: "\u0394 celdas",
    zoom: "Ampliar",
    close: "Cerrar",
    pick_battery: "Elegir bater\xEDa",
    screen_tip: "Pantalla BMS \xB7 clic: ampliar",
    pwr_tip: "Pantalla BMS: encendida / apagada (display_always_on)",
    pwr_off: "Apagar la pantalla",
    pwr_on: "Encender la pantalla",
    st_charging: "cargando",
    st_discharging: "descargando",
    st_idle: "en reposo",
    st_offline: "sin conexi\xF3n",
    remaining: "Restante",
    temperature: "Temperatura",
    cycles_soh: "Ciclos \xB7 SOH",
    balancing: "Balanceo",
    bal_off: "apagado",
    bal_wait: "en espera",
    starts_at: "Inicia en",
    cells_ok: "Celdas equilibradas",
    cells_small: "Peque\xF1a diferencia entre celdas",
    cells_bad: "Celdas desequilibradas",
    a_offline: "{name}: sin conexi\xF3n",
    a_imb: "{name}: desequilibrio de {mv} mV entre celdas",
    a_temp: "{name}: temperatura {t}\xB0",
    lowbat_warn: "aviso de bater\xEDa baja",
    group_name: "Grupo \xB7 {n} bater\xEDas",
    sw_charge: "Carga",
    sw_discharge: "Descarga",
    sw_balance: "Balanceo",
    sw_heat: "Calefacci\xF3n",
    sw_charge_n: "la carga",
    sw_discharge_n: "la descarga",
    sw_balance_n: "el balanceo",
    sw_heat_n: "la calefacci\xF3n",
    confirm_off: "\xBFApagar {what} en {name}?",
    confirm_on: "\xBFEncender {what} en {name}?",
    yes_off: "S\xED, apagar",
    yes_on: "S\xED, encender",
    cancel: "Cancelar",
    g_bat: "Bater\xEDa \xB7 SmartShunt",
    g_inv: "MultiPlus-II",
    g_hist: "Historial",
    vt_soc: "SoC SmartShunt",
    vt_voltage: "Tensi\xF3n SmartShunt",
    vt_current: "Corriente",
    vt_power: "Potencia",
    vt_consumed_amphours: "Consumido desde lleno",
    vt_time_to_go: "Tiempo restante",
    vt_battery_state: "Estado de la bater\xEDa",
    vt_multiplus_voltage: "Tensi\xF3n Multiplus II",
    vt_inverter_state: "Estado del inversor",
    vt_system_state: "Estado del sistema",
    vt_dc_temp: "Temp. DC",
    vt_consumed_ah: "Consumo total",
    vt_cycles: "Ciclos de carga",
    vt_last_full_charge: "\xDAltima carga completa",
    vt_alarm_low_battery: "Alarma de bater\xEDa baja",
    ed_batteries: "Bater\xEDas",
    ed_detect: "Detectar bater\xEDas desde HA",
    ed_add: "+ A\xF1adir manualmente",
    ed_found: "{n} JK-BMS encontrados en Home Assistant.",
    ed_victron: "Victron SmartShunt / MultiPlus (opcional \xB7 probado solo con Venus OS)",
    ed_vdetect: "Detectar Victron",
    ed_vsummary: "Entidades Victron (se cargan al abrir)",
    ed_independent: "Independiente",
    ed_delete: "Eliminar bater\xEDa",
    ed_battery_n: "Bater\xEDa {n}",
    ed_name: "Nombre mostrado",
    ed_name_ph: "p. ej. Bater\xEDa antigua",
    ed_entity: "Entidad JK-BMS",
    ed_integration: "Integraci\xF3n",
    ed_choose: "\u2013 elegir bater\xEDa \u2013",
    ed_cell1: "Posici\xF3n de la celda 1",
    pos_tl: "arriba-izquierda",
    pos_tr: "arriba-derecha",
    pos_bl: "abajo-izquierda",
    pos_br: "abajo-derecha",
    ed_role: "Rol en el grupo",
    ed_display: "Interruptor de la pantalla BMS (display always on, opcional)",
    ed_display_hint: "Interruptor de ESPHome que mantiene encendida la pantalla BMS; el bot\xF3n de la pantalla en la tarjeta lo enciende o apaga. Normalmente se rellena solo.",
    lbl_title: "T\xEDtulo",
    lbl_cells: "Celdas / bater\xEDa",
    lbl_temps: "Sensores de temperatura",
    ed_heating: "Mostrar el bot\xF3n Calefacci\xF3n (oc\xFAltalo si este BMS no tiene placas calefactoras)",
    ed_rows: "Disposici\xF3n de las celdas",
    ed_rows_2: "2 filas de 4",
    ed_rows_1: "1 fila de 8",
    ed_sensors: "Sensores (manual, para nombres personalizados)",
    ed_sensors_hint: "Cada campo ya muestra la entidad encontrada con el nombre est\xE1ndar. C\xE1mbiala solo si tus sensores tienen nombres personalizados.",
    ed_loading: "Cargando los selectores de entidades\u2026",
    eg_main: "Valores principales",
    eg_cellsum: "Estad\xEDsticas de celdas",
    eg_temps: "Temperaturas",
    eg_cellv: "Tensiones de las celdas",
    eg_cellr: "Resistencias de las celdas",
    eg_switches: "Interruptores",
    eg_other: "Otros",
    ek_cell_voltage: "Tensi\xF3n celda {n}",
    ek_cell_resistance: "Resistencia celda {n}",
    ek_temperature_sensor: "Sensor de temperatura {n}",
    ek_total_voltage: "Tensi\xF3n total",
    ek_current: "Corriente",
    ek_power: "Potencia",
    ek_state_of_charge: "Estado de carga",
    ek_state_of_health: "Estado de salud",
    ek_capacity_remaining: "Capacidad restante",
    ek_total_battery_capacity: "Capacidad total de la bater\xEDa",
    ek_charging_cycles: "Ciclos de carga",
    ek_max_cell_voltage: "Tensi\xF3n m\xE1x. de celda",
    ek_min_cell_voltage: "Tensi\xF3n m\xEDn. de celda",
    ek_max_voltage_cell: "Celda con tensi\xF3n m\xE1x. (n\xFAmero)",
    ek_min_voltage_cell: "Celda con tensi\xF3n m\xEDn. (n\xFAmero)",
    ek_delta_cell_voltage: "Diferencia de tensi\xF3n de celdas",
    ek_average_cell_voltage: "Tensi\xF3n media de celdas",
    ek_balancer_bitmask: "M\xE1scara de balanceo",
    ek_power_tube_temperature: "Temperatura MOS",
    ek_charging: "Carga",
    ek_discharging: "Descarga",
    ek_balancer: "Balanceo",
    ek_heating: "Calefacci\xF3n",
    ek_balance_starting_voltage: "Tensi\xF3n de inicio de balanceo",
    ek_balance_trigger_voltage: "Tensi\xF3n de activaci\xF3n de balanceo",
    ek_online_status: "Estado en l\xEDnea",
    ek_errors: "Errores",
    ek_hardware_version: "Versi\xF3n de hardware",
    ek_software_version: "Versi\xF3n de software",
    ek_total_runtime_formatted: "Tiempo total de funcionamiento",
    ek_charge_status: "Estado de carga (estado)",
    ek_operation_status: "Estado de funcionamiento",
    lbl_cellres: "Mostrar las resistencias de las celdas",
    lbl_glare: "Reflejo de luz en la pantalla BMS",
    lbl_btnall: "Mostrar el bot\xF3n redondo de la pantalla en todas las p\xE1ginas (si no, solo en la principal)",
    ed_advanced: "Ajustes avanzados",
    lbl_language: "Idioma",
    lang_auto: "Autom\xE1tico (Home Assistant)",
    preview_off: "La vista previa en vivo est\xE1 desactivada al editar (ahorra recursos).",
    scr_vtg: "Tens.",
    scr_cur: "Corr.",
    scr_batcap: "Cap. bat.(Ah)",
    scr_remcap: "Cap. rest.(Ah)",
    scr_maxcell: "Celda M\xE1x",
    scr_mincell: "Celda M\xEDn",
    scr_temp: "Temp",
    scr_pwr: "Pot.(kW)",
    scr_alarm: "Alarma",
    scr_balcur: "Corr.equil.",
    scr_packs: "Packs",
    scr_chg: "CAR",
    scr_dch: "DES",
    scr_tab_group: "GRUPO",
    scr_tab_packs: "PACKS",
    scr_tab_setting: "AJUSTES",
    scr_st_view: "Modo de visualizaci\xF3n",
    scr_st_name: "Nombre de la bater\xEDa",
    scr_st_cells: "Celdas",
    scr_st_rows: "Disposici\xF3n de las celdas",
    scr_st_ver: "Versi\xF3n de la pantalla",
    sver_1: "v1 (marco ancho)",
    sver_2: "v2 (marco estrecho)",
    lbl_zoompos: "Posici\xF3n de la lupa",
    pos_right: "Derecha",
    pos_left: "Izquierda",
    scr_st_btn: "Bot\xF3n en todas las p\xE1ginas",
    scr_st_cells2: "Pantalla de celdas debajo",
    scr_st_save: "Guardar en el panel",
    scr_st_confirm: "Confirmar guardado",
    scr_st_saving: "Guardando\u2026",
    scr_st_ok: "Guardado",
    scr_st_nochg: "Nada que guardar",
    scr_st_err_ws: "Guardar solo funciona dentro de Home Assistant",
    scr_st_err_yaml: "No se puede editar este panel (modo YAML o permisos): usa el editor de la tarjeta",
    scr_st_err_nf: "No se encontr\xF3 esta tarjeta en el panel",
    scr_st_err_many: "Varias tarjetas id\xE9nticas: c\xE1mbiala en el editor",
    scr_st_err_save: "No se pudo guardar: {e}",
    scr_st_err_auto: "El nombre y las celdas requieren una bater\xEDa escrita en la tarjeta (no detectada autom\xE1ticamente)",
    scr_note_narrow: "La tarjeta solo usa una parte del ancho de su secci\xF3n.",
    scr_note_btn: "Usar todo el ancho",
    scr_batcap2: "Cap. bater\xEDa",
    scr_remcap2: "Cap. restante",
    scr_voldiff: "Dif. tens.",
    scr_cellsv: "Tensiones de celdas",
    scr_on: "ON",
    scr_off: "OFF",
    scr_normal: "Normal",
    scr_alarmv: "Alarma",
    scr_language: "Idioma",
    bms_hw: "HW",
    bms_sw: "SW",
    bms_time: "Tiempo",
    st_balancing: "balanceo",
    lbl_perf: "Rendimiento",
    perf_auto: "Autom\xE1tico (m\xE1s ligero en m\xF3vil/tablet)",
    perf_full: "Efectos completos",
    perf_lite: "Ligero (sin burbujas, olas ni brillos)",
    lbl_view: "Vista",
    view_full: "Tarjeta completa",
    view_screen: "Solo pantalla JK",
    lbl_vpage: "P\xE1gina de la pantalla",
    vpage_group: "Pantalla principal",
    vpage_cells: "Pantalla de celdas",
    lbl_scells: "Pantalla de celdas bajo la principal (la p\xE1gina PACKS se desactiva)"
  };

  // translations/fr.json
  var fr_default = {
    _name: "Fran\xE7ais",
    title_default: "Banc de batteries",
    voltage: "Tension",
    current: "Courant",
    delta: "\u0394 cellules",
    zoom: "Agrandir",
    close: "Fermer",
    pick_battery: "Choisir la batterie",
    screen_tip: "\xC9cran BMS \xB7 clic : agrandir",
    pwr_tip: "\xC9cran BMS : allum\xE9 / \xE9teint (display_always_on)",
    pwr_off: "\xC9teindre l'\xE9cran",
    pwr_on: "Allumer l'\xE9cran",
    st_charging: "en charge",
    st_discharging: "en d\xE9charge",
    st_idle: "au repos",
    st_offline: "hors ligne",
    remaining: "Restant",
    temperature: "Temp\xE9rature",
    cycles_soh: "Cycles \xB7 SOH",
    balancing: "\xC9quilibrage",
    bal_off: "arr\xEAt\xE9",
    bal_wait: "en attente",
    starts_at: "D\xE9marre \xE0",
    cells_ok: "Cellules \xE9quilibr\xE9es",
    cells_small: "Faible \xE9cart entre les cellules",
    cells_bad: "Cellules d\xE9s\xE9quilibr\xE9es",
    a_offline: "{name} : pas de connexion",
    a_imb: "{name} : d\xE9s\xE9quilibre de {mv} mV entre les cellules",
    a_temp: "{name} : temp\xE9rature {t}\xB0",
    lowbat_warn: "avertissement batterie faible",
    group_name: "Groupe \xB7 {n} batteries",
    sw_charge: "Charge",
    sw_discharge: "D\xE9charge",
    sw_balance: "\xC9quilibrage",
    sw_heat: "Chauffage",
    sw_charge_n: "la charge",
    sw_discharge_n: "la d\xE9charge",
    sw_balance_n: "l'\xE9quilibrage",
    sw_heat_n: "le chauffage",
    confirm_off: "Arr\xEAter {what} sur {name} ?",
    confirm_on: "D\xE9marrer {what} sur {name} ?",
    yes_off: "Oui, arr\xEAter",
    yes_on: "Oui, d\xE9marrer",
    cancel: "Annuler",
    g_bat: "Batterie \xB7 SmartShunt",
    g_inv: "MultiPlus-II",
    g_hist: "Historique",
    vt_soc: "SoC SmartShunt",
    vt_voltage: "Tension SmartShunt",
    vt_current: "Courant",
    vt_power: "Puissance",
    vt_consumed_amphours: "Consomm\xE9 depuis plein",
    vt_time_to_go: "Temps restant",
    vt_battery_state: "\xC9tat de la batterie",
    vt_multiplus_voltage: "Tension Multiplus II",
    vt_inverter_state: "\xC9tat de l'onduleur",
    vt_system_state: "Statut du syst\xE8me",
    vt_dc_temp: "Temp. DC",
    vt_consumed_ah: "Consommation totale",
    vt_cycles: "Cycles de charge",
    vt_last_full_charge: "Derni\xE8re charge compl\xE8te",
    vt_alarm_low_battery: "Alarme batterie faible",
    ed_batteries: "Batteries",
    ed_detect: "D\xE9tecter les batteries depuis HA",
    ed_add: "+ Ajouter manuellement",
    ed_found: "{n} JK-BMS trouv\xE9s dans Home Assistant.",
    ed_victron: "Victron SmartShunt / MultiPlus (facultatif \xB7 test\xE9 uniquement avec Venus OS)",
    ed_vdetect: "D\xE9tecter Victron",
    ed_vsummary: "Entit\xE9s Victron (charg\xE9es \xE0 l'ouverture)",
    ed_independent: "Ind\xE9pendante",
    ed_delete: "Supprimer la batterie",
    ed_battery_n: "Batterie {n}",
    ed_name: "Nom affich\xE9",
    ed_name_ph: "ex. Ancienne batterie",
    ed_entity: "Entit\xE9 JK-BMS",
    ed_integration: "Int\xE9gration",
    ed_choose: "\u2013 choisir la batterie \u2013",
    ed_cell1: "Position de la cellule 1",
    pos_tl: "haut-gauche",
    pos_tr: "haut-droite",
    pos_bl: "bas-gauche",
    pos_br: "bas-droite",
    ed_role: "R\xF4le dans le groupe",
    ed_display: "Interrupteur de l'\xE9cran BMS (display always on, facultatif)",
    ed_display_hint: "Interrupteur ESPHome qui garde l'\xE9cran BMS allum\xE9 ; le bouton de l'\xE9cran dans la carte l'active ou le d\xE9sactive. G\xE9n\xE9ralement rempli automatiquement.",
    lbl_title: "Titre",
    lbl_cells: "Cellules / batterie",
    lbl_temps: "Capteurs de temp\xE9rature",
    ed_heating: "Afficher le bouton Chauffage (\xE0 masquer si ce BMS n'a pas de plaques chauffantes)",
    ed_rows: "Disposition des cellules",
    ed_rows_2: "2 rang\xE9es de 4",
    ed_rows_1: "1 rang\xE9e de 8",
    ed_sensors: "Capteurs (manuel, pour des noms personnalis\xE9s)",
    ed_sensors_hint: "Chaque champ affiche d\xE9j\xE0 l'entit\xE9 trouv\xE9e avec le nom standard. Ne la changez que si vos capteurs ont des noms personnalis\xE9s.",
    ed_loading: "Chargement des s\xE9lecteurs d'entit\xE9s\u2026",
    eg_main: "Valeurs principales",
    eg_cellsum: "Statistiques des cellules",
    eg_temps: "Temp\xE9ratures",
    eg_cellv: "Tensions des cellules",
    eg_cellr: "R\xE9sistances des cellules",
    eg_switches: "Interrupteurs",
    eg_other: "Autres",
    ek_cell_voltage: "Tension cellule {n}",
    ek_cell_resistance: "R\xE9sistance cellule {n}",
    ek_temperature_sensor: "Capteur de temp\xE9rature {n}",
    ek_total_voltage: "Tension totale",
    ek_current: "Courant",
    ek_power: "Puissance",
    ek_state_of_charge: "\xC9tat de charge",
    ek_state_of_health: "\xC9tat de sant\xE9",
    ek_capacity_remaining: "Capacit\xE9 restante",
    ek_total_battery_capacity: "Capacit\xE9 totale de la batterie",
    ek_charging_cycles: "Cycles de charge",
    ek_max_cell_voltage: "Tension max. cellule",
    ek_min_cell_voltage: "Tension min. cellule",
    ek_max_voltage_cell: "Cellule de tension max. (num\xE9ro)",
    ek_min_voltage_cell: "Cellule de tension min. (num\xE9ro)",
    ek_delta_cell_voltage: "\xC9cart de tension des cellules",
    ek_average_cell_voltage: "Tension moyenne des cellules",
    ek_balancer_bitmask: "Masque d'\xE9quilibrage",
    ek_power_tube_temperature: "Temp\xE9rature MOS",
    ek_charging: "Charge",
    ek_discharging: "D\xE9charge",
    ek_balancer: "\xC9quilibrage",
    ek_heating: "Chauffage",
    ek_balance_starting_voltage: "Tension de d\xE9but d'\xE9quilibrage",
    ek_balance_trigger_voltage: "Tension de d\xE9clenchement d'\xE9quilibrage",
    ek_online_status: "\xC9tat en ligne",
    ek_errors: "Erreurs",
    ek_hardware_version: "Version mat\xE9rielle",
    ek_software_version: "Version logicielle",
    ek_total_runtime_formatted: "Dur\xE9e de fonctionnement totale",
    ek_charge_status: "\xC9tat de charge (statut)",
    ek_operation_status: "\xC9tat de fonctionnement",
    lbl_cellres: "Afficher les r\xE9sistances des cellules",
    lbl_glare: "Reflet de lumi\xE8re sur l'\xE9cran BMS",
    lbl_btnall: "Afficher le bouton rond de l'\xE9cran sur toutes les pages (sinon seulement sur la page principale)",
    ed_advanced: "R\xE9glages avanc\xE9s",
    lbl_language: "Langue",
    lang_auto: "Automatique (Home Assistant)",
    preview_off: "L'aper\xE7u en direct est d\xE9sactiv\xE9 pendant l'\xE9dition (\xE9conomise des ressources).",
    scr_vtg: "Tens.",
    scr_cur: "Cour.",
    scr_batcap: "Capacit\xE9 bat.(Ah)",
    scr_remcap: "Capacit\xE9 rest.(Ah)",
    scr_maxcell: "Cell.Max",
    scr_mincell: "Cell.Min",
    scr_temp: "Temp",
    scr_pwr: "Puiss.(kW)",
    scr_alarm: "Alarme",
    scr_balcur: "Cour.\xE9quil.",
    scr_packs: "Packs",
    scr_chg: "CHG",
    scr_dch: "DCH",
    scr_tab_group: "GROUPE",
    scr_tab_packs: "PACKS",
    scr_tab_setting: "R\xC9GLAGES",
    scr_st_view: "Mode d'affichage",
    scr_st_name: "Nom de la batterie",
    scr_st_cells: "Cellules",
    scr_st_rows: "Disposition des cellules",
    scr_st_ver: "Version de l\u2019\xE9cran",
    sver_1: "v1 (cadre large)",
    sver_2: "v2 (cadre fin)",
    lbl_zoompos: "Position de la loupe",
    pos_right: "Droite",
    pos_left: "Gauche",
    scr_st_btn: "Bouton sur toutes les pages",
    scr_st_cells2: "\xC9cran des cellules dessous",
    scr_st_save: "Enregistrer dans le tableau de bord",
    scr_st_confirm: "Confirmer l'enregistrement",
    scr_st_saving: "Enregistrement\u2026",
    scr_st_ok: "Enregistr\xE9",
    scr_st_nochg: "Rien \xE0 enregistrer",
    scr_st_err_ws: "L'enregistrement ne marche que dans Home Assistant",
    scr_st_err_yaml: "Ce tableau de bord n'est pas modifiable (mode YAML ou droits): utilisez l'\xE9diteur de la carte",
    scr_st_err_nf: "Cette carte est introuvable dans le tableau de bord",
    scr_st_err_many: "Plusieurs cartes identiques: modifiez celle-ci dans l'\xE9diteur",
    scr_st_err_save: "\xC9chec de l'enregistrement: {e}",
    scr_st_err_auto: "Le nom et les cellules demandent une batterie list\xE9e dans la carte (non d\xE9tect\xE9e automatiquement)",
    scr_note_narrow: "La carte n'utilise qu'une partie de la largeur de sa section.",
    scr_note_btn: "Utiliser toute la largeur",
    scr_batcap2: "Capacit\xE9 bat.",
    scr_remcap2: "Capacit\xE9 rest.",
    scr_voldiff: "\xC9cart V",
    scr_cellsv: "Tensions des cellules",
    scr_on: "ON",
    scr_off: "OFF",
    scr_normal: "Normal",
    scr_alarmv: "Alarme",
    scr_language: "Langue",
    bms_hw: "HW",
    bms_sw: "SW",
    bms_time: "Dur\xE9e",
    st_balancing: "\xE9quilibrage",
    lbl_perf: "Performances",
    perf_auto: "Automatique (plus l\xE9ger sur t\xE9l\xE9phone/tablette)",
    perf_full: "Effets complets",
    perf_lite: "L\xE9ger (sans bulles, vagues ni halos)",
    lbl_view: "Affichage",
    view_full: "Carte compl\xE8te",
    view_screen: "\xC9cran JK seulement",
    lbl_vpage: "Page de l'\xE9cran",
    vpage_group: "\xC9cran principal",
    vpage_cells: "\xC9cran des cellules",
    lbl_scells: "\xC9cran des cellules sous l'\xE9cran principal (la page PACKS est alors d\xE9sactiv\xE9e)"
  };

  // translations/it.json
  var it_default = {
    _name: "Italiano",
    title_default: "Banco batterie",
    voltage: "Tensione",
    current: "Corrente",
    delta: "\u0394 celle",
    zoom: "Ingrandisci",
    close: "Chiudi",
    pick_battery: "Scegli la batteria",
    screen_tip: "Schermo BMS \xB7 clic: ingrandisci",
    pwr_tip: "Schermo BMS: acceso / spento (display_always_on)",
    pwr_off: "Spegni il display",
    pwr_on: "Accendi il display",
    st_charging: "in carica",
    st_discharging: "in scarica",
    st_idle: "a riposo",
    st_offline: "offline",
    remaining: "Rimanente",
    temperature: "Temperatura",
    cycles_soh: "Cicli \xB7 SOH",
    balancing: "Bilanciamento",
    bal_off: "spento",
    bal_wait: "in attesa",
    starts_at: "Parte a",
    cells_ok: "Celle bilanciate",
    cells_small: "Piccola differenza tra le celle",
    cells_bad: "Celle sbilanciate",
    a_offline: "{name}: nessuna connessione",
    a_imb: "{name}: squilibrio di {mv} mV tra le celle",
    a_temp: "{name}: temperatura {t}\xB0",
    lowbat_warn: "avviso batteria scarica",
    group_name: "Gruppo \xB7 {n} batterie",
    sw_charge: "Carica",
    sw_discharge: "Scarica",
    sw_balance: "Bilanciamento",
    sw_heat: "Riscaldamento",
    sw_charge_n: "la carica",
    sw_discharge_n: "la scarica",
    sw_balance_n: "il bilanciamento",
    sw_heat_n: "il riscaldamento",
    confirm_off: "Spegnere {what} su {name}?",
    confirm_on: "Accendere {what} su {name}?",
    yes_off: "S\xEC, spegni",
    yes_on: "S\xEC, accendi",
    cancel: "Annulla",
    g_bat: "Batteria \xB7 SmartShunt",
    g_inv: "MultiPlus-II",
    g_hist: "Storico",
    vt_soc: "SoC SmartShunt",
    vt_voltage: "Tensione SmartShunt",
    vt_current: "Corrente",
    vt_power: "Potenza",
    vt_consumed_amphours: "Consumato da pieno",
    vt_time_to_go: "Tempo rimasto",
    vt_battery_state: "Stato batteria",
    vt_multiplus_voltage: "Tensione Multiplus II",
    vt_inverter_state: "Stato inverter",
    vt_system_state: "Stato del sistema",
    vt_dc_temp: "Temp. DC",
    vt_consumed_ah: "Consumo totale",
    vt_cycles: "Cicli di carica",
    vt_last_full_charge: "Ultima carica completa",
    vt_alarm_low_battery: "Allarme batteria scarica",
    ed_batteries: "Batterie",
    ed_detect: "Rileva batterie da HA",
    ed_add: "+ Aggiungi manualmente",
    ed_found: "{n} JK-BMS trovati in Home Assistant.",
    ed_victron: "Victron SmartShunt / MultiPlus (opzionale \xB7 testato solo con Venus OS)",
    ed_vdetect: "Rileva Victron",
    ed_vsummary: "Entit\xE0 Victron (caricate all'apertura)",
    ed_independent: "Indipendente",
    ed_delete: "Elimina batteria",
    ed_battery_n: "Batteria {n}",
    ed_name: "Nome visualizzato",
    ed_name_ph: "es. Batteria vecchia",
    ed_entity: "Entit\xE0 JK-BMS",
    ed_integration: "Integrazione",
    ed_choose: "\u2013 scegli la batteria \u2013",
    ed_cell1: "Posizione della cella 1",
    pos_tl: "in alto a sinistra",
    pos_tr: "in alto a destra",
    pos_bl: "in basso a sinistra",
    pos_br: "in basso a destra",
    ed_role: "Ruolo nel gruppo",
    ed_display: "Interruttore dello schermo BMS (display always on, opzionale)",
    ed_display_hint: "Interruttore ESPHome che mantiene acceso lo schermo BMS; il pulsante sullo schermo nella scheda lo accende o lo spegne. Di solito si compila da solo.",
    lbl_title: "Titolo",
    lbl_cells: "Celle / batteria",
    lbl_temps: "Sensori di temperatura",
    ed_heating: "Mostra il pulsante Riscaldamento (nascondilo se questo BMS non ha piastre riscaldanti)",
    ed_rows: "Disposizione delle celle",
    ed_rows_2: "2 file da 4",
    ed_rows_1: "1 fila da 8",
    ed_sensors: "Sensori (manuale, per nomi personalizzati)",
    ed_sensors_hint: "Ogni campo mostra gi\xE0 l'entit\xE0 trovata con il nome standard. Cambiala solo se i tuoi sensori hanno nomi personalizzati.",
    ed_loading: "Caricamento dei selettori di entit\xE0\u2026",
    eg_main: "Valori principali",
    eg_cellsum: "Statistiche celle",
    eg_temps: "Temperature",
    eg_cellv: "Tensioni delle celle",
    eg_cellr: "Resistenze delle celle",
    eg_switches: "Interruttori",
    eg_other: "Altro",
    ek_cell_voltage: "Tensione cella {n}",
    ek_cell_resistance: "Resistenza cella {n}",
    ek_temperature_sensor: "Sensore di temperatura {n}",
    ek_total_voltage: "Tensione totale",
    ek_current: "Corrente",
    ek_power: "Potenza",
    ek_state_of_charge: "Stato di carica",
    ek_state_of_health: "Stato di salute",
    ek_capacity_remaining: "Capacit\xE0 residua",
    ek_total_battery_capacity: "Capacit\xE0 totale della batteria",
    ek_charging_cycles: "Cicli di carica",
    ek_max_cell_voltage: "Tensione max cella",
    ek_min_cell_voltage: "Tensione min cella",
    ek_max_voltage_cell: "Cella con tensione max (numero)",
    ek_min_voltage_cell: "Cella con tensione min (numero)",
    ek_delta_cell_voltage: "Differenza di tensione delle celle",
    ek_average_cell_voltage: "Tensione media delle celle",
    ek_balancer_bitmask: "Maschera bilanciamento",
    ek_power_tube_temperature: "Temperatura MOS",
    ek_charging: "Carica",
    ek_discharging: "Scarica",
    ek_balancer: "Bilanciamento",
    ek_heating: "Riscaldamento",
    ek_balance_starting_voltage: "Tensione di avvio bilanciamento",
    ek_balance_trigger_voltage: "Tensione di attivazione bilanciamento",
    ek_online_status: "Stato online",
    ek_errors: "Errori",
    ek_hardware_version: "Versione hardware",
    ek_software_version: "Versione software",
    ek_total_runtime_formatted: "Tempo di funzionamento totale",
    ek_charge_status: "Stato di carica (stato)",
    ek_operation_status: "Stato di funzionamento",
    lbl_cellres: "Mostra le resistenze delle celle",
    lbl_glare: "Riflesso di luce sullo schermo BMS",
    lbl_btnall: "Mostra il pulsante rotondo dello schermo in tutte le pagine (altrimenti solo nella principale)",
    ed_advanced: "Impostazioni avanzate",
    lbl_language: "Lingua",
    lang_auto: "Automatica (Home Assistant)",
    preview_off: "L'anteprima dal vivo \xE8 disattivata durante la modifica (risparmia risorse).",
    scr_vtg: "Tens.",
    scr_cur: "Corr.",
    scr_batcap: "Cap. batt.(Ah)",
    scr_remcap: "Cap. resid.(Ah)",
    scr_maxcell: "Cella Max",
    scr_mincell: "Cella Min",
    scr_temp: "Temp",
    scr_pwr: "Pot.(kW)",
    scr_alarm: "Allarme",
    scr_balcur: "Corr.bil.",
    scr_packs: "Pack",
    scr_chg: "CAR",
    scr_dch: "SCA",
    scr_tab_group: "GRUPPO",
    scr_tab_packs: "PACK",
    scr_tab_setting: "IMPOST.",
    scr_st_view: "Modalit\xE0 di visualizzazione",
    scr_st_name: "Nome della batteria",
    scr_st_cells: "Celle",
    scr_st_rows: "Disposizione delle celle",
    scr_st_ver: "Versione dello schermo",
    sver_1: "v1 (cornice larga)",
    sver_2: "v2 (cornice sottile)",
    lbl_zoompos: "Posizione della lente",
    pos_right: "Destra",
    pos_left: "Sinistra",
    scr_st_btn: "Pulsante su tutte le pagine",
    scr_st_cells2: "Schermata celle sotto",
    scr_st_save: "Salva nella dashboard",
    scr_st_confirm: "Conferma il salvataggio",
    scr_st_saving: "Salvataggio\u2026",
    scr_st_ok: "Salvato",
    scr_st_nochg: "Nessuna modifica",
    scr_st_err_ws: "Il salvataggio funziona solo in Home Assistant",
    scr_st_err_yaml: "Dashboard non modificabile (modalit\xE0 YAML o permessi): usa l'editor della scheda",
    scr_st_err_nf: "Scheda non trovata nella dashboard",
    scr_st_err_many: "Pi\xF9 schede identiche: modifica questa nell'editor",
    scr_st_err_save: "Salvataggio non riuscito: {e}",
    scr_st_err_auto: "Nome e celle richiedono una batteria elencata nella scheda (non rilevata automaticamente)",
    scr_note_narrow: "La scheda usa solo una parte della larghezza della sezione.",
    scr_note_btn: "Usa tutta la larghezza",
    scr_batcap2: "Cap. batteria",
    scr_remcap2: "Cap. residua",
    scr_voldiff: "Diff. tens.",
    scr_cellsv: "Tensioni celle",
    scr_on: "ON",
    scr_off: "OFF",
    scr_normal: "Normale",
    scr_alarmv: "Allarme",
    scr_language: "Lingua",
    bms_hw: "HW",
    bms_sw: "SW",
    bms_time: "Tempo",
    st_balancing: "bilanciamento",
    lbl_perf: "Prestazioni",
    perf_auto: "Automatico (pi\xF9 leggero su telefono/tablet)",
    perf_full: "Effetti completi",
    perf_lite: "Leggero (senza bolle, onde e aloni)",
    lbl_view: "Visualizzazione",
    view_full: "Scheda completa",
    view_screen: "Solo schermo JK",
    lbl_vpage: "Pagina dello schermo",
    vpage_group: "Schermata principale",
    vpage_cells: "Schermata celle",
    lbl_scells: "Schermata celle sotto la principale (la pagina PACKS viene disattivata)"
  };

  // translations/ro.json
  var ro_default = {
    _name: "Rom\xE2n\u0103",
    title_default: "Banc de baterii",
    voltage: "Tensiune",
    current: "Curent",
    delta: "\u0394 celule",
    zoom: "M\u0103re\u0219te",
    close: "\xCEnchide",
    pick_battery: "Alege bateria",
    screen_tip: "Ecranul BMS \xB7 click: m\u0103re\u0219te",
    pwr_tip: "Ecran BMS: aprins / stins (display_always_on)",
    pwr_off: "Stinge display-ul",
    pwr_on: "Aprinde display-ul",
    st_charging: "\xEEncarc\u0103",
    st_discharging: "descarc\u0103",
    st_idle: "repaus",
    st_offline: "offline",
    remaining: "R\u0103mas",
    temperature: "Temperatur\u0103",
    cycles_soh: "Cicluri \xB7 SOH",
    balancing: "Balansare",
    bal_off: "oprit\u0103",
    bal_wait: "\xEEn a\u0219teptare",
    starts_at: "Porne\u0219te la",
    cells_ok: "Celule echilibrate",
    cells_small: "Mic\u0103 diferen\u021B\u0103 \xEEntre celule",
    cells_bad: "Celule dezechilibrate",
    a_offline: "{name}: f\u0103r\u0103 conexiune",
    a_imb: "{name}: dezechilibru {mv} mV \xEEntre celule",
    a_temp: "{name}: temperatur\u0103 {t}\xB0",
    lowbat_warn: "aten\u021Bionare baterie desc\u0103rcat\u0103",
    group_name: "Grup \xB7 {n} baterii",
    sw_charge: "\xCEnc\u0103rcare",
    sw_discharge: "Desc\u0103rcare",
    sw_balance: "Balansare",
    sw_heat: "\xCEnc\u0103lzire",
    sw_charge_n: "\xEEnc\u0103rcarea",
    sw_discharge_n: "desc\u0103rcarea",
    sw_balance_n: "balansarea",
    sw_heat_n: "\xEEnc\u0103lzirea",
    confirm_off: "Opre\u0219ti {what} la {name}?",
    confirm_on: "Porne\u0219ti {what} la {name}?",
    yes_off: "Da, opre\u0219te",
    yes_on: "Da, porne\u0219te",
    cancel: "Anuleaz\u0103",
    g_bat: "Baterie \xB7 SmartShunt",
    g_inv: "MultiPlus-II",
    g_hist: "Istoric",
    vt_soc: "SoC SmartShunt",
    vt_voltage: "Tens. SmartShunt",
    vt_current: "Curent",
    vt_power: "Putere",
    vt_consumed_amphours: "Consumat de la plin",
    vt_time_to_go: "Timp r\u0103mas",
    vt_battery_state: "Stare baterie",
    vt_multiplus_voltage: "Tens. Multiplus II",
    vt_inverter_state: "Stare invertor",
    vt_system_state: "Status sistem",
    vt_dc_temp: "Temp. DC",
    vt_consumed_ah: "Consum total",
    vt_cycles: "Cicluri \xEEnc\u0103rcare",
    vt_last_full_charge: "Ultima \xEEnc\u0103rcare",
    vt_alarm_low_battery: "Alarm\u0103 baterie desc\u0103rcat\u0103",
    ed_batteries: "Baterii",
    ed_detect: "Detecteaz\u0103 baterii din HA",
    ed_add: "+ Adaug\u0103 manual",
    ed_found: "{n} JK-BMS g\u0103site \xEEn Home Assistant.",
    ed_victron: "Victron SmartShunt / MultiPlus (op\u021Bional \xB7 testat doar cu Venus OS)",
    ed_vdetect: "Detecteaz\u0103 Victron",
    ed_vsummary: "Entit\u0103\u021Bi Victron (se \xEEncarc\u0103 la deschidere)",
    ed_independent: "Independent\u0103",
    ed_delete: "\u0218terge bateria",
    ed_battery_n: "Bateria {n}",
    ed_name: "Nume afi\u0219at",
    ed_name_ph: "ex. Baterie 1",
    ed_entity: "Entitate JK-BMS",
    ed_integration: "Integrare",
    ed_choose: "\u2013 alege bateria \u2013",
    ed_cell1: "Pozi\u021Bia celulei 1",
    pos_tl: "sus-st\xE2nga",
    pos_tr: "sus-dreapta",
    pos_bl: "jos-st\xE2nga",
    pos_br: "jos-dreapta",
    ed_role: "Rol \xEEn grup",
    ed_display: "Switch ecran BMS (display always on, op\u021Bional)",
    ed_display_hint: "Switch-ul ESPHome care \u021Bine ecranul BMS aprins; butonul de pe ecranul din card \xEEl porne\u0219te/opre\u0219te. De obicei se completeaz\u0103 singur.",
    lbl_title: "Titlu",
    lbl_cells: "Celule / baterie",
    lbl_temps: "Senzori temperatur\u0103",
    ed_heating: "Afi\u0219eaz\u0103 butonul \xCEnc\u0103lzire (ascunde-l dac\u0103 acest BMS nu are pl\u0103ci de \xEEnc\u0103lzire)",
    ed_rows: "Aranjarea celulelor",
    ed_rows_2: "2 r\xE2nduri de 4",
    ed_rows_1: "1 r\xE2nd de 8",
    ed_sensors: "Senzori (manual, pentru denumiri personalizate)",
    ed_sensors_hint: "Fiecare c\xE2mp arat\u0103 deja entitatea g\u0103sit\u0103 cu denumirea standard. Schimb-o doar dac\u0103 senzorii t\u0103i au denumiri personalizate.",
    ed_loading: "Se \xEEncarc\u0103 selectoarele de entit\u0103\u021Bi\u2026",
    eg_main: "Valori principale",
    eg_cellsum: "Statistici celule",
    eg_temps: "Temperaturi",
    eg_cellv: "Tensiunile celulelor",
    eg_cellr: "Rezisten\u021Bele celulelor",
    eg_switches: "Switch-uri",
    eg_other: "Altele",
    ek_cell_voltage: "Tensiune celula {n}",
    ek_cell_resistance: "Rezisten\u021B\u0103 celula {n}",
    ek_temperature_sensor: "Senzor temperatur\u0103 {n}",
    ek_total_voltage: "Tensiune total\u0103",
    ek_current: "Curent",
    ek_power: "Putere",
    ek_state_of_charge: "Stare de \xEEnc\u0103rcare (SoC)",
    ek_state_of_health: "Stare de s\u0103n\u0103tate (SoH)",
    ek_capacity_remaining: "Capacitate r\u0103mas\u0103",
    ek_total_battery_capacity: "Capacitate total\u0103 baterie",
    ek_charging_cycles: "Cicluri de \xEEnc\u0103rcare",
    ek_max_cell_voltage: "Tensiune maxim\u0103 celul\u0103",
    ek_min_cell_voltage: "Tensiune minim\u0103 celul\u0103",
    ek_max_voltage_cell: "Celula cu tensiune maxim\u0103 (num\u0103r)",
    ek_min_voltage_cell: "Celula cu tensiune minim\u0103 (num\u0103r)",
    ek_delta_cell_voltage: "Diferen\u021B\u0103 tensiune celule",
    ek_average_cell_voltage: "Tensiune medie celul\u0103",
    ek_balancer_bitmask: "Masc\u0103 balansare",
    ek_power_tube_temperature: "Temperatur\u0103 MOS",
    ek_charging: "\xCEnc\u0103rcare",
    ek_discharging: "Desc\u0103rcare",
    ek_balancer: "Balansare",
    ek_heating: "\xCEnc\u0103lzire",
    ek_balance_starting_voltage: "Tensiune de pornire balansare",
    ek_balance_trigger_voltage: "Tensiune de declan\u0219are balansare",
    ek_online_status: "Stare online",
    ek_errors: "Erori",
    ek_hardware_version: "Versiune hardware",
    ek_software_version: "Versiune software",
    ek_total_runtime_formatted: "Timp total de func\u021Bionare",
    ek_charge_status: "Stare \xEEnc\u0103rcare",
    ek_operation_status: "Stare func\u021Bionare",
    lbl_cellres: "Afi\u0219eaz\u0103 rezisten\u021Bele celulelor",
    lbl_glare: "Reflexia de lumin\u0103 pe ecranul BMS",
    lbl_btnall: "Arat\u0103 butonul rotund al display-ului pe toate paginile ecranului (altfel doar pe pagina principal\u0103)",
    ed_advanced: "Set\u0103ri avansate",
    lbl_language: "Limb\u0103",
    lang_auto: "Automat (Home Assistant)",
    preview_off: "Previzualizarea live este oprit\u0103 c\xE2t editezi (economise\u0219te resurse).",
    scr_vtg: "Tens.",
    scr_cur: "Cur.",
    scr_batcap: "Cap. baterie(Ah)",
    scr_remcap: "Cap. r\u0103mas\u0103(Ah)",
    scr_maxcell: "Cel.Max",
    scr_mincell: "Cel.Min",
    scr_temp: "Temp",
    scr_pwr: "Put.(kW)",
    scr_alarm: "Alarm\u0103",
    scr_balcur: "Cur.echil.",
    scr_packs: "Pachete",
    scr_chg: "\xCENC",
    scr_dch: "DES",
    scr_tab_group: "GRUP",
    scr_tab_packs: "PACHETE",
    scr_tab_setting: "SET\u0102RI",
    scr_st_view: "Mod de afi\u0219are",
    scr_st_name: "Numele bateriei",
    scr_st_cells: "Celule",
    scr_st_rows: "Aranjarea celulelor",
    scr_st_ver: "Versiunea ecranului",
    sver_1: "v1 (ram\u0103 lat\u0103)",
    sver_2: "v2 (ram\u0103 \xEEngust\u0103)",
    lbl_zoompos: "Pozi\u021Bia butonului de m\u0103rire",
    pos_right: "Dreapta",
    pos_left: "St\xE2nga",
    scr_st_btn: "Buton pe toate paginile",
    scr_st_cells2: "Ecran cu celule dedesubt",
    scr_st_save: "Salveaz\u0103 \xEEn dashboard",
    scr_st_confirm: "Confirm\u0103 salvarea",
    scr_st_saving: "Se salveaz\u0103\u2026",
    scr_st_ok: "Salvat",
    scr_st_nochg: "Nimic de salvat",
    scr_st_err_ws: "Salvarea merge doar \xEEn Home Assistant",
    scr_st_err_yaml: "Dashboardul nu poate fi modificat (mod YAML sau f\u0103r\u0103 drepturi): folose\u0219te editorul cardului",
    scr_st_err_nf: "Cardul nu a fost g\u0103sit \xEEn dashboard",
    scr_st_err_many: "Mai multe carduri identice: schimb\u0103 acest card din editor",
    scr_st_err_save: "Nu s-a putut salva: {e}",
    scr_st_err_auto: "Numele \u0219i celulele cer o baterie scris\u0103 \xEEn card (nu detectat\u0103 automat)",
    scr_note_narrow: "Cardul folose\u0219te doar o parte din l\u0103\u021Bimea sec\u021Biunii.",
    scr_note_btn: "Folose\u0219te toat\u0103 l\u0103\u021Bimea",
    scr_batcap2: "Cap. baterie",
    scr_remcap2: "Cap. r\u0103mas\u0103",
    scr_voldiff: "Dif. tens.",
    scr_cellsv: "Tensiuni celule",
    scr_on: "ON",
    scr_off: "OFF",
    scr_normal: "Normal",
    scr_alarmv: "Alarm\u0103",
    scr_language: "Limb\u0103",
    bms_hw: "HW",
    bms_sw: "SW",
    bms_time: "Timp",
    st_balancing: "balansare",
    lbl_perf: "Performan\u021B\u0103",
    perf_auto: "Automat (mai u\u0219or pe telefon/tablet\u0103)",
    perf_full: "Efecte complete",
    perf_lite: "U\u0219or (f\u0103r\u0103 bule, valuri \u0219i str\u0103luciri)",
    lbl_view: "Afi\u0219are",
    view_full: "Card complet",
    view_screen: "Doar ecranul JK",
    lbl_vpage: "Pagina ecranului",
    vpage_group: "Ecranul principal",
    vpage_cells: "Ecranul cu celule",
    lbl_scells: "Ecranul cu celule sub ecranul principal (pagina PACHETE se dezactiveaz\u0103)"
  };

  // src/i18n.js
  var I18N = { en: en_default, ro: ro_default, fr: fr_default, de: de_default, it: it_default, es: es_default };
  var CARDS = /* @__PURE__ */ new Set();
  var inPreview = (el) => {
    for (let n = el; n; n = n.parentNode || n.host) if (n.localName === "hui-card-preview") return true;
    return false;
  };
  var tt = (k, p) => {
    let s = (I18N[ST.lang] && I18N[ST.lang][k]) ?? I18N.en[k] ?? k;
    if (p) s = s.replace(/\{(\w+)\}/g, (_, n) => p[n] ?? "");
    return s;
  };
  var pickLang = (cfgLang, hassLang) => {
    const l = String(
      cfgLang && cfgLang !== "auto" ? cfgLang : hassLang || typeof navigator !== "undefined" && navigator.language || "en"
    ).toLowerCase().split(/[-_]/)[0];
    return /^[a-z]{2,3}$/.test(l) ? l : "en";
  };
  var TR_BASE = (() => {
    let src = document.currentScript && document.currentScript.src;
    if (!src) {
      const el = [...document.querySelectorAll("script[src]")].find((x) => /jk-bms-battery-card[^/]*\.js/.test(x.src));
      src = el && el.src;
    }
    return src ? { dir: src.split("?")[0].replace(/[^/]*$/, ""), qs: src.includes("?") ? "?" + src.split("?")[1] : "" } : { dir: "", qs: "" };
  })();
  var TR_LOADS = {};
  var loadLang = (l, dir) => {
    if (I18N[l]) return Promise.resolve(true);
    const base = dir || TR_BASE.dir;
    return TR_LOADS[base + l] = TR_LOADS[base + l] || fetch(`${base}translations/${l}.json${TR_BASE.qs}`, { cache: "no-cache" }).then((r) => r.ok ? r.json() : Promise.reject()).then((j) => {
      I18N[l] = j;
      const miss = Object.keys(I18N.en).filter((k) => !(k in j));
      if (miss.length)
        console.warn(
          `[jk-bms-battery-card] translations/${l}.json lacks ${miss.length} keys (e.g. ${miss.slice(0, 3).join(", ")}): check the file`
        );
      return true;
    }).catch(() => false);
  };
  var LANGS = Object.fromEntries(Object.entries(I18N).map(([code, t]) => [code, t._name || code]));
  var loadLangList = () => Promise.resolve(LANGS);
  ST.langList = LANGS;

  // src/images.js
  var IMG = {
    jkbms: "data:image/webp;base64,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"
  };

  // src/pack.js
  var GRN = "#5cf08a";
  var LOGO = "data:image/png;base64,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";
  var PK = { W: 860, H: 520, wh: 135 };
  function packOverlay(grouped, name) {
    return `<div class="ov">
    <div class="hd2">${grouped ? `<select class="pksel" data-k="pksel" title="${tt("pick_battery")}">
      </select>` : `<span class="pkname" data-k="bcname">${name}</span>`}<span class="chip idle" data-k="bcchip">\u2013</span>
    </div>
  <div class="bgs">
    <div class="bg"><span class="l">SoC</span><b data-k="bcsoc">\u2013</b>
    </div>
    <div class="bg"><span class="l">${tt("voltage")}</span><b data-k="bcv">\u2013</b>
    </div>
    <div class="bg"><span class="l">${tt("current")}</span><b data-k="bca">\u2013</b><i data-k="bcw">\u2013</i>
    </div>
    <div class="bg"><span class="l">${tt("delta")}</span><b data-k="bcd">\u2013</b>
    </div>
  </div>
  </div>`;
  }
  function packSvg(n, id, np = 1, layout = "top-left", rows = 2, nt = 0, screenOnly = false, slim = false) {
    const { W, H, wh } = PK, per = rows === 1 ? n : Math.ceil(n / 2), xl = 236, xr = 834, slot = (xr - xl) / Math.max(8, per), xe = xl + per * slot, cw = slot * 0.9, ch = 165, dep = 40, f = 0.94, vx = (xl + xe) / 2, rowY = rows === 1 ? [H / 2 - (ch + 33 - dep) / 2] : [58, 314];
    const startRow = rows === 1 ? 0 : /^bottom/.test(layout) ? 1 : 0, fromLeft = rows === 1 || !/right$/.test(layout);
    const kOf = (row, j) => row === startRow ? fromLeft ? j : per - 1 - j : per + (fromLeft ? per - 1 - j : j);
    const cxOf = (j) => xl + (j + 0.5) * slot, x0Of = (j) => cxOf(j) - cw / 2, bk = (x) => vx + (x - vx) * f, mirrored = (j) => j % 2 === 1;
    const lid = (row, j, u, v) => {
      const x0 = x0Of(j), fx = x0 + u * cw, bx = bk(x0) + u * (bk(x0 + cw) - bk(x0));
      return [fx + (bx - fx) * v, rowY[row] - v * dep];
    };
    const FRONT = 0.2, BACK = 0.82;
    const stud = (row, j, side) => lid(row, j, 0.5, side === "L" !== mirrored(j) ? FRONT : BACK);
    const ww = cw - 4, wave = `M0 3 Q${ww / 4} -1 ${ww / 2} 3 T${ww} 3 T${ww * 1.5} 3 T${ww * 2} 3 V${wh + 10} H0Z`;
    const nut = (pt, plus) => {
      const [px, py] = pt;
      return `<ellipse cx="${px}" cy="${py + 5}" rx="7" ry="3.1" fill="#6f747c"/>
    <rect x="${px - 7}" y="${py}" width="14" height="5" fill="#aeb4bc"/>
    <ellipse cx="${px}" cy="${py}" rx="7" ry="3.1" fill="#d6dae0"/>
    <rect x="${px - 1.7}" y="${py - 6}" width="3.4" height="6" fill="#9aa0a8"/>
    <circle cx="${px}" cy="${py - 8.5}" r="2.2" fill="${plus ? "#b5594f" : "#6b727c"}"/>`;
    };
    let cells = "", shd = "", cables = "", under = "", marks = "";
    for (let row = 0; row < rows; row++) {
      const order = Array.from({ length: per }, (_, j) => j).sort(
        (a, b) => Math.abs(b + 0.5 - per / 2) - Math.abs(a + 0.5 - per / 2)
      );
      order.forEach((j) => {
        const k = kOf(row, j), x0 = x0Of(j), x1 = x0 + cw, y0 = rowY[row], ty = y0 - dep, bx0 = bk(x0), bx1 = bk(x1), left = cxOf(j) < vx, mid = lid(row, j, 0.5, 0.5);
        const plusSide = row === 0 ? "R" : "L";
        shd += `<polygon points="${x0 - 2},${y0 + ch + 2} ${x0 - 2},${y0} ${bx0 - 2},${ty - 2} ${bx1 + 2},${ty - 2} ${x1 + 2},${y0} ${x1 + 2},${y0 + ch + 2}"/>`;
        cells += `<g class="cell" data-k="${k}" data-lx="${mid[0].toFixed(1)}" data-ly="${mid[1].toFixed(1)}"><title></title>
      <polygon points="${left ? `${x1},${y0} ${bx1},${ty} ${bx1},${ty + ch} ${x1},${y0 + ch}` : `${x0},${y0} ${bx0},${ty} ${bx0},${ty + ch} ${x0},${y0 + ch}`}" fill="#34527a"/>
      <polygon points="${x0},${y0} ${x1},${y0} ${bx1},${ty} ${bx0},${ty}" fill="#2a2d33" stroke="#3a3e45" stroke-width=".6"/>
      <rect x="${mid[0] - 8}" y="${mid[1] - 4}" width="22" height="8" rx="4" fill="#3f86b4"/>
      <rect x="${mid[0] - 28}" y="${mid[1] - 2.5}" width="14" height="5" fill="#b9bec5"/>
      <rect x="${x0}" y="${y0}" width="${cw}" height="${ch}" rx="2.5" fill="url(#bl${id})"/>
      <rect x="${x0 + 1.2}" y="${y0 + 2}" width="3" height="${ch - 4}" rx="1.5" fill="#fff" fill-opacity=".14"/>
      <text x="${x0 + 7}" y="${y0 + 16}" font-size="11" font-weight="700" fill="#fff" fill-opacity=".8">${k + 1}</text>
      <clipPath id="cp${id}_${k}"><rect x="${x0 + 2}" y="${y0 + 24}" width="${ww}" height="${wh}" rx="3"/></clipPath>
      <g clip-path="url(#cp${id}_${k})">
        <g transform="translate(${x0 + 2} ${y0 + 24})">
          <g class="liq" data-k="${k}">
            <rect y="3" width="${ww}" height="${wh + 10}"/>
            <path class="wave" d="${wave}" style="animation-delay:-${(k * 0.43 % 3.6).toFixed(2)}s"/>
        <circle class="bub" cx="${ww * 0.3}" cy="${wh - 3}" r="1.3" style="animation-delay:-${(k * 0.31 % 2.4).toFixed(2)}s"/>
        <circle class="bub" cx="${ww * 0.7}" cy="${wh - 3}" r="1" style="animation-delay:-${(k * 0.53 % 2.9).toFixed(2)}s"/>
        </g>
        </g>
        </g>${[0.25, 0.5, 0.75].map((t) => `<path d="M${x1 - 10} ${(y0 + 24 + wh * (1 - t)).toFixed(1)} h7" stroke="#fff" stroke-opacity=".3" stroke-width="1"/>`).join("")}
      ${nut(stud(row, j, "L"), plusSide === "L")}${nut(stud(row, j, "R"), plusSide === "R")}<path class="bz" transform="translate(${mid[0].toFixed(1)} ${mid[1].toFixed(1)})" d="M2.5 -11 L-5.5 1 L-0.5 1 L-3.5 11 L6 -2.5 L1 -2.5 Z"/>
      </g>
      <text class="tv" data-k="${k}" x="${cxOf(j).toFixed(1)}" y="${(y0 + ch + 18).toFixed(1)}">\u2013</text>
      <text class="tr" data-k="${k}" x="${cxOf(j).toFixed(1)}" y="${(y0 + ch + 33).toFixed(1)}">
      </text>`;
        marks += `<g class="mkw" data-k="${k}" data-cx="${cxOf(j).toFixed(1)}" data-y0="${y0}" transform="translate(${lid(row, j, 0.5, 1)[0].toFixed(1)} ${(ty - 2).toFixed(1)})">
        <g class="mk max">
          <rect x="-12" y="-10" width="24" height="9" rx="2.2"/>
          <path d="M-3.5 -1 L0 3.5 L3.5 -1z"/>
          <text y="-3.2" text-anchor="middle">MAX</text>
        </g>
        <g class="mk min">
          <rect x="-12" y="-10" width="24" height="9" rx="2.2"/>
          <path d="M-3.5 -1 L0 3.5 L3.5 -1z"/>
          <text y="-3.2" text-anchor="middle">MIN</text>
        </g>
      </g>`;
      });
    }
    const hexAt = (x, y) => {
      const hp = (yy) => [0, 1, 2, 3, 4, 5].map((i) => [x + 5.4 * Math.cos(i * Math.PI / 3), yy + 2.5 * Math.sin(i * Math.PI / 3)]), yb = y - 2, yt = y - 5.6, B = hp(yb), T = hp(yt), shade = ["#aab0b8", "#8d949d", "#bcc2c9"];
      return `<ellipse cx="${x.toFixed(1)}" cy="${(y + 0.4).toFixed(1)}" rx="8" ry="3.6" fill="#8b929b"/>
      <ellipse cx="${x.toFixed(1)}" cy="${(y - 0.9).toFixed(1)}" rx="8" ry="3.6" fill="#d5d9de" stroke="#7b828a" stroke-width=".5"/>` + [0, 1, 2].map(
        (i) => `<polygon points="${[B[i], B[i + 1], T[i + 1], T[i]].map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ")}" fill="${shade[i]}" stroke="#6f767f" stroke-width=".3"/>`
      ).join("") + `<polygon points="${T.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ")}" fill="#e6e9ed" stroke="#7b828a" stroke-width=".4"/><rect x="${(x - 2.6).toFixed(1)}" y="${(yt - 4).toFixed(1)}" width="5.2" height="4.2" fill="#b3b9c1"/>
      <ellipse cx="${x.toFixed(1)}" cy="${(yt - 4).toFixed(1)}" rx="2.6" ry="1.2" fill="#e9ecef" stroke="#8a9199" stroke-width=".3"/>`;
    };
    const bar = (row, j, v) => {
      const Z = -2, e = 0.11, P = (jj, u, vv) => {
        const q = lid(row, jj, u, vv);
        return [q[0], q[1] + Z];
      }, f2 = (p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`, poly = (a2, dy = 0) => a2.map((p) => `${p[0].toFixed(1)},${(p[1] + dy).toFixed(1)}`).join(" ");
      const j2 = j + 1, plate = (jj, u0, u1) => [P(jj, u0, v - e), P(jj, u1, v - e), P(jj, u1, v + e), P(jj, u0, v + e)];
      const pa = plate(j, 0.34, 0.84), pb = plate(j2, 0.16, 0.66);
      const t1 = P(j, 0.84, v - e), t2 = P(j2, 0.16, v - e), b1 = P(j, 0.84, v + e), b2 = P(j2, 0.16, v + e), lift = 3, mx = (t1[0] + t2[0]) / 2;
      const flex = `M${f2(t1)} Q${mx.toFixed(1)},${(t1[1] - lift).toFixed(1)} ${f2(t2)} L${f2(b2)} Q${mx.toFixed(1)},${(b1[1] - lift).toFixed(1)} ${f2(b1)}Z`;
      const hl = `M${f2(t1)} Q${mx.toFixed(1)},${(t1[1] - lift).toFixed(1)} ${f2(t2)}`;
      const hexN = (jj) => {
        const q = P(jj, 0.5, v);
        return hexAt(q[0], q[1]);
      };
      const a = P(j, 0.5, v), b = P(j2, 0.5, v);
      return `<path d="${flex}" transform="translate(0 2)" fill="#8d3a08"/>
      <polygon points="${poly(pa, 1.5)}" fill="#b0644a"/>
      <polygon points="${poly(pb, 1.5)}" fill="#b0644a"/><path d="${flex}" fill="#f2701d" stroke="#b84f0c" stroke-width=".5" stroke-linejoin="round"/>
      <path d="${hl}" fill="none" stroke="#ffc08a" stroke-width=".9" stroke-opacity=".75" stroke-linecap="round"/><polygon points="${poly(pa)}" fill="#cdbfae" stroke="#8a7d6c" stroke-width=".6" stroke-linejoin="round"/>
      <polygon points="${poly(pb)}" fill="#cdbfae" stroke="#8a7d6c" stroke-width=".6" stroke-linejoin="round"/><path d="M${f2(pa[0])} L${f2(pa[1])} M${f2(pb[0])} L${f2(pb[1])}" stroke="#f1e9de" stroke-width=".8" stroke-opacity=".85" fill="none"/>` + hexN(j) + hexN(j2) + `<path class="fl" d="M${f2(row === 0 ? a : b)} Q${mx.toFixed(1)},${(a[1] - lift - 1).toFixed(1)} ${f2(row === 0 ? b : a)}" fill="none" stroke="var(--txt)" stroke-width="1.3" stroke-linecap="round" stroke-dasharray="2 7"/>`;
    };
    const cable = (d, col, ends) => `<path d="${d}" fill="none" stroke="#9aa3b0" stroke-opacity=".5" stroke-width="7.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${d}" fill="none" stroke="${col}" stroke-width="6.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${d}" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="1.5" stroke-linecap="round" transform="translate(0 -1.6)"/>
    <path class="fl" d="${d}" fill="none" stroke="var(--txt)" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="2 9"/>${ends.map(
      (e) => `<circle cx="${e[0]}" cy="${e[1]}" r="4.2" fill="#c47a2c" stroke="#7a4a1c" stroke-width=".8"/>
    <circle cx="${e[0]}" cy="${e[1]}" r="1.6" fill="#2b2f36"/>`
    ).join("")}`;
    const BLK = "#1b1e23", RED = "#a8453c";
    for (let row = 0; row < rows; row++)
      for (let j = 0; j < per - 1; j++) cables += bar(row, j, mirrored(j) ? FRONT : BACK);
    const PERS = [0.93, -0.07, 0.075, 1];
    const bs = 0.75, K = bs / (270 / 490), bcx = 112, bcy = H / 2, bt = (px, py) => [bcx - (px - 80) * bs, bcy - (py - 245) * bs];
    const cellSide = [bt(17.5, 191.5), bt(17.5, 225)], outSide = [bt(123.5, 185), bt(123.5, 224)], led = [bt(35, 147.5), bt(70, 147.5), bt(105, 147.5)], hb = bt(120, 22);
    const first = stud(0, 0, "L"), s1 = stud(0, per - 1, "R"), s2 = rows === 1 ? s1 : stud(1, per - 1, "R"), last = rows === 1 ? stud(0, per - 1, "R") : stud(1, 0, "L"), mPost = [14, bcy + 40 * bs], pPost = [14, bcy + 210 * bs], xf = xe + 14;
    if (rows === 2) {
      const w = 8.8, h = w / 2, y1 = s1[1] - 2, y2 = s2[1] - 2, x1 = s1[0], x2 = s2[0], X = xf, ro = 5.5, ri = 1.3, f2 = (n2) => n2.toFixed(1), P2 = (a) => a.map((p) => f2(p[0]) + "," + f2(p[1])).join(" ");
      const sv = mirrored(per - 1) ? FRONT : BACK, ul = lid(0, per - 1, 0.16, sv + 0.11)[0], ll = lid(0, per - 1, 0.16, sv - 0.11)[0], a1 = ul, a2 = ul, body = `M${f2(ul)} ${f2(y1 - h)} H${f2(X + h - ro)} Q${f2(X + h)} ${f2(y1 - h)} ${f2(X + h)} ${f2(y1 - h + ro)} V${f2(y2 + h - ro)} Q${f2(X + h)} ${f2(y2 + h)} ${f2(X + h - ro)} ${f2(y2 + h)} H${f2(ll)} L${f2(ul)} ${f2(y2 - h)} H${f2(X - h + ri)} Q${f2(X - h)} ${f2(y2 - h)} ${f2(X - h)} ${f2(y2 - h - ri)} V${f2(y1 + h + ri)} Q${f2(X - h)} ${f2(y1 + h)} ${f2(X - h + ri)} ${f2(y1 + h)} H${f2(ll)}Z`, d = `M${f2(x1)} ${f2(y1)} H${X} V${f2(y2)} H${f2(x2)}`;
      const hs = `M${f2(x1 + 22)} ${f2(y1)} H${X} V${f2(y2)} H${f2(x2 + 22)}`;
      const ou = lid(0, per - 1, 0.66, sv + 0.11)[0], ol = lid(0, per - 1, 0.66, sv - 0.11)[0], dd = ol - ou, Y = 7 * h, cl2 = (cy) => P2([
        [ou - 3 * dd, cy - Y],
        [X + 60, cy - Y],
        [X + 60, cy + Y],
        [ol + 3 * dd, cy + Y]
      ]);
      const dark = (cy, s) => `<polygon points="${P2([
        [X - h, cy + s * h],
        [X + h - 1, cy - s * h],
        [X - h - 16, cy - s * h],
        [X - h - 16, cy + s * h]
      ])}" fill="#5a4a38" fill-opacity=".28"/>`;
      const crease = (cy, s) => `<path d="M${f2(X - h + 0.6)} ${f2(cy + s * h - s * 0.6)} Q${f2(X)} ${f2(cy + s * 0.5)} ${f2(X + h - 2)} ${f2(cy - s * h + s * 1.5)}" fill="none" stroke="#6b5e4d" stroke-width="1.1" stroke-linecap="round"/>
      <path d="M${f2(X - h + 0.6)} ${f2(cy + s * h + s * 0.9)} Q${f2(X - h + 2)} ${f2(cy + s * h + s * 2.6)} ${f2(X - h + 5)} ${f2(cy + s * h + s * 2.8)}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="1.6" stroke-linecap="round"/>`;
      cables += `<path d="${body}" fill="#b0644a" transform="translate(0 1.5)"/>
      <path d="${body}" fill="#cdbfae" stroke="#8a7d6c" stroke-width=".6" stroke-linejoin="round"/>
      <path d="M${f2(a1 + 3)} ${f2(y1 - h + 0.8)} H${f2(X + h - ro)} Q${f2(X + h - 0.8)} ${f2(y1 - h + 0.8)} ${f2(X + h - 0.8)} ${f2(y1 - h + ro)} V${f2(y2 + h - ro)} Q${f2(X + h - 0.8)} ${f2(y2 + h - 0.8)} ${f2(X + h - ro)} ${f2(y2 + h - 0.8)} H${f2(a2 + 3)}" fill="none" stroke="#f4ece1" stroke-opacity=".75" stroke-width=".8"/><clipPath id="cb${id}">
        <polygon points="${cl2(y1)}"/>
        <polygon points="${cl2(y2)}"/>
        <rect x="${f2(X - h - 2)}" y="${f2(y1 - Y)}" width="${f2(h + 62)}" height="${f2(y2 - y1 + 2 * Y)}"/>
      </clipPath>
      <g clip-path="url(#cb${id})">
        <path d="${body}" fill="#f2701d" stroke="#b84f0c" stroke-width=".9" stroke-linejoin="round"/>
        <path d="M${f2(ul + 3)} ${f2(y1 - h + 1.5)} H${f2(X + h - ro - 1)} Q${f2(X + h - 1.5)} ${f2(y1 - h + 1.5)} ${f2(X + h - 1.5)} ${f2(y1 - h + ro)} V${f2(y2 + h - ro)}" fill="none" stroke="#ffc08a" stroke-opacity=".65" stroke-width="1"/>
      </g>` + dark(y1, 1) + dark(y2, -1) + crease(y1, 1) + crease(y2, -1) + `<path class="fl" d="${d}" fill="none" stroke="var(--txt)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 9"/>` + hexAt(x1, y1) + hexAt(x2, y2);
    }
    if (rows === 1) {
      const yb = rowY[0] + ch + 52;
      const xo = xf + 2;
      under += cable(
        // a soft, slightly slack cable (not a rigid bar): it arcs out and down at the end of the row, sags a little under the cells and swings into the post
        `M${last[0]} ${last[1]} C${last[0] + 30} ${last[1] - 14} ${xo} ${last[1] - 4} ${xo} ${last[1] + 42} C${xo} ${yb - 64} ${xo - 20} ${yb + 6} ${xo - 78} ${yb + 10} C600 ${yb + 30} 390 ${yb - 16} 200 ${yb + 2} C120 ${yb + 10} 66 ${pPost[1] - 30} ${pPost[0]} ${pPost[1]}`,
        RED,
        [last]
      );
    } else
      under += cable(`M${last[0]} ${last[1]} C${last[0] - 50} ${last[1]} 70 ${pPost[1]} ${pPost[0]} ${pPost[1]}`, RED, [
        last
      ]);
    cables += cellSide.map(
      (t, i) => cable(
        `M${t[0]} ${t[1]} C${t[0] + 44} ${t[1]} ${first[0] - 56} ${first[1] + 58 * K - i * 6 * K} ${first[0] - 22} ${first[1] + 6 * K - i * 3 * K} L${first[0]} ${first[1] - i * 3 + 0}`,
        BLK,
        [t]
      )
    ).join("") + outSide.map(
      (t, i) => cable(
        `M${mPost[0]} ${mPost[1] + (i ? 6 : -6)} C${mPost[0] + 24} ${mPost[1] + (i ? 6 : -6)} ${t[0] - 24} ${t[1]} ${t[0]} ${t[1]}`,
        BLK,
        [t]
      )
    ).join("");
    const sp0 = bt(150, 106), supply = (() => {
      const d = `M${sp0[0].toFixed(1)} ${sp0[1].toFixed(1)} C${(sp0[0] - 12).toFixed(1)} ${(sp0[1] + 6).toFixed(1)} ${(pPost[0] + 26).toFixed(1)} ${(pPost[1] - 34).toFixed(1)} ${(pPost[0] + 5.5).toFixed(1)} ${(pPost[1] - 5.5).toFixed(1)}`;
      return `<path d="${d}" fill="none" stroke="#14100f" stroke-width="3.6" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="${RED}" stroke-width="2.3" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width=".7" stroke-linecap="round" transform="translate(0 -.8)"/>`;
    })();
    const bms = `<g transform="translate(${bcx} ${bcy}) rotate(180) scale(${bs.toFixed(4)}) translate(-80 -245)"><use href="#bms${id}"/></g>
`;
    const post = (pt, plus) => `<circle cx="${pt[0]}" cy="${pt[1]}" r="8" fill="#cfd4db" stroke="${plus ? "#b5594f" : "#6f757e"}" stroke-width="2.4"/>
    <text x="${pt[0] - 4}" y="${pt[1] - 13}" font-size="16" font-weight="700" fill="${plus ? "#b5594f" : "var(--dim)"}">${plus ? "+" : "\u2212"}</text>`;
    const lcd = bt(146, 333), dsc = (l, x, y, fs, fill, extra = "") => `<text x="${x}" y="${y}" font-size="${fs}" fill="${fill}" ${extra}>${l}</text>`, dt = (key, suf, x, y, fs, fill, extra = "") => dsc(tt(key) + suf, x, y, fs, fill, `data-tr="${key}|${suf}" ${extra}`), GR = "#5cf08a", WT = "#e6ece8";
    const dv = (k, x, y, fs, anchor = "start") => `<text data-d="${k}" x="${x}" y="${y}" font-size="${fs}" font-weight="700" fill="${GR}" text-anchor="${anchor}">\u2013</text>`;
    const row2 = (key, vk, x, xe2, y, mw, vfs = 14, lfs = 12) => dt(key, ":", x, y, lfs, WT, `data-mw="${mw}" data-fs="${lfs}"`) + dv(vk, xe2, y, vfs, "end");
    const tab = (c, key, dark, go) => `<g class="tab" data-tab="${go || ""}"><polygon points="${c - 52},221 ${c + 52},221 ${c + 44},238.6 ${c - 44},238.6" fill="${dark ? "#03060a" : "#f2f4f5"}"/>${dt(key, "", c, 234.4, 11, dark ? "#fff" : "#111", 'font-weight="700" text-anchor="middle"')}${go ? `<polygon class="hit" data-go="${go}" points="${c - 52},221 ${c + 52},221 ${c + 44},238.6 ${c - 44},238.6" fill="#000" fill-opacity="0"/>` : ""}</g>`;
    const outline = "M4 4 H429 V221 H" + [355, 216, 76].map((c) => `${c + 52} L${c + 44} 238.6 H${c - 44} L${c - 52} 221`).join(" H") + " H4 Z";
    const ico = (cx, ch2) => `<circle cx="${cx}" cy="46" r="10" fill="none" stroke="${GR}" stroke-width="2"/>${dsc(ch2, cx, 50.5, 12, GR, 'text-anchor="middle" font-weight="700"')}`;
    const logo = `<image href="${LOGO}" x="6" y="9" width="38" height="22"/>${dsc("\u6781\u7A7A", 50, 26, 17, "#f2f6fa", 'font-weight="700"')}${dsc("JIKONG", 51, 33, 5.4, "#9fd2f2", 'letter-spacing="1.4"')}`;
    const pkIco = (i) => {
      const cx = 33 + 52 * (i % 8), top = i < 8 ? 52 : 130, on = i < np;
      return `<g class="pkb" ${on ? `data-go="cells" data-pk="${i}"` : ""} opacity="${on ? 1 : 0.16}">
      <rect x="${cx - 5}" y="${top}" width="10" height="4" rx="1" fill="#3dff5a"/>
      <rect x="${cx - 15}" y="${top + 3}" width="30" height="38" rx="6" fill="#1fd23a" stroke="#4dff63" stroke-width="2"/>
      <path d="M${cx + 2} ${top + 9} L${cx - 7} ${top + 24} H${cx - 1} L${cx - 3} ${top + 36} L${cx + 7} ${top + 19} H${cx + 1} Z" fill="#fff"/>
      <circle cx="${cx}" cy="${top + 57}" r="7" fill="none" stroke="#e6ece8" stroke-width="1"/>${dsc(i, cx, top + 60.5, 9, WT, 'text-anchor="middle"')}${on ? `<rect x="${cx - 18}" y="${top - 2}" width="36" height="72" fill="#000" fill-opacity="0"/>` : ""}</g>`;
    };
    const packsPage = `<path d="${outline}" fill="#03060a" stroke="#8d9aa3" stroke-width="1.3" stroke-linejoin="round"/>${logo}${[0, 1, 2, 3].map((k) => `<path class="chv chv${k}" d="M${201 + k * 12} 11 L${207 + k * 12} 17.5 L${201 + k * 12} 24"/>`).join("")}${Array.from({ length: 16 }, (_, i) => pkIco(i)).join("")}${tab(76, "scr_tab_group", false, "group")}${tab(216, "scr_tab_packs", true)}${tab(355, "scr_tab_setting", false, "settings")}`;
    const cl = "#e6ece8", gic = (cy, ch2) => `<circle cx="121" cy="${cy}" r="7" fill="none" stroke="${GR}" stroke-width="1.4"/>${dsc(ch2, 121, cy + 3.6, 9.5, GR, 'text-anchor="middle" font-weight="700"')}`;
    const cellsPage = `<rect width="433" height="243" fill="#03060a"/>
  <g data-go="packs">
    <circle cx="22" cy="21" r="9" fill="none" stroke="${cl}" stroke-width="1.4"/>
    <path d="M27 21 H17 M20.5 17 L16.5 21 L20.5 25" fill="none" stroke="${cl}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="22" cy="21" r="12" fill="#000" fill-opacity="0"/>
  </g>
    <circle cx="74" cy="21" r="9" fill="none" stroke="${cl}" stroke-width="1.4"/>
    <text data-d="pn" x="74" y="25.3" font-size="12" fill="${cl}" text-anchor="middle">0</text>${[0, 1, 2, 3].map((k) => `<path class="chv chv${k}" d="M${201 + k * 12} 11 L${207 + k * 12} 17.5 L${201 + k * 12} 24"/>`).join("")}
    <circle cx="17" cy="52" r="4.6" fill="${GR}"/>${dt("scr_batcap2", "", 25, 55, 9.5, cl)}${dv("cap2", 14, 74, 16)}<circle cx="17" cy="95" r="4.6" fill="${GR}"/>${dt("scr_remcap2", "", 25, 98, 9.5, cl)}${dv("rem2", 14, 117, 16)}
    <text data-d="pct2" x="50" y="146" font-size="16" font-weight="700" fill="#fff" text-anchor="middle">\u2013</text>
    <g class="batg">
      <rect class="bo bcap" x="42" y="152" width="16" height="5" rx="1" fill="#e0302f"/>
      <rect class="bo" x="28" y="156" width="44" height="76" rx="5" fill="none" stroke="#e0302f" stroke-width="2.2"/>${[0, 1, 2, 3, 4].map((k) => `<rect class="bb" x="33" y="${(215.8 - 13.4 * k).toFixed(1)}" width="34" height="10" fill="#2a0d0d"/>`).join("")}</g>
    ${(() => {
      const three = nt > 0, ry = three ? [49, 71, 93] : [56, 82], by = three ? 30 : 34, bh = three ? 76 : 62, cy0 = three ? 114 : 108, ch0 = three ? 124 : 128, g0 = three ? 140 : 135, gp = three ? 24 : 26, p2 = (key, vk, x, xe2, y, mw, vfs = 12) => dt(key, ":", x, y, 11, cl, `data-mw="${mw}" data-fs="11"`) + dv(vk, xe2, y, vfs, "end");
      let o = `<rect x="105" y="${by}" width="318" height="${bh}" rx="8" fill="none" stroke="#8d9aa3" stroke-width="1"/>`;
      o += gic(ry[0] - 4, "\u25D4") + p2("scr_voldiff", "vd", 133, 238, ry[0], 57, 12.5) + p2("scr_chg", "chg2", 250, 326, ry[0], 46) + p2("scr_temp", "tp2", 334, 419, ry[0], 43);
      o += gic(ry[1] - 4, "A") + p2("scr_cur", "a2", 133, 238, ry[1], 57, 12.5) + p2("scr_dch", "dch2", 250, 326, ry[1], 46) + p2("scr_balcur", "bal2", 334, 419, ry[1], 43, 11);
      if (three) {
        o += gic(ry[2] - 4, "T");
        const sw = 286 / nt;
        for (let i = 0; i < nt; i++)
          o += dsc("T" + (i + 1), 133 + i * sw, ry[2], 11, cl) + dv("ts" + i, 133 + (i + 1) * sw - 12, ry[2], 11.5, "end");
      }
      o += `<rect x="105" y="${cy0}" width="318" height="${ch0}" rx="8" fill="none" stroke="#8d9aa3" stroke-width="1"/>`;
      o += `<rect x="226" y="${cy0 - 6}" width="76" height="12" fill="#03060a"/>` + dt("scr_cellsv", "", 264, cy0 + 4, 10.5, cl, 'text-anchor="middle"');
      o += `<g fill="none" stroke-linecap="round" stroke-linejoin="round" pathLength="100">
        <path class="balline" data-d="bal" data-g0="${g0}" data-gp="${gp}" d="" pathLength="100" stroke-width="1.6"/>
        <path class="baltail" data-d="balt" d="" pathLength="100" stroke-width="3"/>
        <path class="balhead" data-d="balh" d="" pathLength="100" stroke-width="4.2"/>
      </g>`;
      o += Array.from({ length: n }, (_, k) => {
        const x = 115 + k % 4 * 78, y = g0 + Math.floor(k / 4) * gp;
        return dsc(k + 1, x + 15, y, 11, cl, 'text-anchor="end"') + dv("cv" + k, x + 21, y, 12.5);
      }).join("");
      return o;
    })()}`;
    const settingsPage = `<rect width="433" height="243" fill="#03060a"/>
  <g data-go="group">
    <circle cx="22" cy="21" r="9" fill="none" stroke="${cl}" stroke-width="1.4"/>
    <path d="M27 21 H17 M20.5 17 L16.5 21 L20.5 25" fill="none" stroke="${cl}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="22" cy="21" r="12" fill="#000" fill-opacity="0"/>
  </g>${dt("scr_tab_setting", "", 216, 26, 14, WT, 'font-weight="700" text-anchor="middle"')}
  <foreignObject x="10" y="38" width="413" height="200">
    <div class="stg">
      <label><span data-tr="scr_st_view|">${tt("scr_st_view")}</span><select data-s="view"><option value="full">${tt("view_full")}</option><option value="screen">${tt("view_screen")}</option></select></label>
      <label><span data-tr="scr_st_name|">${tt("scr_st_name")}</span><input data-s="name" type="text"></label>
      <label><span data-tr="scr_st_cells|">${tt("scr_st_cells")}</span><select data-s="cells"><option value="16">16</option><option value="8">8</option></select></label>
      <label data-s-row="rows"><span data-tr="scr_st_rows|">${tt("scr_st_rows")}</span><select data-s="rows"><option value="2">${tt("ed_rows_2")}</option><option value="1">${tt("ed_rows_1")}</option></select></label>
      <label><span data-tr="scr_st_ver|">${tt("scr_st_ver")}</span><select data-s="sver"><option value="1">v1</option><option value="2">v2</option></select></label>
      <label class="stgc"><input data-s="btn" type="checkbox"><span data-tr="scr_st_btn|">${tt("scr_st_btn")}</span></label>
      <label class="stgc" data-s-row="cells2"><input data-s="cells2" type="checkbox"><span data-tr="scr_st_cells2|">${tt("scr_st_cells2")}</span></label>
      <div class="stgb"><button data-s="save" type="button" data-tr="scr_st_save|">${tt("scr_st_save")}</button><span class="stgm" data-s="msg"></span></div>
    </div>
  </foreignObject>`;
    const fr = slim ? 'x="45" y="47" width="523" height="352"' : 'x="1.5" y="1.5" width="607" height="420"';
    const place = slim ? ' transform="translate(-266.3 27.3) scale(.4644)"' : ' transform="translate(-246 44) scale(.4)"';
    const dsp = `<g class="dsp" data-d="dsp"${place}>
    <title>${tt("screen_tip")}</title><clipPath id="dc${id}">
      <rect ${fr} rx="34.5"/>
    </clipPath>
  <rect ${fr} rx="34.5" fill="#0b0c0e" stroke="#30343a" stroke-width="3"/>
  <rect class="scr" x="90" y="92" width="433" height="243" fill="#0a0c0e"/>
  <g class="dsc" transform="translate(90 92)" font-family="Roboto,Arial,sans-serif">
    <g class="pg pg-group">
      <path d="${outline}" fill="#03060a" stroke="#8d9aa3" stroke-width="1.3" stroke-linejoin="round"/>
      <image href="${LOGO}" x="6" y="9" width="38" height="22"/>${dsc("\u6781\u7A7A", 50, 26, 17, "#f2f6fa", 'font-weight="700"')}${dsc("JIKONG", 51, 33, 5.4, "#9fd2f2", 'letter-spacing="1.4"')}${[0, 1, 2, 3].map((k) => `<path class="chv chv${k}" d="M${201 + k * 12} 11 L${207 + k * 12} 17.5 L${201 + k * 12} 24"/>`).join("")}${dt("scr_language", " \u25BE", 352, 21, 12, "#fff")}<rect class="hit" data-go="lang" x="338" y="4" width="92" height="24" fill="#000" fill-opacity="0"/>
    ${ico(49, "V")}${dt("scr_vtg", ":", 66, 53, 15, WT, 'data-mw="64" data-fs="15"')}${dv("v", 135, 53, 22)}${ico(266, "A")}${dt("scr_cur", ":", 283, 53, 15, WT, 'data-mw="55" data-fs="15"')}${dv("a", 343, 53, 22)}
    <circle cx="87" cy="114" r="47" fill="none" stroke="#4ee07e" stroke-width="1.6"/>
    <circle cx="87" cy="114" r="39" fill="none" stroke="#1d3a2a" stroke-width="11"/>
    <circle class="rng" cx="87" cy="114" r="39" fill="none" stroke="#4ee07e" stroke-width="11" stroke-dasharray="0 245" transform="rotate(-90 87 114)"/>
    <g class="tipg">${Array.from({ length: 6 }, (_, j) => {
      const f2 = j / 5, m = (x, y) => Math.round(x + (y - x) * f2);
      return `<circle class="sgt" cx="87" cy="114" r="39" fill="none" stroke="rgb(${m(78, 47)},${m(224, 140)},${m(126, 255)})" stroke-width="11" stroke-dasharray="2.7 242.3" stroke-dashoffset="0" transform="rotate(-90 87 114)"/>`;
    }).join("")}</g>
    <circle cx="87" cy="114" r="31" fill="none" stroke="#4ee07e" stroke-width="1.6"/>
    <text data-d="soc" x="87" y="121" font-size="20" font-weight="700" fill="#fff" text-anchor="middle">\u2013</text>
    ${dv("cap", 235, 115, 25, "middle")}${dt("scr_batcap", "", 235, 131, 9.5, WT, 'text-anchor="middle"')}${dv("rem", 363, 115, 25, "middle")}${dt("scr_remcap", "", 363, 131, 9.5, WT, 'text-anchor="middle"')}
    ${row2("scr_maxcell", "mx", 13, 135, 189, 72)}${row2("scr_mincell", "mn", 13, 135, 211, 72)}
    ${row2("scr_temp", "tp", 150, 256, 189, 60)}${row2("scr_pwr", "pw", 150, 256, 211, 60)}
    ${row2("scr_alarm", "alm", 262, 354, 189, 44, 11)}${row2("scr_packs", "np", 262, 354, 211, 44)}
    ${row2("scr_chg", "chg", 360, 424, 189, 36)}${row2("scr_dch", "dch", 360, 424, 211, 36)}${tab(76, "scr_tab_group", true)}${tab(216, "scr_tab_packs", false, "packs")}${tab(355, "scr_tab_setting", false, "settings")}</g>
    <g class="pg pg-packs">${packsPage}</g>
    <g class="pg pg-cells">${cellsPage}</g>
    <g class="pg pg-settings">${settingsPage}</g>
    </g>
  <g class="pwr"${slim ? ' transform="translate(305 367) scale(.74) translate(-305 -379)"' : ""}>
    <title>${tt("pwr_tip")}</title>
    <defs><linearGradient id="pm${id}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f4f6f8"/>
        <stop offset=".3" stop-color="#8d949d"/>
        <stop offset=".5" stop-color="#e3e6ea"/>
        <stop offset=".75" stop-color="#6b727b"/>
        <stop offset="1" stop-color="#c9cdd2"/>
      </linearGradient><linearGradient id="pn${id}" x1="1" y1="1" x2="0" y2="0">
        <stop offset="0" stop-color="#e8ebee"/>
        <stop offset=".5" stop-color="#5d646d"/>
        <stop offset="1" stop-color="#bfc4ca"/>
      </linearGradient><radialGradient id="pc${id}" cx=".4" cy=".35" r=".85">
        <stop offset="0" stop-color="#c23a1c" stop-opacity=".66"/>
        <stop offset=".55" stop-color="#8e2210" stop-opacity=".72"/>
        <stop offset="1" stop-color="#641408" stop-opacity=".74"/>
      </radialGradient><radialGradient id="ps${id}" cx=".5" cy=".5" r=".5">
        <stop offset=".55" stop-color="#000" stop-opacity=".55"/>
        <stop offset="1" stop-color="#000" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <ellipse cx="297" cy="389" rx="34" ry="26" fill="url(#ps${id})"/>
    <circle cx="305" cy="379" r="27" fill="url(#pm${id})" stroke="#4d535b" stroke-width=".8"/>
    <circle cx="305" cy="379" r="25.4" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width=".6"/>
    <circle cx="305" cy="379" r="23.4" fill="none" stroke="#2c3036" stroke-opacity=".4" stroke-width="1.4"/>
    <circle cx="305" cy="379" r="22" fill="#3a0806"/>
    <circle class="lr2" cx="305" cy="379" r="20.6" fill="none" stroke-width="2.6"/>
    <circle cx="305" cy="379" r="19" fill="#4a1008"/>
    <circle class="lr1" cx="305" cy="379" r="16.9" fill="none" stroke-width="4"/>
    <circle class="lr2" cx="305" cy="379" r="14.6" fill="none" stroke-width="1.3"/>
    <circle cx="305" cy="379" r="14" fill="url(#pn${id})"/>
    <path d="M298 371.5 306 379.5 312 386M313 373 305 379.5 299 387" stroke="#fff" stroke-opacity=".3" stroke-width=".35" fill="none"/>
    <ellipse cx="305" cy="372.5" rx="9" ry="4" fill="#fff" fill-opacity=".14"/><circle class="cp" cx="305" cy="379" r="14" fill="url(#pc${id})"/>
    <circle cx="305" cy="379" r="27" fill="transparent"/>
    </g>
  <g class="gl" clip-path="url(#dc${id})"><polygon points="420,0 610,0 610,423 170,423" fill="url(#gg${id})"/></g></g>`;
    const wire = `M-40 213 C-40 238 12 236 ${(lcd[0] - 22).toFixed(1)} ${(lcd[1] + 8).toFixed(1)} L${lcd[0].toFixed(1)} ${lcd[1].toFixed(1)}`;
    const lcdWire = `<path d="${wire}" fill="none" stroke="#0e1013" stroke-width="5" stroke-linecap="round"/>
  <path d="${wire}" fill="none" stroke="#4a505a" stroke-width="3.2" stroke-linecap="round"/>
  <path d="${wire}" fill="none" stroke="#9aa3b0" stroke-opacity=".5" stroke-width=".9" stroke-linecap="round" transform="translate(-.8 -.8)"/>
  <rect x="-47" y="209" width="14" height="5" rx="1.2" fill="#e4e6ea" stroke="#7a7f88" stroke-width=".6"/>
  <rect x="${(lcd[0] - 5).toFixed(1)}" y="${(lcd[1] - 3).toFixed(1)}" width="9" height="6" rx="1.2" fill="#e4e6ea" stroke="#7a7f88" stroke-width=".6"/>`;
    const gg = `<linearGradient id="gg${id}" gradientUnits="userSpaceOnUse" x1="295" y1="211" x2="610" y2="423">
    <stop offset="0" stop-color="#fff" stop-opacity=".11"/>
    <stop offset=".55" stop-color="#fff" stop-opacity=".03"/>
    <stop offset="1" stop-color="#fff" stop-opacity=".005"/>
  </linearGradient>`;
    if (screenOnly)
      return `<svg class="dpsvg" viewBox="${slim ? "43.5 45.5 526 355" : "0 0 610 423"}"><defs>${gg}</defs>${dsp.replace(place, "")}<text class="scrname" x="${slim ? 306.5 : 305}" y="${slim ? 77 : 62}" text-anchor="middle" font-size="${slim ? 22 : 24}" letter-spacing="1.2" fill="#69727d" font-family="Roboto,Arial,sans-serif"></text></svg>`;
    const defs = gg + `<filter id="sh${id}" x="-20%" y="-20%" width="140%" height="140%">
    <feGaussianBlur stdDeviation="5"/>
  </filter><filter id="zg${id}" x="-30%" y="-80%" width="160%" height="260%">
    <feGaussianBlur stdDeviation="2.6"/>
  </filter><linearGradient id="bl${id}" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#5b82b5"/>
    <stop offset="1" stop-color="#3f5f90"/>
  </linearGradient><image id="bms${id}" width="160" height="490" href="${IMG.jkbms}"/>`;
    return `<svg class="pk" viewBox="-250 0 ${W + 250} ${H}">
    <defs>${defs}</defs>
    <g class="shd" filter="url(#sh${id})">${shd}</g>${cells}<g class="und">${under}</g>${bms}${cables}${lcdWire}${supply}${dsp}${post(mPost, false)}${post(pPost, true)}<g class="zap">
    </g>
    <g class="mks">${marks}</g>
  </svg>`;
  }

  // src/profiles.js
  var RS485 = {
    total_voltage: ["sensor", "tension_totale_volt"],
    current: ["sensor", "courant_total"],
    power: ["sensor", "puissance_totale"],
    state_of_charge: ["sensor", "soc_pourcentage"],
    state_of_health: ["sensor", "soh_pourcentage"],
    capacity_remaining: ["sensor", "capacite_restante_ah"],
    total_battery_capacity: ["number", "total_battery_capacity_ah"],
    charging_cycles: ["sensor", "nombre_cycle"],
    max_cell_voltage: ["sensor", "cell_voltage_max_value"],
    min_cell_voltage: ["sensor", "cell_voltage_min_value"],
    max_voltage_cell: ["sensor", "cell_voltage_max_number"],
    min_voltage_cell: ["sensor", "cell_voltage_min_number"],
    delta_cell_voltage: ["sensor", "cell_voltage_delta"],
    average_cell_voltage: ["sensor", "cell_voltage_average"],
    balancing_current: ["sensor", "balance_courant"],
    balancer_flag: ["binary_sensor", "balance_action"],
    power_tube_temperature: ["sensor", "mos_temp"],
    errors: ["sensor", "1_alarm_status"],
    hardware_version: ["sensor", "fw"],
    software_version: ["sensor", "sw"],
    total_runtime_formatted: ["sensor", "total_runtime_formatted"],
    charge_status: ["sensor", "charge_status_text"],
    balance_starting_voltage: ["number", "balance_starting_voltage"],
    balance_trigger_voltage: ["number", "balance_trigger_voltage"],
    charging: ["switch", "charging_switch"],
    discharging: ["switch", "discharging_switch"],
    balancer: ["switch", "balance_switch"],
    display_always_on: ["switch", "display_always_on_switch"]
  };
  var rs485 = (key) => {
    const m = String(key).match(/^(cell_voltage|cell_resistance|temperature_sensor)_(\d+)$/);
    if (m) return ["sensor", m[1] === "cell_voltage" ? `cell_${m[2]}_volt` : m[1] === "cell_resistance" ? `cell_${m[2]}_ohm` : `sonde_${m[2]}_temp`];
    return RS485[key];
  };
  var INTEGRATIONS = { esphome: "ESPHome (syssi)", "jkbms-rs485": "JK-BMS RS485 (jean-luc1203)" };
  function stdId(b, key, domain = "sensor") {
    const p = b.integration === "jkbms-rs485" ? rs485(key) : null;
    return p ? `${p[0]}.${b.entity_base}_${p[1]}` : `${domain}.${b.entity_base}_${key}`;
  }

  // src/styles.js
  var CSS = `
  :host {
    --cy: #8fb4c9;
    --mg: #a99bc4;
    --gold: #d8b46a;
    --grn: #7fb58e;
    --red: #c9695c;
    --org: #d9a066;
    --dim: #7f93ab;
    --txt: #e8f1fb;
    --line: rgba(255, 255, 255, 0.16);
    --glass: rgba(10, 24, 44, 0.62);
    display: block;
  }
  * {
    box-sizing: border-box;
  }
  ha-card {
    display: block;
    container: ec/inline-size;
    position: relative;
    overflow: hidden;
    color: var(--txt);
    border-radius: 22px;
    padding: 0;
    background: radial-gradient(1100px 600px at 15% -10%, #0f2a4a 0%, transparent 60%),
      radial-gradient(900px 600px at 110% 110%, #24103f 0%, transparent 60%), #050b14;
    font-family: var(--paper-font-body1_-_font-family, Roboto, system-ui, sans-serif);
  }
  .hdr {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 18px;
    flex-wrap: wrap;
    border-bottom: 1px solid var(--line);
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.07), transparent);
  }
  .logo b {
    display: block;
    font-size: 19px;
    letter-spacing: 0.6px;
    background: linear-gradient(90deg, #7de8ff, #a99bc4, #ff9bd6);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
  .logo small {
    font-size: 10px;
    letter-spacing: 2px;
    color: var(--dim);
  }
  .tabs {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    margin-left: auto;
  }
  .tab {
    cursor: pointer;
    user-select: none;
    padding: 7px 14px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.5px;
    color: var(--dim);
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.03);
    transition: 0.25s;
  }
  .tab:hover {
    color: var(--txt);
    border-color: var(--cy);
  }
  .tab.on {
    color: #021018;
    background: linear-gradient(90deg, #8fb4c9, #8ab4ff);
    border-color: transparent;
    box-shadow: 0 0 18px rgba(255, 255, 255, 0.45);
  }
  .pages {
    position: relative;
  }
  .pg {
    display: none;
    padding: 14px 18px 18px;
  }
  .pg.on {
    display: block;
    animation: pgin 0.55s cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  @keyframes pgin {
    from {
      opacity: 0;
      transform: translateY(14px) scale(0.985);
      filter: blur(6px);
    }
  }

  /* ---- scene container */
  .scene {
    container: sc/inline-size;
    position: relative;
    width: 100%;
    border-radius: 18px;
    overflow: hidden;
    border: 1px solid var(--line);
    cursor: grab;
    touch-action: pan-y;
    background: radial-gradient(70% 60% at 50% 62%, #0d2748 0%, #071426 55%, #040a14 100%);
  }
  .scene.grab {
    cursor: grabbing;
  }
  .scene svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .sc-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .sc-bg::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(1.5px 1.5px at 12% 18%, #fff, transparent), radial-gradient(1px 1px at 28% 8%, #cfe, transparent),
      radial-gradient(1.5px 1.5px at 44% 14%, #fff, transparent), radial-gradient(1px 1px at 63% 9%, #fff, transparent),
      radial-gradient(1.5px 1.5px at 78% 20%, #cfe, transparent), radial-gradient(1px 1px at 90% 11%, #fff, transparent),
      radial-gradient(1px 1px at 8% 38%, #fff, transparent), radial-gradient(1px 1px at 94% 40%, #fff, transparent);
    opacity: 0.55;
  }
  @keyframes tw {
    50% {
      opacity: 0.25;
    }
  }
  .sun {
    position: absolute;
    left: 7%;
    top: 6%;
    width: 110px;
    height: 110px;
    border-radius: 50%;
    pointer-events: none;
    transition:
      opacity 1.5s,
      transform 1.5s;
    background: radial-gradient(circle, #fff6c9 0 14%, #ffd45a 28%, rgba(255, 170, 40, 0.35) 52%, transparent 70%);
    filter: blur(0.5px);
  }
  .sun::after {
    content: "";
    position: absolute;
    inset: -40%;
    border-radius: 50%;
    background: conic-gradient(
      from 0deg,
      transparent 0 8%,
      rgba(255, 220, 120, 0.35) 10%,
      transparent 14% 28%,
      rgba(255, 220, 120, 0.3) 30%,
      transparent 34% 48%,
      rgba(255, 220, 120, 0.35) 50%,
      transparent 54% 68%,
      rgba(255, 220, 120, 0.3) 70%,
      transparent 74%
    );
    -webkit-mask: radial-gradient(circle, transparent 24%, #000 26%, transparent 68%);
    mask: radial-gradient(circle, transparent 24%, #000 26%, transparent 68%);
    animation: spin 40s linear infinite;
  }
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
  .sc-scan {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.045) 0 1px, transparent 1px 3px);
    box-shadow: inset 0 0 90px rgba(0, 0, 0, 0.7);
  }
  @keyframes sweep {
    to {
      top: 110%;
    }
  }
  .sc-lbl {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .lbl {
    position: absolute;
    transform: translate(-50%, -100%);
    white-space: nowrap;
    pointer-events: none;
    font-size: clamp(7.5px, 1.3cqw, 11px);
    padding: 0.45em 0.8em;
    border-radius: 10px;
    line-height: 1.25;
    text-align: center;
    background: rgba(8, 22, 40, 0.88);
    border: 1px solid rgba(255, 255, 255, 0.4);
    box-shadow:
      0 0 14px rgba(255, 255, 255, 0.18),
      inset 0 0 12px rgba(255, 255, 255, 0.06);
  }
  .lbl b {
    display: block;
    font-size: 1.18em;
    font-variant-numeric: tabular-nums;
  }
  .lbl span {
    color: var(--dim);
    font-size: 0.9em;
    letter-spacing: 0.5px;
  }
  .lbl::after {
    content: "";
    position: absolute;
    left: 50%;
    bottom: -7px;
    width: 1px;
    height: 7px;
    background: linear-gradient(var(--cy), transparent);
  }
  .lbl.btn {
    pointer-events: auto;
    cursor: pointer;
    transition: 0.2s;
  }
  .lbl.btn:hover {
    border-color: #fff;
    box-shadow: 0 0 22px rgba(255, 255, 255, 0.6);
    transform: translate(-50%, -104%);
  }
  .lbl.sol {
    border-color: rgba(255, 210, 90, 0.55);
  }
  .lbl.sol b {
    color: #ffd45a;
  }
  .lbl.grid {
    border-color: rgba(120, 160, 255, 0.6);
  }
  .lbl.grid b {
    color: #9ab6ff;
  }
  .lbl.home {
    border-color: rgba(183, 132, 255, 0.6);
  }
  .lbl.home b {
    color: #cfa9ff;
  }
  .lbl.ev {
    border-color: rgba(46, 229, 157, 0.6);
  }
  .lbl.ev b {
    color: #5df0b4;
  }
  .lbl.big {
    font-size: clamp(20px, 4.4cqw, 34px);
    font-weight: 800;
    padding: 2px 12px;
    border: none;
    background: none;
    box-shadow: none;
    backdrop-filter: none;
    text-shadow: 0 0 18px currentColor;
  }
  .lbl.big::after {
    display: none;
  }
  .lbl.cel {
    font-size: clamp(6.5px, 1.15cqw, 10px);
    padding: 0.2em 0.45em;
    border-radius: 6px;
  }
  .lbl.cel b {
    font-size: 1.1em;
  }
  .lbl.cel::after {
    height: 4px;
    bottom: -5px;
  }
  .lbl.chipc {
    pointer-events: auto;
    cursor: pointer;
    transition: 0.15s;
  }
  .lbl.chipc:hover {
    border-color: #fff;
    box-shadow: 0 0 14px rgba(255, 255, 255, 0.7);
  }
  .hud-soc {
    position: absolute;
    left: 4%;
    top: 5%;
    pointer-events: none;
    font-size: clamp(28px, 8.5cqw, 60px);
    font-weight: 800;
    line-height: 1;
    text-shadow: 0 0 24px currentColor;
  }
  .hud-soc span {
    display: block;
    font-size: 0.24em;
    letter-spacing: 4px;
    color: var(--dim);
    font-weight: 500;
    text-shadow: none;
    margin-top: 6px;
  }
  .hud-info {
    position: absolute;
    right: 4%;
    top: 5%;
    pointer-events: none;
    display: flex;
    flex-direction: column;
    gap: clamp(4px, 1.3cqw, 10px);
  }
  .hud-info div {
    text-align: right;
    background: rgba(8, 22, 40, 0.86);
    border: 1px solid rgba(255, 255, 255, 0.35);
    border-radius: 10px;
    padding: 0.2em 0.7em;
    min-width: clamp(86px, 24cqw, 170px);
  }
  .hud-info b {
    font-size: clamp(16px, 5cqw, 34px);
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
  .hud-info span {
    font-size: clamp(10px, 2.4cqw, 16px);
    color: var(--dim);
    margin-left: 0.4em;
  }
  .lbl.mid {
    transform: translate(-50%, -50%);
  }
  .lbl.mid::after {
    display: none;
  }
  .lbl.cel.sel {
    border-color: #fff;
    box-shadow: 0 0 16px #8fb4c9;
  }
  .ring {
    stroke-dasharray: 3 7;
  }
  @keyframes dash {
    to {
      stroke-dashoffset: -200;
    }
  }
  .hint {
    margin-top: 8px;
    font-size: 11px;
    color: var(--dim);
    letter-spacing: 1px;
    text-align: center;
  }

  /* ---- kpis */
  .kpis {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 10px;
    margin-bottom: 12px;
  }
  .kpi {
    padding: 10px 12px;
    border-radius: 14px;
    background: var(--glass);
    border: 1px solid var(--line);
    position: relative;
    overflow: hidden;
  }
  .kpi::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: var(--kc, var(--cy));
    box-shadow: 0 0 12px var(--kc, var(--cy));
  }
  .kpi span {
    font-size: 10px;
    letter-spacing: 1.4px;
    color: var(--dim);
    text-transform: uppercase;
  }
  .kpi b {
    display: block;
    font-size: 22px;
    font-variant-numeric: tabular-nums;
    margin-top: 2px;
  }
  .kpi small {
    font-size: 11px;
    color: var(--dim);
    margin-left: 4px;
    font-weight: 400;
  }

  /* ---- battery page layout */
  .bgrid {
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    gap: 16px;
  }
  .side {
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-width: 0;
  }
  .bhead {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }
  .bhead h2 {
    margin: 0;
    font-size: 22px;
  }
  .bhead .meta {
    font-size: 11px;
    color: var(--dim);
  }
  .chip {
    padding: 3px 11px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.7px;
    border: 1px solid currentColor;
  }
  .chip.charging {
    color: var(--grn);
    background: rgba(46, 229, 157, 0.1);
  }
  .chip.discharging {
    color: var(--org);
    background: rgba(255, 159, 67, 0.1);
  }
  .chip.idle {
    color: var(--cy);
    background: rgba(255, 255, 255, 0.08);
  }
  .chip.offline {
    color: #888;
  }
  .sp {
    flex: 1;
  }
  .go {
    cursor: pointer;
    border: none;
    border-radius: 12px;
    padding: 10px 16px;
    font-weight: 700;
    font-size: 13px;
    letter-spacing: 0.5px;
    color: #021018;
    background: linear-gradient(90deg, #8fb4c9, #a99bc4);
    box-shadow: 0 0 20px rgba(255, 255, 255, 0.4);
    transition: 0.2s;
  }
  .go:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 30px rgba(255, 255, 255, 0.7);
  }
  .ghost {
    cursor: pointer;
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.04);
    color: var(--txt);
    border-radius: 10px;
    padding: 7px 13px;
    font-size: 12px;
    transition: 0.2s;
  }
  .ghost:hover {
    border-color: var(--cy);
  }
  .ghost.on {
    border-color: var(--cy);
    color: var(--cy);
    background: rgba(255, 255, 255, 0.1);
  }
  .tiles {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .tile {
    padding: 9px 6px;
    border-radius: 12px;
    background: var(--glass);
    border: 1px solid var(--line);
    text-align: center;
  }
  .tile b {
    display: block;
    font-size: 18px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .tile span {
    font-size: 9px;
    letter-spacing: 1.2px;
    color: var(--dim);
    text-transform: uppercase;
  }
  .secH {
    font-size: 10px;
    letter-spacing: 2px;
    color: var(--dim);
    text-transform: uppercase;
    margin: 4px 2px 0;
  }
  .temps {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .t {
    flex: 1;
    min-width: 58px;
    padding: 5px;
    border-radius: 10px;
    background: var(--glass);
    border: 1px solid var(--line);
    text-align: center;
    font-weight: 600;
    font-size: 13px;
  }
  .t span {
    display: block;
    font-size: 9px;
    color: var(--dim);
    font-weight: 400;
    letter-spacing: 1px;
  }
  /* switch buttons: one grid, so all of them always have the same width and the same layout; the number of columns follows the width of the battery card (see the container queries below) */
  .ctrl {
    display: grid;
    grid-template-columns: repeat(var(--n, 3), minmax(0, 1fr));
    gap: 8px;
  }
  .ctrl .confirm {
    grid-column: 1 / -1;
  }
  .sw {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    cursor: pointer;
    text-align: left;
    line-height: 1.2;
    padding: 9px;
    border-radius: 12px;
    border: 1px solid var(--line);
    background: var(--glass);
    font-size: 12px;
    font-weight: 600;
    transition: 0.25s;
  }
  .sw::before {
    content: "";
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    margin-right: 1px;
    background: #555;
  }
  .sw .ic {
    flex: none;
    font-style: normal;
  }
  .sw .tx {
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .sw.on {
    border-color: var(--grn);
    color: var(--grn);
  }
  .sw.on::before {
    background: var(--grn);
    box-shadow: 0 0 8px var(--grn);
  }
  .sw:hover {
    filter: brightness(1.3);
  }
  .err {
    display: none;
    padding: 8px 10px;
    border-radius: 10px;
    background: rgba(255, 77, 77, 0.12);
    border: 1px solid #c9695c;
    color: #ff9a9a;
    font-size: 12px;
  }
  .err.show {
    display: block;
  }

  /* ---- cell page header */
  .cbar {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    margin-bottom: 12px;
  }
  .cbar h2 {
    margin: 0;
    font-size: 19px;
  }
  .seg {
    display: flex;
    gap: 6px;
    margin-left: auto;
    flex-wrap: wrap;
  }
  .cgrid {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
    gap: 14px;
  }
  .pills {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .pill {
    padding: 8px;
    border-radius: 12px;
    background: var(--glass);
    border: 1px solid var(--line);
    text-align: center;
  }
  .pill b {
    display: block;
    font-size: 15px;
    font-variant-numeric: tabular-nums;
  }
  .pill span {
    font-size: 9px;
    letter-spacing: 1.2px;
    color: var(--dim);
    text-transform: uppercase;
  }
  .pill.max b {
    color: #d9a066;
  }
  .pill.min b {
    color: #8fb4c9;
  }
  .detail {
    padding: 10px 12px;
    border-radius: 14px;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(183, 132, 255, 0.08));
    border: 1px solid rgba(255, 255, 255, 0.35);
    box-shadow: 0 0 22px rgba(255, 255, 255, 0.12);
  }
  .detail h3 {
    margin: 0 0 6px;
    font-size: 14px;
    letter-spacing: 0.8px;
  }
  .detail .dg {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .detail .dg div {
    text-align: center;
  }
  .detail .dg b {
    display: block;
    font-size: 17px;
    font-variant-numeric: tabular-nums;
  }
  .detail .dg span {
    font-size: 9px;
    color: var(--dim);
    letter-spacing: 1px;
    text-transform: uppercase;
  }
  .tbl {
    display: flex;
    flex-direction: column;
    gap: 3px;
    max-height: 330px;
    overflow: auto;
    padding-right: 3px;
  }
  .tbl .th,
  .tbl .row {
    display: grid;
    grid-template-columns: 26px 1fr 58px 62px;
    gap: 8px;
    align-items: center;
    font-size: 12px;
    padding: 3px 6px;
    border-radius: 8px;
  }
  .tbl .th {
    font-size: 9px;
    letter-spacing: 1.2px;
    color: var(--dim);
    text-transform: uppercase;
    position: sticky;
    top: 0;
    background: #07111f;
    z-index: 1;
  }
  .tbl .row {
    cursor: pointer;
    border: 1px solid transparent;
    transition: 0.2s;
  }
  .tbl .row:hover {
    background: rgba(255, 255, 255, 0.07);
  }
  .tbl .row.sel {
    border-color: var(--cy);
    background: rgba(255, 255, 255, 0.1);
  }
  .tbl .row i {
    font-style: normal;
    color: var(--dim);
    font-weight: 700;
  }
  .tbl .bar {
    height: 8px;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.07);
    overflow: hidden;
  }
  .tbl .bar b {
    display: block;
    height: 100%;
    border-radius: 4px;
    transition:
      width 0.8s,
      background 0.6s;
  }
  .tbl em {
    font-style: normal;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
  .tbl .row.mx em:nth-of-type(1) {
    color: #d9a066;
  }
  .tbl .row.mn em:nth-of-type(1) {
    color: #8fb4c9;
  }

  /* ---- Victron rows */
  .vgrid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr);
    gap: 16px;
  }
  .vorb {
    position: relative;
    aspect-ratio: 1;
    max-width: 300px;
    margin: 0 auto;
    width: 100%;
  }
  .vorb svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }
  .vorb .m {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  .vorb .m b {
    font-size: 46px;
    font-weight: 200;
    font-variant-numeric: tabular-nums;
  }
  .vorb .m span {
    font-size: 10px;
    letter-spacing: 2px;
    color: var(--dim);
  }
  .vbox {
    border: 1px solid rgba(96, 165, 250, 0.3);
    border-radius: 14px;
    overflow: hidden;
    background: rgba(13, 27, 43, 0.7);
    margin-bottom: 10px;
  }
  .vbox h4 {
    margin: 0;
    padding: 7px 12px;
    background: linear-gradient(90deg, #2d6aab, #387dc5);
    font-size: 11px;
    letter-spacing: 1.3px;
    text-transform: uppercase;
  }
  .vrow {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    padding: 7px 12px;
    border-top: 1px solid rgba(96, 165, 250, 0.15);
    font-size: 13px;
    cursor: pointer;
  }
  .vrow:first-of-type {
    border-top: none;
  }
  .vrow:hover {
    background: rgba(96, 165, 250, 0.08);
  }
  .vrow span {
    color: #8fa7c0;
  }
  .vrow b {
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .valarm {
    display: none;
    padding: 8px 10px;
    border-radius: 8px;
    background: #4a1713;
    border: 1px solid var(--red);
    color: #ffb3aa;
    font-size: 12px;
  }
  .valarm.show {
    display: block;
  }

  .dash {
    display: grid;
    gap: 14px;
    padding: 14px 18px 18px;
    grid-template-columns: repeat(var(--c4, 4), minmax(0, 1fr));
    align-items: start;
  }
  .pnl {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
    border: 1px solid var(--line);
    border-radius: 18px;
    padding: 12px;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.01));
  }
  .ph {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 11px;
    letter-spacing: 2px;
    color: var(--dim);
    text-transform: uppercase;
  }
  .pnl .kpis {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin: 0;
  }
  .pnl .kpi b {
    font-size: 18px;
  }
  .pnl .pills {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .hdr .seg {
    margin-left: auto;
  }
  @container ec (max-width:1500px) {
    .dash {
      grid-template-columns: repeat(var(--c3, 3), minmax(0, 1fr));
    }
    .pnl.ov {
      grid-column: 1/-1;
    }
    .pnl.ov .kpis {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }
  @container ec (max-width:1000px) {
    .dash {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .pnl.vic {
      grid-column: 1/-1;
    }
  }
  @container ec (max-width:640px) {
    .dash {
      grid-template-columns: 1fr;
    }
    .pnl.ov .kpis {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @container ec (max-width:820px) {
    .bgrid,
    .cgrid,
    .vgrid {
      grid-template-columns: 1fr;
    }
    .kpis {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .sc-scan::after,
    .sun::after,
    .ring,
    .sc-bg::before {
      animation: none;
    }
  }
  /* ---- calm theme: flat surfaces, no glow, fewer boxes */
  ha-card {
    background: #0b1119;
  }
  .hdr {
    background: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  }
  .logo b {
    background: none;
    -webkit-background-clip: initial;
    background-clip: initial;
    color: var(--txt);
    font-size: 18px;
    letter-spacing: 0.3px;
  }
  .logo small {
    display: none;
  }
  .pnl {
    border: none;
    background: rgba(255, 255, 255, 0.028);
    border-radius: 16px;
  }
  .scene {
    border: none;
    background: radial-gradient(70% 60% at 50% 55%, #0f1b2b 0%, #0a121c 72%);
  }
  .sc-scan,
  .sc-bg::before {
    display: none;
  }
  .lbl {
    box-shadow: none;
    background: rgba(10, 18, 30, 0.92);
    border: 1px solid rgba(255, 255, 255, 0.14);
  }
  .lbl::after {
    display: none;
  }
  .lbl.cel.sel {
    border-color: #fff;
    box-shadow: none;
  }
  .lbl.chipc:hover {
    box-shadow: none;
    border-color: #fff;
  }
  .lbl.chipc {
    display: flex;
    align-items: baseline;
    gap: 0.45em;
    padding: 0.18em 0.5em;
  }
  .lbl.chipc span {
    order: -1;
    opacity: 0.6;
    font-size: 0.8em;
  }
  .lbl.chipc b {
    font-size: 1.05em;
  }
  .kpi,
  .tile,
  .pill,
  .sw,
  .tab,
  .ghost,
  .exp {
    border: none;
    background: rgba(255, 255, 255, 0.045);
  }
  .kpi::before {
    display: none;
  }
  .pnl .kpi {
    background: none;
    padding: 2px 4px;
  }
  .pnl .kpis {
    gap: 4px;
  }
  .tab.on,
  .ghost.on {
    background: rgba(255, 255, 255, 0.16);
    color: var(--cy);
    box-shadow: none;
  }
  .chip {
    border-width: 0;
    background: rgba(255, 255, 255, 0.06);
  }
  .hud-info div {
    background: none;
    border: none;
    padding: 0;
    min-width: 0;
  }
  .hud-info b {
    font-size: clamp(18px, 5.6cqw, 38px);
  }
  .facts {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px 22px;
    font-size: 13px;
    color: var(--dim);
  }
  .facts div {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    padding-bottom: 5px;
  }
  .facts b {
    color: var(--txt);
    font-weight: 600;
    text-align: right;
  }
  .facts .tmp {
    grid-column: 1 / -1;
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
  }
  .facts .tmp b {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(54px, 1fr));
    gap: 6px;
    text-align: center;
  }
  .facts .tmp u {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 4px 2px;
    border-radius: 8px;
    background: rgba(127, 127, 127, 0.1);
    font-size: 13px;
    white-space: nowrap;
  }
  .facts .tmp small {
    font-size: 10px;
    font-weight: 400;
    letter-spacing: 0.5px;
    color: var(--dim);
  }
  .facts i {
    font-style: normal;
    color: var(--dim);
    font-weight: 400;
  }
  .cellinfo {
    font-size: 13px;
    color: var(--dim);
    padding: 8px 10px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.04);
  }
  .cellinfo b {
    color: var(--txt);
  }
  .vbox {
    border: none;
    background: none;
    margin-bottom: 4px;
  }
  .vbox h4 {
    background: none;
    padding: 8px 0 4px;
    color: var(--dim);
    font-size: 10px;
    letter-spacing: 2px;
  }
  .vrow {
    border-top: 1px solid rgba(255, 255, 255, 0.05);
    padding: 6px 0;
  }
  .vrow:hover {
    background: none;
  }
  .vorb {
    max-width: 180px;
  }
  .vorb .m b {
    font-size: 32px;
  }
  .mesh.term {
    display: none;
  }
  .big .mesh.term {
    display: inline;
  }
  /* ---- natural theme: take colours from the Home Assistant theme, muted data colours, no glow */
  :host {
    --cy: #8fb4c9;
    --grn: #7fb58e;
    --red: #c9695c;
    --org: #d9a066;
    --gold: #d8b46a;
    --mg: #a99bc4;
    --dim: var(--secondary-text-color, #8b929c);
    --txt: var(--primary-text-color, #dcdfe4);
    --line: var(--divider-color, rgba(255, 255, 255, 0.08));
    --glass: rgba(127, 127, 127, 0.09);
  }
  ha-card {
    background: var(--ha-card-background, var(--card-background-color, #1d1f23));
    border: 1px solid rgba(127, 127, 127, 0.38);
    box-shadow: none;
    border-radius: 18px;
    color: var(--txt);
  }
  .hdr {
    border-bottom: 1px solid var(--line);
    background: none;
  }
  .logo b {
    color: var(--txt);
    background: none;
  }
  .pnl {
    background: rgba(127, 127, 127, 0.07);
    border: none;
  }
  .scene {
    background: rgba(127, 127, 127, 0.06);
    border: none;
  }
  .sc-bg {
    display: none;
  }
  .lbl,
  .lbl.btn,
  .lbl.cel,
  .lbl.chipc {
    background: var(--ha-card-background, var(--card-background-color, #1d1f23));
    color: var(--txt);
    border: 1px solid rgba(127, 127, 127, 0.38);
    box-shadow: none;
  }
  .lbl b {
    color: var(--txt);
  }
  .lbl span {
    color: var(--dim);
  }
  .lbl.btn:hover,
  .lbl.chipc:hover {
    border-color: var(--txt);
    box-shadow: none;
  }
  .lbl.cel.sel {
    border-color: var(--txt);
    border-width: 2px;
  }
  .hud-soc {
    text-shadow: none;
  }
  .hud-info b {
    color: var(--txt);
  }
  .kpi,
  .tile,
  .pill,
  .sw,
  .tab,
  .ghost,
  .exp {
    background: rgba(127, 127, 127, 0.1);
    color: var(--txt);
  }
  .tab,
  .ghost {
    color: var(--dim);
  }
  .tab.on,
  .ghost.on {
    background: rgba(143, 180, 201, 0.22);
    color: var(--txt);
    box-shadow: none;
  }
  .sw.on {
    background: rgba(127, 181, 142, 0.22);
    color: var(--txt);
    border: none;
  }
  .sw.on::before {
    background: var(--grn);
    box-shadow: none;
  }
  .chip {
    background: rgba(127, 127, 127, 0.12);
  }
  .chip.charging {
    color: var(--grn);
  }
  .chip.discharging {
    color: var(--org);
  }
  .chip.idle {
    color: var(--dim);
  }
  .chip.offline {
    color: var(--dim);
  }
  .cellinfo,
  .facts {
    color: var(--dim);
  }
  .cellinfo {
    background: rgba(127, 127, 127, 0.09);
  }
  .facts div {
    border-bottom: 1px solid rgba(127, 127, 127, 0.18);
  }
  .cellinfo b,
  .facts b {
    color: var(--txt);
  }
  .err,
  .valarm {
    background: rgba(201, 105, 92, 0.14);
    border: none;
    color: var(--red);
  }
  .vbox {
    border: none;
  }
  .vbox h4 {
    color: var(--dim);
  }
  .vrow {
    border-top: 1px solid rgba(127, 127, 127, 0.18);
  }
  .vrow span {
    color: var(--dim);
  }
  .vrow b {
    color: var(--txt);
  }
  .ph,
  .hint,
  .meta {
    color: var(--dim);
  }
  /* ---- main screen */
  .hdr {
    padding: 14px 20px;
  }
  .hdr .logo b {
    font-size: 18px;
  }
  ha-card.notitle {
    background: none;
    border: none;
    border-radius: 0;
    overflow: visible;
  }
  ha-card.notitle .main {
    padding: 0;
  }
  .main {
    padding: 6px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .main > [data-k="alerts"]:empty {
    display: none;
  }
  .hero {
    display: flex;
    align-items: center;
    gap: 6px 24px;
    flex-wrap: wrap;
  }
  .hsoc {
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }
  .hsoc b {
    font-size: clamp(58px, 10cqw, 100px);
    font-weight: 300;
  }
  .hsoc span {
    font-size: clamp(22px, 3.4cqw, 38px);
    color: var(--dim);
    margin-left: 4px;
  }
  .htext .h1 {
    font-size: clamp(19px, 2.7cqw, 28px);
    font-weight: 500;
  }
  .htext .h2 {
    color: var(--dim);
    margin-top: 5px;
    font-size: clamp(13px, 1.7cqw, 16px);
  }
  .ebar {
    flex: 1 1 100%;
    height: 8px;
    border-radius: 4px;
    background: rgba(127, 127, 127, 0.2);
    overflow: hidden;
  }
  .ebar i {
    display: block;
    height: 100%;
    width: 0;
    border-radius: 4px;
    background: var(--grn);
    transition:
      width 1s,
      background 0.6s;
  }
  .bcards {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 6px;
  }
  @container ec (min-width:640px) {
    .bcards {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  .bc,
  .vsec {
    box-sizing: border-box;
    font: inherit;
    color: var(--txt);
    background: rgba(127, 127, 127, 0.08);
  }
  .bc {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 16px 18px;
    border-radius: 18px;
    border: 1px solid rgba(127, 127, 127, 0.38);
  }
  .bc-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 17px;
    font-weight: 600;
  }
  .bc-mid {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 12px;
  }
  .bc-soc {
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }
  .bc-soc b {
    font-size: 48px;
    font-weight: 300;
  }
  .bc-soc span {
    font-size: 20px;
    color: var(--dim);
    margin-left: 2px;
  }
  .bc-num {
    text-align: right;
  }
  .bc-num div:first-child {
    font-size: 22px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }
  .bc-sub {
    color: var(--dim);
    font-size: 13px;
    margin-top: 3px;
  }
  .bc-foot {
    font-size: 13px;
    color: var(--dim);
  }
  button.vline {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    padding: 13px 18px;
    border-radius: 14px;
    font-size: 14px;
    color: var(--dim);
  }
  .vline b {
    color: var(--txt);
    font-weight: 600;
  }
  .vline.warn {
    color: var(--red);
  }
  .vline i {
    font-style: normal;
    font-size: 20px;
  }
  .alert {
    padding: 10px 14px;
    border-radius: 12px;
    background: rgba(201, 105, 92, 0.14);
    color: var(--red);
    font-size: 14px;
    margin-bottom: 6px;
  }
  .store {
    display: none;
  }
  .bhead .seg {
    margin-left: auto;
  }
  .bhead {
    flex-wrap: wrap;
  }
  /* ---- cells standing on edge, wired in series; current flows left->right on discharge, right->left on charge */
  .bc-cells {
    display: flex;
    align-items: stretch;
    gap: 6px;
    height: 56px;
    --spd: 2.4s;
  }
  .bc-cells .lead {
    flex: 0 0 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 700;
    color: var(--dim);
  }
  .bc-cells .cl {
    position: relative;
    flex: 1 1 0;
    min-width: 0;
    margin-top: 8px;
    border-radius: 5px;
    background: var(--c, var(--grn));
    transition: background 0.6s;
    overflow: visible;
  }
  .bc-cells .cl::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 5px;
    opacity: 0;
    background: linear-gradient(180deg, transparent 0, rgba(255, 255, 255, 0.34) 50%, transparent 100%);
    background-size: 100% 260%;
  }
  .bc-cells[data-st="charging"] .cl::before {
    opacity: 1;
    animation: sweepUp var(--spd) linear infinite;
  }
  .bc-cells[data-st="discharging"] .cl::before {
    opacity: 1;
    animation: sweepDown var(--spd) linear infinite;
  }
  @keyframes sweepUp {
    from {
      background-position: 0 100%;
    }
    to {
      background-position: 0 0;
    }
  }
  @keyframes sweepDown {
    from {
      background-position: 0 0;
    }
    to {
      background-position: 0 100%;
    }
  }
  .bc-cells .tm {
    position: absolute;
    display: block;
    top: -7px;
    width: 26%;
    height: 7px;
    border-radius: 2px 2px 0 0;
    background: rgba(127, 127, 127, 0.6);
  }
  .bc-cells .tm.l {
    left: 10%;
  }
  .bc-cells .tm.r {
    right: 10%;
  }
  .bc-cells .bar {
    position: absolute;
    display: block;
    top: -6px;
    left: 77%;
    width: calc(46% + 6px);
    height: 3px;
    background: rgba(127, 127, 127, 0.6);
    z-index: 1;
  }
  .bc-cells .bar::after {
    content: "";
    position: absolute;
    top: -1px;
    left: 0;
    width: 7px;
    height: 5px;
    border-radius: 3px;
    background: var(--txt);
    opacity: 0;
  }
  .bc-cells[data-st="discharging"] .bar::after {
    animation: dotR var(--spd) linear infinite;
  }
  .bc-cells[data-st="charging"] .bar::after {
    animation: dotL var(--spd) linear infinite;
  }
  @keyframes dotR {
    0% {
      left: 0;
      opacity: 0;
    }
    15% {
      opacity: 0.9;
    }
    85% {
      opacity: 0.9;
    }
    100% {
      left: calc(100% - 7px);
      opacity: 0;
    }
  }
  @keyframes dotL {
    0% {
      left: calc(100% - 7px);
      opacity: 0;
    }
    15% {
      opacity: 0.9;
    }
    85% {
      opacity: 0.9;
    }
    100% {
      left: 0;
      opacity: 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .bc-cells .cl::before,
    .bc-cells .bar::after {
      animation: none !important;
    }
  }
  /* ---- on-edge EVE cells (SVG) + values under each cell */
  .pk2 {
    position: relative;
    container: pk/inline-size;
    --spd: 2.4s;
    --mxc: #e8a15c;
    --mnc: #b8a4ec;
    box-sizing: border-box;
    padding: 12px 8px;
    border-radius: 12px;
  }
  .pk2 .pk .shd polygon {
    fill: rgba(255, 255, 255, 0.2);
    fill: color-mix(in srgb, var(--primary-text-color, #fff) 22%, transparent);
  }
  .pk {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
  }

  .pk2 .liq {
    transition: transform 1.2s cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  .pk2 .liq rect,
  .pk2 .liq .wave {
    fill: var(--c, #7fb58e);
    fill-opacity: 0.9;
  }
  .pk2 .wave {
    transform-box: fill-box;
    animation: wv 3.6s linear infinite;
  }
  @keyframes wv {
    to {
      transform: translateX(-50%);
    }
  }
  .pk2 .bub {
    fill: #fff;
    opacity: 0;
  }
  .pk2[data-st="charging"] .bub {
    animation: bubUp var(--spd) ease-in infinite;
  }
  .pk2[data-st="discharging"] .bub {
    animation: bubDown var(--spd) ease-in infinite;
  }
  @keyframes bubUp {
    0% {
      transform: translateY(0);
      opacity: 0;
    }
    20% {
      opacity: 0.7;
    }
    100% {
      transform: translateY(-34px);
      opacity: 0;
    }
  }
  @keyframes bubDown {
    0% {
      transform: translateY(-34px);
      opacity: 0;
    }
    20% {
      opacity: 0.6;
    }
    100% {
      transform: translateY(0);
      opacity: 0;
    }
  }
  .pk2 .fl {
    opacity: 0;
  }
  .pk2[data-st="discharging"] .fl {
    opacity: 0.9;
    animation: dashR var(--spd) linear infinite;
  }
  .pk2[data-st="charging"] .fl {
    opacity: 0.9;
    animation: dashL var(--spd) linear infinite;
  }
  @keyframes dashR {
    to {
      stroke-dashoffset: -10;
    }
  }
  @keyframes dashL {
    to {
      stroke-dashoffset: 10;
    }
  }
  .cv {
    display: grid;
    margin: 4px 4.5% 0;
    text-align: center;
  }
  .cv b {
    display: block;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    font-size: clamp(8px, 1.55cqw, 13px);
  }
  .cv span {
    display: block;
    color: var(--dim);
    font-size: clamp(7px, 1.2cqw, 11px);
    margin-top: 1px;
  }
  .cv .mx b {
    color: var(--org);
  }
  .cv .mn b {
    color: var(--cy);
  }
  @container pk (max-width:430px) {
    .cv span {
      display: none;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .pk2 .wave,
    .pk2 .bub,
    .pk2 .fl {
      animation: none !important;
    }
  }
  /* ---- values inside the SVG */
  .pk2 .tv {
    font-size: 18px;
    font-weight: 600;
    fill: var(--txt);
    text-anchor: middle;
    font-variant-numeric: tabular-nums;
  }
  .pk2 .tv.mx {
    fill: var(--mxc);
  }
  .pk2 .tv.mn {
    fill: var(--mnc);
  }
  .pk2 .tr {
    font-size: 13.5px;
    fill: var(--dim);
    text-anchor: middle;
  }
  @container pk (max-width:520px) {
    .pk2 .tr {
      display: none;
    }
  }
  .pk2 .led {
    fill: #1a1d22;
    stroke: #b4bcc7;
    stroke-width: 1.4;
    transition:
      fill 0.4s,
      filter 0.4s;
  }
  .pk2 .led.on {
    fill: #6fe39a;
    stroke: #d8ffe6;
    filter: drop-shadow(0 0 4px #6fe39a);
  }
  .pk2 .led.bal.on {
    fill: #ff6a1f;
    stroke: #ffd2a8;
    filter: drop-shadow(0 0 3px #ff5a14) drop-shadow(0 0 7px rgba(255, 70, 20, 0.7));
    animation: balp 1.1s ease-in-out infinite;
  }
  @keyframes balp {
    50% {
      opacity: 0.35;
    }
  }
  .pk2 .hb {
    stroke: #dfffe9;
    stroke-width: 1.1;
    filter: drop-shadow(0 0 4px #7fb58e);
    animation: hb 1.8s ease-in-out infinite;
  }
  .pk2 .hb.off {
    fill: #c9695c;
    stroke: #ffd9d3;
    filter: drop-shadow(0 0 4px #c9695c);
    animation: none;
  }
  @keyframes hb {
    0%,
    100% {
      opacity: 0.35;
    }
    50% {
      opacity: 1;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .pk2 .led.bal.on,
    .pk2 .hb {
      animation: none !important;
    }
  }
  .cv {
    display: none;
  }
  /* ---- everything in the main card */
  .bc-meta {
    font-size: 12px;
    color: var(--dim);
    margin-top: -8px;
  }
  .pk2 .cell.sel {
    filter: drop-shadow(0 0 3px rgba(143, 180, 201, 0.95)) drop-shadow(0 0 9px rgba(143, 180, 201, 0.6));
  }
  .pk2 .tv.sel {
    fill: #fff;
    text-decoration: underline;
  }
  .vsec {
    border-radius: 18px;
    border: 1px solid rgba(127, 127, 127, 0.38);
    padding: 14px 18px;
  }
  .vsec .vhead {
    font-size: 14px;
    color: var(--dim);
    margin-bottom: 8px;
  }
  .vsec .vhead b {
    color: var(--txt);
    font-weight: 600;
  }
  .vsec.warn .vhead {
    color: var(--red);
  }
  .vsec .vrows {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 0 28px;
  }
  .bc .ctrl {
    margin-top: 2px;
  }
  /* 4 buttons: 4 in a row, then 2 + 2, then one under the other; 3 buttons: 3 in a row, then 2 + the last one full width, then one under the other */
  @container bc (max-width: 520px) {
    .ctrl[style*="--n: 4"] {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @container bc (max-width: 400px) {
    .ctrl[style*="--n: 3"] {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .ctrl[style*="--n: 3"] .sw:last-child {
      grid-column: 1 / -1;
    }
  }
  @container bc (max-width: 250px) {
    .ctrl {
      grid-template-columns: minmax(0, 1fr) !important;
    }
  }
  /* ---- weakest / strongest cell, balancing bolts, inline confirmation */
  .pk2 .mk {
    display: none;
    animation: bob 1.3s ease-in-out infinite;
  }
  .pk2 .mk text {
    font-size: 6.6px;
    font-weight: 700;
    fill: #1c1c1c;
    text-anchor: middle;
  }
  .pk2 .mkw.mx .mk.max {
    display: inline;
  }
  .pk2 .mkw.mn .mk.min {
    display: inline;
  }
  .pk2 .mkw {
    pointer-events: none;
    transition: transform 1.2s cubic-bezier(0.2, 0.8, 0.2, 1);
  }
  .pk2 .mk.max rect,
  .pk2 .mk.max path {
    fill: var(--mxc);
  }
  .pk2 .mk.min rect,
  .pk2 .mk.min path {
    fill: var(--mnc);
  }
  @keyframes bob {
    0%,
    100% {
      translate: 0 0;
    }
    50% {
      translate: 0 -3px;
    }
  }
  @keyframes ringMx {
    0%,
    100% {
      stroke-opacity: 0.25;
    }
    50% {
      stroke-opacity: 1;
    }
  }
  .pk2 .bz {
    display: none;
    fill: #c9b8ee;
    stroke: #fff;
    stroke-width: 0.6;
    stroke-linejoin: round;
  }
  .pk2 .cell.bal .bz {
    display: inline;
    animation: flick 0.9s steps(1) infinite;
  }
  .pk2 .cell.bal rect[rx="2.5"] {
    stroke: var(--mg);
    stroke-width: 2;
    animation: ringBal 1s ease-in-out infinite;
  }
  @keyframes ringBal {
    0%,
    100% {
      stroke-opacity: 0.3;
    }
    50% {
      stroke-opacity: 1;
    }
  }
  @keyframes flick {
    0% {
      opacity: 1;
    }
    12% {
      opacity: 0.2;
    }
    24% {
      opacity: 1;
    }
    38% {
      opacity: 0.35;
    }
    52% {
      opacity: 1;
    }
    70% {
      opacity: 0.15;
    }
    84% {
      opacity: 0.9;
    }
    100% {
      opacity: 1;
    }
  }
  .pk2 .zap {
    pointer-events: none;
    transition: opacity 0.35s ease-out;
  }
  .pk2 .zb {
    fill: none;
    stroke: #a99bc4;
    stroke-width: 5;
    stroke-linejoin: round;
    stroke-linecap: round;
    opacity: 0.28;
    animation: flick 0.7s steps(1) infinite;
  }
  .pk2 .zc {
    fill: none;
    stroke: #fff;
    stroke-width: 1.5;
    stroke-linejoin: round;
    stroke-linecap: round;
    stroke-dasharray: 7 6;
    animation:
      zapRun 0.45s linear infinite,
      flick 0.7s steps(1) infinite;
  }
  @keyframes zapRun {
    to {
      stroke-dashoffset: -13;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .pk2 .mk,
    .pk2 .cell .bz,
    .pk2 .zb,
    .pk2 .zc,
    .pk2 .cell.mx rect,
    .pk2 .cell.mn rect,
    .pk2 .cell.bal rect {
      animation: none !important;
    }
  }
  .confirm {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    width: 100%;
    padding: 9px 11px;
    border-radius: 12px;
    background: rgba(217, 160, 102, 0.15);
  }
  .confirm span {
    flex: 1 1 200px;
    font-size: 13px;
  }
  .confirm b {
    font-weight: 600;
  }
  .confirm button {
    cursor: pointer;
    border: none;
    border-radius: 10px;
    padding: 8px 14px;
    font: inherit;
    font-size: 13px;
    font-weight: 600;
    color: var(--txt);
    background: rgba(127, 127, 127, 0.22);
  }
  .confirm .yes {
    background: var(--org);
    color: #1c1c1c;
  }
  /* ---- the four numbers that matter + electrons */
  .bc {
    container: bc/inline-size;
  }
  .bgs {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
  }
  .bg {
    border-radius: 12px;
    background: rgba(127, 127, 127, 0.07);
    padding: 10px 12px;
    min-width: 0;
  }
  .bg .l {
    display: block;
    font-size: 11px;
    letter-spacing: 1.2px;
    color: var(--dim);
    text-transform: uppercase;
  }
  .bg b {
    display: block;
    margin-top: 2px;
    font-size: clamp(26px, 5.4cqw, 44px);
    font-weight: 400;
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .bg b small {
    font-size: 0.42em;
    color: var(--dim);
    margin-left: 3px;
    font-weight: 400;
  }
  .bg i {
    display: block;
    font-style: normal;
    font-size: 12px;
    color: var(--dim);
    margin-top: 2px;
    white-space: nowrap;
  }
  .pk2 .ov {
    position: absolute;
    inset: 12px 8px;
    pointer-events: none;
  }
  .ov > * {
    pointer-events: auto;
  }
  .ov .hd2 {
    position: absolute;
    left: 4px;
    top: 0.4cqw;
    display: flex;
    align-items: center;
    gap: 8px;
    max-width: 60%;
    line-height: 1.2; /* the space above the screen is small; the line height of the page would make the badge reach it */
  }
  .ov .hd2 .chip {
    padding: 2px 9px;
  }
  .ov .pksel option {
    background: var(--card-background-color, #1c1c1c);
    color: var(--primary-text-color, #e1e1e1);
  }
  .ov .pkname {
    font-size: clamp(13px, 1.9cqw, 19px);
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .ov .pksel {
    color-scheme: dark light;
    background: rgba(127, 127, 127, 0.18);
    color: var(--txt);
    border: 1px solid var(--line);
    border-radius: 999px;
    padding: 5px 12px;
    font: inherit;
    font-size: clamp(12px, 1.6cqw, 15px);
    max-width: 100%;
  }
  .ov .bgs {
    position: absolute;
    left: 0.3%;
    top: 46.5%;
    width: 21.4%;
    height: 52.5%;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: repeat(4, 1fr);
    gap: 0.8cqw;
  }
  .ov .bg {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.6cqw;
    padding: 0 1cqw;
    border-radius: 1.2cqw;
  }
  .ov .bg .l {
    font-size: clamp(9px, 1.1cqw, 12px);
    letter-spacing: 0.8px;
  }
  .ov .bg b {
    margin: 0;
    font-size: clamp(15px, 2.5cqw, 30px);
    text-align: right;
  }
  .ov .bg i {
    display: none;
  }
  @container pkw (max-width:699px) {
    .pk2 {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .pk2 .ov {
      display: contents;
    }
    .ov .hd2 {
      position: static;
      order: -1;
      margin: 0 34px 0 4px;
      max-width: 100%;
    }
    .ov .pkname {
      font-size: 14px;
    }
    .ov .bgs {
      position: static;
      width: auto;
      height: auto;
      grid-template-rows: none;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }
    .ov .bg {
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
      padding: 8px 10px;
      border-radius: 12px;
    }
    .ov .bg .l {
      font-size: 10px;
    }
    .ov .bg b {
      font-size: clamp(18px, 6cqw, 26px);
      text-align: left;
    }
    .ov .bg i {
      display: block;
    }
  }
  .pk2 .fl,
  .pk2[data-st] .fl {
    opacity: 0 !important;
    animation: none !important;
  }
  :host {
    overflow-anchor: none;
  }
  @container bc (max-width:420px) {
    .facts {
      grid-template-columns: 1fr;
    }
    .cellinfo {
      font-size: 12px;
    }
  }
  .pk2 .el circle {
    fill: #d3ecff;
    stroke: #7fb6e8;
    stroke-width: 0.5;
    pointer-events: none;
  }
  .facts u {
    text-decoration: none;
  }
  .facts u[data-m]:hover {
    text-decoration: underline;
  }
  [data-m] {
    cursor: pointer;
  }
  .bg[data-m]:hover,
  .facts > div[data-m]:hover,
  .hsoc[data-m]:hover,
  .h1[data-m]:hover {
    filter: brightness(1.3);
  }
  .pk2 .dsp {
    cursor: pointer;
  }
  .pk2 .dsp .pwr {
    cursor: pointer;
  }
  .pk2 .dsp .lr1 {
    stroke: #ffc36a;
  }
  .pk2 .dsp.off .pwr .cp,
  .pk2 .dsp.pwroff .pwr .cp {
    opacity: 0;
  }
  .pk2 .dsp .lr2 {
    stroke: #ff2a18;
  }
  .pk2 .dsp:not(.off):not(.pwroff) .pwr .lr1,
  .pk2 .dsp:not(.off):not(.pwroff) .pwr .lr2 {
    filter: drop-shadow(0 0 1.6px #ff5a30) drop-shadow(0 0 4px rgba(255, 60, 25, 0.8));
  }
  .pk2 .dsp.off .pwr .lr1,
  .pk2 .dsp.pwroff .pwr .lr1 {
    stroke: #3a2a22;
  }
  .pk2 .dsp.off .pwr .lr2,
  .pk2 .dsp.pwroff .pwr .lr2 {
    stroke: #3a0d0a;
  }
  .pk2 .dsp:not(.off):not(.pwroff) .pwr {
    filter: drop-shadow(0 0 4px rgba(255, 50, 30, 0.35));
  }
  .pk2 .chv {
    fill: none;
    stroke: #2f9bff;
    stroke-width: 3.2;
    stroke-linecap: round;
    stroke-linejoin: round;
    opacity: 0.14;
  }
  .pk2 .chv0 {
    animation: chv0 1.2s linear infinite;
  }
  .pk2 .chv1 {
    animation: chv1 1.2s linear infinite;
  }
  .pk2 .chv2 {
    animation: chv2 1.2s linear infinite;
  }
  .pk2 .chv3 {
    animation: chv3 1.2s linear infinite;
  }
  @keyframes chv0 {
    0%,
    83.32% {
      opacity: 1;
    }
    83.33%,
    100% {
      opacity: 0.14;
    }
  }
  @keyframes chv1 {
    0%,
    16.66% {
      opacity: 0.14;
    }
    16.67%,
    83.32% {
      opacity: 1;
    }
    83.33%,
    100% {
      opacity: 0.14;
    }
  }
  @keyframes chv2 {
    0%,
    33.32% {
      opacity: 0.14;
    }
    33.33%,
    83.32% {
      opacity: 1;
    }
    83.33%,
    100% {
      opacity: 0.14;
    }
  }
  @keyframes chv3 {
    0%,
    49.99% {
      opacity: 0.14;
    }
    50%,
    83.32% {
      opacity: 1;
    }
    83.33%,
    100% {
      opacity: 0.14;
    }
  }
  .pk2 .dsp .gl {
    pointer-events: none;
  }
  :host(.screenview) ha-card {
    background: none;
    border: 0;
    box-shadow: none;
    padding: 0;
    overflow: visible;
  }
  .scronly {
    /* the screens follow the width of the card (so of the dashboard section): one column in a narrow section, two in a
       double one, three in a triple one, as many as there are batteries in a full-width one */
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
    gap: 12px;
    align-items: start;
  }
  .scrnote {
    display: none;
    grid-column: 1 / -1;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    padding: 8px 12px;
    border-radius: 10px;
    border: 1px solid rgba(255, 179, 71, 0.5);
    background: rgba(255, 179, 71, 0.08);
    color: var(--txt);
    font-size: 13px;
  }
  .scrnote.on {
    display: flex;
  }
  .scrnote button {
    background: #1f4d35;
    color: #e6ffee;
    border: 1px solid #5cf08a;
    border-radius: 8px;
    padding: 4px 12px;
    font: inherit;
    font-weight: 600;
    cursor: pointer;
  }
  .scrnote button:disabled {
    opacity: 0.5;
  }
  .scrnote .stgm.err {
    color: #ff8a7a;
  }
  .scrnote .stgm.ok {
    color: #5cf08a;
  }
  .scrbox {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .pk2 .dsp.nopacks .tab[data-tab="packs"] {
    opacity: 0.3;
    pointer-events: none;
  }
  .pk2 .dsp.nopacks [data-go="packs"] {
    pointer-events: none;
  }
  .pk2 .dsp.nopacks .pg-cells g[data-go="packs"] {
    display: none;
  }
  .scrbox .scrmini {
    position: relative;
    width: 100%;
    background: none;
    border: 0;
    padding: 0;
    container-type: normal;
  }
  .scrbox .scrsel {
    margin: 0 0 8px;
    width: 100%;
    padding: 8px 10px;
    border-radius: 10px;
    border: 1px solid var(--line);
    background: var(--glass);
    color: var(--txt);
    font: inherit;
  }
  :host(.btnmain) .pk2 .dsp[data-pg="cells"] .pwr,
  :host(.btnmain) .pk2 .dsp[data-pg="packs"] .pwr,
  :host(.btnmain) .pk2 .dsp[data-pg="settings"] .pwr {
    display: none;
  }
  .dpopbk {
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: rgba(0, 0, 0, 0.78);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    box-sizing: border-box;
  }
  .dpopbk .dp {
    /* never wider than what fits in the height too (a phone in landscape): the screen is 610 x 423 */
    width: min(94vw, 980px, calc((100vh - 32px) * 1.44));
    width: min(94vw, 980px, calc((100dvh - 32px) * 1.44));
    background: none;
    border: 0;
    padding: 0;
    container-type: normal;
  }
  /* screen version 2 (narrow frame): 526 x 355 */
  .dpopbk .dp.slim {
    width: min(94vw, 980px, calc((100vh - 32px) * 1.482));
    width: min(94vw, 980px, calc((100dvh - 32px) * 1.482));
  }
  .dpsvg {
    width: 100%;
    height: auto;
    display: block;
    filter: drop-shadow(0 12px 40px rgba(0, 0, 0, 0.7));
  }
  .dpsvg .gl {
    opacity: 0.45;
  }
  :host(.nores) .pk2 .tr {
    display: none !important;
  }
  :host(.noglare) .gl {
    display: none;
  }
  .dpsvg .dsp > rect:first-of-type {
    fill: #000;
    stroke: #3a3f46;
    stroke-width: 1.1;
  }
  :host(.lite) .pk2 .wave {
    animation: none;
  }
  :host(.lite) .pk2 .bub {
    display: none;
  }
  :host(.lite) .pk2 .mk {
    animation: none;
  }
  :host(.lite) .pk2 .shd {
    filter: none;
  }
  :host(.lite) .pk2 .dsp .pwr,
  :host(.lite) .pk2 .dsp .pwr .lr1,
  :host(.lite) .pk2 .dsp .pwr .lr2,
  :host(.lite) .pk2 .led.on,
  :host(.lite) .pk2 .led.bal.on {
    filter: none !important;
  }
  :host(.offscreen) * {
    animation-play-state: paused !important;
  }
  .pk2 {
    contain: layout style;
  }
  .chip.balancing {
    background: rgba(183, 132, 255, 0.2);
    color: #c9b3ff;
  }
  .pkw {
    position: relative;
    container: pkw/inline-size;
  }
  .packs {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    margin: 6px 0 2px;
  }
  .packs:empty {
    display: none;
  }
  .pkchip {
    cursor: pointer;
    border: 1px solid var(--line);
    background: rgba(127, 127, 127, 0.12);
    color: var(--dim);
    border-radius: 999px;
    padding: 4px 12px;
    font: inherit;
    font-size: 12px;
  }
  .pkchip.on {
    background: rgba(143, 180, 201, 0.28);
    color: var(--txt);
    border-color: rgba(143, 180, 201, 0.6);
  }
  .zoom {
    position: absolute;
    top: -10px; /* in the corner of the card, not of the picture */
    right: -10px;
    z-index: 2;
    width: 28px;
    height: 28px;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: rgba(127, 127, 127, 0.18);
    color: var(--dim);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  /* zoom button on the left (option zoom_button): the name and the badge of the battery move aside for it */
  :host(.zoomleft) .zoom {
    right: auto;
    left: -10px;
  }
  :host(.zoomleft) .pkw .ov .hd2 {
    left: 24px;
  }
  @container pkw (max-width:699px) {
    :host(.zoomleft) .pkw .ov .hd2 {
      margin: 0 4px 0 24px;
    }
  }
  .zoom:hover {
    background: rgba(127, 127, 127, 0.32);
    color: var(--txt);
  }
  .ppopbk {
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: rgba(0, 0, 0, 0.78);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
    box-sizing: border-box;
  }
  .ppopbk .pp {
    width: min(96vw, calc((100vh - 48px) * 1.85));
    width: min(96vw, calc((100dvh - 48px) * 1.85));
  }
  .ppopbk .pk2 {
    width: 100%;
    background: var(--card-background-color, #1c1c1c);
  }
  /* a phone held upright: the popup counts as a narrow card, so it gets the same stacked layout (name, battery, numbers under it) */
  @media (orientation: portrait) {
    .ppopbk .pp {
      container: pkw/inline-size;
      width: min(96vw, calc((100dvh - 48px) * 0.8));
    }
  }
  /* a phone held sideways: the wide layout, with the texts scaling with the picture (their minimum sizes are too big for it) */
  @media (orientation: landscape) {
    /* the cell resistances, hidden on a narrow card, have room here */
    .ppopbk .pk2 .tr {
      display: inline;
    }
    @container pk (max-width: 699px) {
      .ppopbk .ov .pkname {
        font-size: 2.6cqw;
      }
      .ppopbk .ov .hd2 .chip,
      .ppopbk .ov .pksel {
        font-size: 2cqw;
        padding: 0.2cqw 1.2cqw;
      }
      .ppopbk .ov .bg .l {
        font-size: 1.5cqw;
        letter-spacing: 0;
      }
      .ppopbk .ov .bg b {
        font-size: 3cqw;
      }
    }
  }
  .dpopbk .dp {
    position: relative;
  }
  .lmenu {
    position: absolute;
    left: 61%;
    top: 27%;
    z-index: 5;
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 6px;
    background: #0c0e11;
    border: 1px solid #3a3f46;
    border-radius: 10px;
    min-width: 150px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.6);
  }
  .lmenu button {
    background: none;
    border: 0;
    color: #e6ece8;
    font: inherit;
    font-size: 14px;
    text-align: left;
    padding: 7px 10px;
    border-radius: 7px;
    cursor: pointer;
  }
  .lmenu button:hover {
    background: rgba(255, 255, 255, 0.1);
  }
  .lmenu button.on {
    background: rgba(143, 180, 201, 0.28);
  }
  .dpx {
    position: absolute;
    top: 14px;
    right: 14px;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.3);
    background: rgba(255, 255, 255, 0.1);
    color: #fff;
    font-size: 18px;
    cursor: pointer;
  }
  .pk2 .sgt {
    display: none;
  }
  .pk2 .dsp.act:not(.off) .batg {
    animation: bfl 1s steps(1, end) infinite;
  }
  @keyframes bfl {
    0% {
      opacity: 1;
    }
    50% {
      opacity: 0.12;
    }
  }
  .balline,
  .baltail,
  .balhead {
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.35s;
  }
  .balline.on {
    opacity: 0.3;
  }
  .baltail.on {
    opacity: 0.5;
    stroke-dasharray: 40 300;
    animation: balsnake-t 1s linear infinite;
  }
  .balhead.on {
    opacity: 1;
    stroke-dasharray: 12 300;
    animation: balsnake-h 1s linear infinite;
  }
  .balline.pos,
  .baltail.pos,
  .balhead.pos {
    stroke: #ff5a4d;
  }
  .balline.neg,
  .baltail.neg,
  .balhead.neg {
    stroke: #4da3ff;
  }
  .balline.unk,
  .baltail.unk,
  .balhead.unk {
    stroke: #5cf08a;
  }
  @keyframes balsnake-t {
    from {
      stroke-dashoffset: 40;
    }
    to {
      stroke-dashoffset: -100;
    }
  }
  @keyframes balsnake-h {
    from {
      stroke-dashoffset: 12;
    }
    to {
      stroke-dashoffset: -128;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .baltail.on,
    .balhead.on {
      animation: none;
      stroke-dasharray: none;
    }
  }
  .pk2 .dsp.off .dsc {
    display: none;
  }
  .pk2 .dsp .pg {
    display: none;
  }
  .pk2 .dsp:not([data-pg]) .pg-group,
  .pk2 .dsp[data-pg="group"] .pg-group,
  .pk2 .dsp[data-pg="packs"] .pg-packs,
  .pk2 .dsp[data-pg="cells"] .pg-cells,
  .pk2 .dsp[data-pg="settings"] .pg-settings {
    display: inline;
  }
  .pk2 .dsp .stg {
    display: grid;
    gap: 4px;
    font-family: Roboto, Arial, sans-serif;
    font-size: 12px;
    color: #e6ece8;
    padding: 2px 6px;
  }
  .pk2 .dsp .stg label {
    display: grid;
    grid-template-columns: 150px 1fr;
    align-items: center;
    gap: 8px;
  }
  .pk2 .dsp .stg label.stgc {
    grid-template-columns: 18px 1fr;
  }
  .pk2 .dsp .stg select,
  .pk2 .dsp .stg input[type="text"] {
    background: #0b1420;
    color: #e6ece8;
    border: 1px solid #5a6672;
    border-radius: 5px;
    padding: 3px 6px;
    font: inherit;
    min-width: 0;
  }
  .pk2 .dsp .stg input[type="checkbox"] {
    width: 14px;
    height: 14px;
    accent-color: #5cf08a;
  }
  .pk2 .dsp .stg .stgb {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 2px;
  }
  .pk2 .dsp .stg button {
    background: #1f4d35;
    color: #e6ffee;
    border: 1px solid #5cf08a;
    border-radius: 6px;
    padding: 4px 12px;
    font: inherit;
    font-weight: 700;
    cursor: pointer;
  }
  .pk2 .dsp .stg button.confirm {
    background: #7a3a14;
    border-color: #ffb347;
    color: #fff;
  }
  .pk2 .dsp .stg .stgm {
    font-size: 11px;
    color: #9fb3c8;
  }
  .pk2 .dsp .stg .stgm.err {
    color: #ff8a7a;
  }
  .pk2 .dsp .stg .stgm.ok {
    color: #5cf08a;
  }
  .dpopbk [data-go] {
    cursor: pointer;
  }
`;

  // src/util.js
  var clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  var UNIT_SCALE = { mV: 1e-3, kV: 1e3, mA: 1e-3, kA: 1e3, mW: 1e-3, kW: 1e3, MW: 1e6, mAh: 1e-3 };
  var num = (s) => {
    if (!s) return NaN;
    const v = parseFloat(s.state);
    if (isNaN(v)) return NaN;
    const k = UNIT_SCALE[s.attributes && s.attributes.unit_of_measurement];
    return k ? v * k : v;
  };
  var fmt = (v, d = 1) => isNaN(v) ? "\u2013" : v.toFixed(d);
  var fmtW = (w) => isNaN(w) ? "\u2013" : Math.abs(w) >= 1e3 ? (w / 1e3).toFixed(2) + " kW" : Math.round(w) + " W";
  var socColor = (s) => isNaN(s) ? "#8899aa" : s < 15 ? "#c9695c" : s < 30 ? "#d9a066" : s < 50 ? "#d8b46a" : "#7fb58e";
  var html = (s) => {
    const t = document.createElement("template");
    t.innerHTML = s.trim();
    return t.content.firstChild;
  };
  function grpOrder(bs, mi) {
    return [
      mi,
      ...bs.map((_, i) => i).filter((i) => i !== mi).sort((a, b) => (bs[a].slave || 999) - (bs[b].slave || 999) || a - b)
    ];
  }
  var measure = null;
  var fitLabel = (el) => {
    const mw = +el.getAttribute("data-mw");
    if (!mw) return;
    const fs = +el.getAttribute("data-fs") || 12;
    measure = measure || document.createElement("canvas").getContext("2d");
    measure.font = `${fs}px Roboto, Arial, sans-serif`;
    const w = measure.measureText(el.textContent).width;
    el.setAttribute("font-size", w > mw ? Math.max(fs * 0.6, fs * mw / w).toFixed(2) : String(fs));
  };
  var canon = (o) => JSON.stringify(
    o,
    (k, v) => v && typeof v === "object" && !Array.isArray(v) ? Object.fromEntries(
      Object.keys(v).sort().map((x) => [x, v[x]])
    ) : v
  );

  // src/victron.js
  var VIC_TILES = [
    {
      k: "soc",
      g: "bat",
      f: (r) => Math.round(+r) + " %",
      re: /battery.*battery_soc/,
      c: (r) => socColor(+r)
    },
    {
      k: "voltage",
      g: "bat",
      f: (r) => (+r).toFixed(2) + " V",
      re: /battery.*battery_voltage/
    },
    {
      k: "current",
      g: "bat",
      f: (r) => (+r).toFixed(1) + " A",
      re: /battery.*battery_current/,
      c: (r) => +r > 0.3 ? "#7fb58e" : +r < -0.3 ? "#d9a066" : ""
    },
    {
      k: "power",
      g: "bat",
      f: (r) => Math.round(+r) + " W",
      re: /battery.*battery_power/,
      c: (r) => +r > 0 ? "#7fb58e" : +r < 0 ? "#d9a066" : ""
    },
    {
      k: "time_to_go",
      g: "bat",
      f: (r) => hms(r),
      re: /time_to_go/
    },
    {
      k: "battery_state",
      g: "bat",
      f: (r) => title(r),
      re: /dc_battery_state/,
      c: (r) => ({ charging: "#7fb58e", discharging: "#c9695c" })[String(r).toLowerCase()] || ""
    },
    {
      k: "multiplus_voltage",
      g: "inv",
      f: (r) => (+r).toFixed(2) + " V",
      re: /multiplus.*dc_voltage/
    },
    {
      k: "inverter_state",
      g: "inv",
      f: (r) => title(r),
      re: /vebus.*inverter_state/,
      c: (r) => {
        r = String(r).toLowerCase();
        return /bulk/.test(r) ? "#4f9dff" : /absorp/.test(r) ? "#d9a066" : /float/.test(r) ? "#7fb58e" : /overload|low batt|temp/.test(r) ? "#c9695c" : /invert/.test(r) ? "#d8b46a" : "";
      }
    },
    {
      k: "system_state",
      g: "inv",
      f: (r) => title(r),
      re: /system_state/
    },
    {
      k: "dc_temp",
      g: "inv",
      f: (r) => (+r).toFixed(1) + " \xB0C",
      re: /dc_temperature/
    },
    {
      k: "consumed_ah",
      g: "hist",
      f: (r) => Math.abs(Math.round(+r)) + " Ah",
      re: /cumulative_ah_drawn/
    },
    {
      k: "consumed_amphours",
      g: "hist",
      f: (r) => Math.abs(+r).toFixed(1) + " Ah",
      re: /consumed_amphours/
    },
    {
      k: "cycles",
      g: "hist",
      f: (r) => r,
      re: /total_charge_cycles/
    },
    {
      k: "last_full_charge",
      g: "hist",
      f: (r) => hms(r),
      re: /time_since_last_full_charge/
    }
  ];
  var VIC_EXTRA = [
    {
      k: "alarm_low_battery",
      re: /alarm_low_battery/
    }
  ];
  function hms(raw) {
    const s = parseInt(raw);
    if (isNaN(s)) return "N/A";
    const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
    return `${d ? d + "d " : ""}${h || d ? h + "h " : ""}${m}m`;
  }
  function title(r) {
    return String(r).replace(/\b\w/g, (c) => c.toUpperCase());
  }
  function discoverBatteries(hass) {
    const out = [];
    Object.keys(hass.states).forEach((id) => {
      const m = id.match(/^sensor\.(.+)_cell_voltage_1$/);
      if (!m) return;
      const fn = (hass.states[id].attributes || {}).friendly_name || "";
      out.push({ name: fn.replace(/\s*cell voltage 1$/i, "").trim() || m[1], entity_base: m[1] });
    });
    Object.keys(hass.states).forEach((id) => {
      const m = id.match(/^sensor\.(.+)_cell_1_volt$/);
      if (!m || out.some((x) => x.entity_base === m[1])) return;
      const fn = (hass.states[id].attributes || {}).friendly_name || "";
      out.push({ name: fn.replace(/\s*cell_1_volt$/i, "").trim() || m[1], entity_base: m[1], integration: "jkbms-rs485" });
    });
    return out.sort((a, b) => a.entity_base.localeCompare(b.entity_base));
  }
  function discoverVictron(hass) {
    const ids = Object.keys(hass.states).filter((i) => i.startsWith("sensor.")), out = {};
    [...VIC_EXTRA, ...VIC_TILES].forEach((t) => {
      out[t.k] = ids.find((i) => t.re.test(i) && /victron|smartshunt|multiplus|gx_device|vebus/.test(i)) || "";
    });
    return out;
  }

  // src/card.js
  var setH = (el, h) => {
    if (el._h !== h) {
      el._h = h;
      el.innerHTML = h;
    }
  };
  var fmtRb = (b, r) => isNaN(r) ? "\u2013" : b.resUnit === "\u03A9" || !b.resUnit ? r < 0.1 ? (r * 1e3).toFixed(0) + " m\u03A9" : r.toFixed(3) + " \u03A9" : r.toFixed(/^m/i.test(b.resUnit) ? 0 : 2) + " " + b.resUnit;
  var JkBatteryCard = class extends HTMLElement {
    static getStubConfig(hass) {
      const bats = hass ? discoverBatteries(hass) : [];
      return {
        batteries: bats.length ? bats : [
          { name: "Battery 1", entity_base: "jk_bms_bms0" },
          { name: "Battery 2", entity_base: "jk_bms_bms1" }
        ],
        victron: hass ? discoverVictron(hass) : {}
      };
    }
    static getConfigElement() {
      return document.createElement("jk-bms-battery-card-editor");
    }
    getCardSize() {
      return 12;
    }
    getGridOptions() {
      return { columns: "full", min_columns: 6 };
    }
    setConfig(config) {
      const key = JSON.stringify(config);
      if (this._built && key === this._cfgKey) return;
      this._cfgKey = key;
      if (this._built) this.style.minHeight = this.offsetHeight + "px";
      this._raw = JSON.parse(JSON.stringify(config));
      this._cfg = { cells: 16, temps: 4, batteries: [], victron: {}, ...config };
      this._lang = null;
      this._setLang(this._wantLang(this._hass));
      this._metric = "v";
      this._data = null;
      this._build();
    }
    set hass(h) {
      this._hass = h;
      if (ST.editing > 0 && this._shown || this._pvw || this._hidden()) return;
      const nl = this._wantLang(h);
      if (nl !== this._lang) {
        this._setLang(nl);
        if (this._built) {
          this._build();
          return;
        }
      }
      if (!this._built) return;
      const now = performance.now(), gap = this.classList.contains("lite") ? 1500 : 900;
      if (now - (this._lastU || 0) > gap) {
        this._lastU = now;
        clearTimeout(this._tm);
        this._tm = null;
        this._update();
      } else if (!this._tm)
        this._tm = setTimeout(() => {
          this._tm = null;
          this._lastU = performance.now();
          this._update();
        }, gap);
    }
    connectedCallback() {
      CARDS.add(this);
      if (typeof IntersectionObserver === "function" && !this._io) {
        this._io = new IntersectionObserver((es) => {
          const v = es[es.length - 1].isIntersecting;
          if (v !== this._vis) {
            this._vis = v;
            this._visSync();
          }
        });
        this._io.observe(this);
      }
      if (inPreview(this) && !this._pvw) {
        this._pvw = true;
        this._built = false;
        this._pvwShow();
      }
      this._conn = true;
    }
    _pvwShow() {
      ST.lang = this._lang || ST.lang;
      const root = this.shadowRoot || this.attachShadow({ mode: "open" });
      root.innerHTML = `<style>.pv{padding:16px;color:var(--secondary-text-color,#9b9b9b);font-size:13px}.pv b{display:block;color:var(--primary-text-color,#e1e1e1);font-size:16px;margin-bottom:4px}</style><ha-card>
      <div class="pv"><b>${this._cfg && this._cfg.title || tt("title_default")}</b>${tt("preview_off")}</div></ha-card>`;
    }
    // out of view, unless an enlarged view (pack or screen) is open: that one covers the page while the card's own place in the page can
    // be anywhere (a rotated screen moves it out of view), so it keeps updating
    _hidden() {
      return this._vis === false && !this._pp && !this._pop;
    }
    _visSync() {
      this.classList.toggle("offscreen", this._hidden());
      if (!this._hidden()) this._wake();
    }
    _wake() {
      if (this._built && this._hass) this._update();
      if (this._built && this._shown) {
        this._zapKick();
        this._elKick();
        this._ringTick();
      }
    }
    disconnectedCallback() {
      CARDS.delete(this);
      if (this._io) {
        this._io.disconnect();
        this._io = null;
      }
      this._vis = void 0;
      this._conn = false;
      clearTimeout(this._rgT);
      this._rgT = null;
      clearTimeout(this._tm);
      clearTimeout(this._zapT);
      this._zapT = null;
      cancelAnimationFrame(this._elT);
      this._elT = null;
    }
    _id(b, key, domain = "sensor") {
      return b.entities && b.entities[key] || stdId(b, key, domain);
    }
    _set2(el, t) {
      if (el && el.textContent !== t) el.textContent = t;
    }
    _isLite() {
      const p = this._cfg && this._cfg.performance;
      if (p === "lite") return true;
      if (p === "full") return false;
      const nv = typeof navigator !== "undefined" ? navigator : {}, mm = (q) => typeof matchMedia === "function" && matchMedia(q).matches;
      return !!(nv.deviceMemory && nv.deviceMemory <= 4 || nv.hardwareConcurrency && nv.hardwareConcurrency <= 4 || mm("(pointer: coarse)") || mm("(prefers-reduced-motion: reduce)"));
    }
    _wantLang(h) {
      if (this._langOverride === void 0) {
        try {
          this._langOverride = localStorage.getItem("jk-bms-lang") || null;
        } catch (e) {
          this._langOverride = null;
        }
      }
      return this._langOverride || pickLang(this._cfg && this._cfg.language, h && h.language);
    }
    async _langMenu(bk) {
      const old = bk.querySelector(".lmenu");
      if (old) {
        old.remove();
        return;
      }
      const list = await loadLangList(), m = document.createElement("div");
      m.className = "lmenu";
      m.innerHTML = [["auto", tt("lang_auto")], ...Object.entries(list)].map(
        ([c, n]) => `<button data-lc="${c}" class="${(c === "auto" ? !this._langOverride : this._langOverride === c) ? "on" : ""}">${n}</button>`
      ).join("");
      m.onclick = (e) => {
        const b = e.target.closest("[data-lc]");
        if (b) this._pickLang(b.dataset.lc);
      };
      const host = bk.querySelector(".dp") || (bk.classList.contains("scrmini") ? bk : null);
      if (host) host.appendChild(m);
    }
    // screen version 2: the display with the narrow frame
    _slim() {
      return this._cfg.screen_version === 2;
    }
    _rebuild() {
      const pi = this._pop ? this._pop.i : -1;
      this._build();
      if (pi >= 0)
        setTimeout(() => {
          const st = this.shadowRoot && this.shadowRoot.querySelectorAll(".pkw .pk2")[pi];
          if (st && !this._pop) this._openDisp(pi, st);
        }, 150);
    }
    _pickLang(code) {
      this._langOverride = code === "auto" ? null : code;
      try {
        if (code === "auto") localStorage.removeItem("jk-bms-lang");
        else localStorage.setItem("jk-bms-lang", code);
      } catch (e) {
      }
      this._setLang(this._wantLang(this._hass));
      this._applyLang();
    }
    _applyLang() {
      if (!this._built) return;
      if (this._pop) {
        this._retranslate();
        this._langDirty = true;
        this._dsig = null;
        const lm = this._pop.el && this._pop.el.querySelector(".lmenu");
        if (lm) lm.remove();
        if (this._hass) {
          this._shown = false;
          this._update();
        }
      } else this._build();
    }
    _retranslate() {
      this.shadowRoot.querySelectorAll("[data-tr]").forEach((el) => {
        const [k, suf] = el.getAttribute("data-tr").split("|");
        const t = tt(k) + (suf || "");
        if (el.textContent !== t) el.textContent = t;
        fitLabel(el);
      });
    }
    _afterClose() {
      this._visSync();
      if (this._langDirty && this._built) {
        this._langDirty = false;
        this._build();
      }
    }
    _setLang(nl) {
      this._lang = nl;
      ST.lang = nl;
      if (nl !== "en" && !I18N[nl])
        loadLang(nl, this._cfg && this._cfg.translations_path).then((ok) => {
          if (ok && this._lang === nl && this._built) {
            ST.lang = nl;
            this._applyLang();
          }
        });
    }
    _more(id) {
      if (id)
        this.dispatchEvent(
          new CustomEvent("hass-more-info", { detail: { entityId: id }, bubbles: true, composed: true })
        );
    }
    _hasVictron() {
      return Object.values(this._cfg.victron || {}).some(Boolean);
    }
    /* ------------------------------------------------------------ DOM: one calm screen with all the general data */
    _build() {
      if (this._pvw) {
        this._pvwShow();
        return;
      }
      this._shown = false;
      const c = this._cfg, root = this.shadowRoot || this.attachShadow({ mode: "open" }), vic = this._hasVictron();
      this._closeDisp();
      this._closePack(true);
      this.classList.toggle("noglare", c.glare === false);
      this.classList.toggle("nores", c.cell_resistance === false);
      this.classList.toggle("zoomleft", c.zoom_button === "left");
      this.classList.toggle("btnmain", c.button_all_pages === false);
      this.classList.toggle("lite", this._isLite());
      this._dsig = null;
      clearTimeout(this._tm);
      this._selB = c.batteries.map(() => -1);
      this._sel = 0;
      this._wireSettings(root);
      this._screenView = c.view === "screen";
      root.host.classList.toggle("screenview", this._screenView);
      if (this._screenView) {
        this._buildScreens(root);
        return;
      }
      const card = (b) => `<div class="bc">
    <div class="pkw">
      <div class="pk2" data-k="bccells">
      </div><button class="zoom" title="${tt("zoom")}">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
          <circle cx="10.5" cy="10.5" r="6.5"/>
          <path d="M15.5 15.5 21 21"/>
        </svg>
      </button>
    </div>
    <div class="facts" data-k="facts">
    </div>
    <div class="facts tmpw" data-k="tmpw"></div>
    <div class="ctrl" data-k="ctrl"></div><div class="err" data-k="err"></div><div class="bc-foot" data-k="bcfoot">\u2013</div></div>`;
      root.innerHTML = `<style>${CSS}</style><ha-card class="${c.title ? "" : "notitle"}">
    ${c.title ? `<div class="hdr"><div class="logo"><b>${c.title}</b></div></div>` : ""}
    <div class="main">
      <div data-k="alerts"></div>
      <div class="bcards">${(this._groupInfo() ? [c.batteries[this._groupInfo().mi]] : c.batteries).map(card).join("")}</div>
      ${vic ? '<div class="vsec"><div class="vhead" data-k="vtxt">\u2013</div><div class="vrows" data-k="vrows"></div></div>' : ""}
    </div></ha-card>`;
      root.querySelectorAll(".zoom").forEach((b, i) => {
        b.onclick = () => this._openPack(i, b.parentNode);
      });
      if (!root._mc) {
        root._mc = 1;
        root.addEventListener("change", (e) => {
          const sl = e.target.closest(".pksel");
          if (sl) {
            this._sel = +sl.value;
            this._vOff = false;
            if (this._data) this._updSimple(this._data);
          }
        });
        root.addEventListener("click", (e) => {
          const m = e.target.closest("[data-m]");
          if (m) this._more(m.dataset.m);
        });
      }
      this._buildVictron();
      this._built = true;
      if (this._hass) this._update();
    }
    /* ------------------------------------------------------------ victron details (plain rows) */
    _buildVictron() {
      const v = this._cfg.victron || {}, host = this.shadowRoot.querySelector("[data-k=vrows]");
      if (!host) return;
      const grp = { bat: tt("g_bat"), inv: tt("g_inv"), hist: tt("g_hist") };
      host.innerHTML = ["bat", "inv", "hist"].map((g) => {
        const rows = VIC_TILES.filter((t) => t.g === g && v[t.k]);
        return rows.length ? `<div class="vbox">
            <h4>${grp[g]}</h4>${rows.map(
          (t) => `<div class="vrow" data-t="${t.k}"><span>${tt("vt_" + t.k)}</span><b>\u2013</b>
            </div>`
        ).join("")}</div>` : "";
      }).join("");
      host.querySelectorAll(".vrow").forEach((r) => r.onclick = () => this._more(v[r.dataset.t]));
    }
    _updVictron() {
      const host = this.shadowRoot.querySelector("[data-k=vrows]");
      if (!host) return;
      const v = this._cfg.victron || {};
      VIC_TILES.filter((t) => v[t.k]).forEach((t) => {
        const s = this._hass.states[v[t.k]], row = host.querySelector(`.vrow[data-t="${t.k}"]`);
        if (!row) return;
        const raw = s ? s.state : null, bad = raw === null || ["unknown", "unavailable", "none", ""].includes(String(raw).toLowerCase()), b = row.querySelector("b");
        b.textContent = bad ? "N/A" : t.f(raw);
        b.style.color = bad || !t.c ? "" : t.c(raw);
        row.style.opacity = bad ? 0.5 : 1;
      });
    }
    // ---- master / slave group (set by hand: role: master | slave on the batteries): ONE card, the BMS screen decides which pack is shown
    _groupInfo() {
      const bs = this._cfg.batteries || [], mi = bs.findIndex((b) => b.role === "master");
      if (mi < 0 || bs.length < 2) return null;
      return { mi, order: grpOrder(bs, mi) };
    }
    _aggr(bats, grp) {
      const ok = (x) => !isNaN(x), cap = (x) => ok(x.capTot) && x.capTot > 0 ? x.capTot : x.soc > 0 && ok(x.rem) ? x.rem / x.soc * 100 : NaN, sum = (a) => a.filter(ok).reduce((p, x) => p + x, 0);
      const capS = sum(bats.map(cap)), remS = sum(bats.map((x) => x.rem)), vs = bats.map((x) => x.V).filter(ok), socs = bats.map((x) => x.soc).filter(ok), I = sum(bats.map((x) => x.I)), m = bats[0];
      return {
        ...m,
        name: tt("group_name", { n: bats.length }),
        V: vs.length ? vs.reduce((p, x) => p + x, 0) / vs.length : NaN,
        I,
        P: sum(bats.map((x) => x.P)),
        rem: remS,
        capTot: capS > 0 ? capS : NaN,
        soc: capS > 0 ? remS / capS * 100 : socs.length ? socs.reduce((p, x) => p + x, 0) / socs.length : NaN,
        mx: Math.max(...bats.map((x) => x.mx).filter(ok)),
        mn: Math.min(...bats.map((x) => x.mn).filter(ok)),
        mos: Math.max(...bats.map((x) => x.mos).filter(ok)),
        err: bats.map((x) => x.err).filter(Boolean).join(" \xB7 "),
        state: bats.every((x) => x.state === "offline") ? "offline" : I > 0.3 ? "charging" : I < -0.3 ? "discharging" : "idle"
      };
    }
    /* ------------------------------------------------------------ data */
    _nOf(b) {
      const n = +b.cells || +this._cfg.cells || 16;
      return n <= 8 ? 8 : 16;
    }
    // 8 cells can be drawn in two rows of 4 (default) or in one row of 8 (rows: 1)
    _rowsOf(b) {
      return this._nOf(b) === 8 && +b.rows === 1 ? 1 : 2;
    }
    _tOf(b) {
      const t = b.temps ?? this._cfg.temps;
      return t === void 0 || t === null || isNaN(+t) ? 4 : Math.max(0, Math.min(4, +t));
    }
    _night() {
      const s = this._hass && this._hass.states["sun.sun"];
      return !!s && s.state === "below_horizon";
    }
    _compute() {
      const h = this._hass, c = this._cfg, V = c.victron || {};
      const val = (id) => {
        const s = id && h.states[id], v = num(s);
        return isNaN(v) ? null : v;
      };
      const bats = c.batteries.map((b) => {
        const n = this._nOf(b), S = (k, d) => h.states[this._id(b, k, d)], g = (k) => num(S(k)), nm = (k) => num(S(k, "number"));
        const cells = Array.from({ length: n }, (_, i) => g(`cell_voltage_${i + 1}`)), res = Array.from({ length: n }, (_, i) => g(`cell_resistance_${i + 1}`));
        const rsS = S("cell_resistance_1"), online = S("online_status", "binary_sensor"), V0 = g("total_voltage"), I = g("current"), P = (() => {
          const p = g("power");
          return isNaN(p) ? V0 * I : p;
        })();
        const valid = cells.filter((x) => !isNaN(x)), mx = isNaN(g("max_cell_voltage")) ? Math.max(...valid) : g("max_cell_voltage"), mn = isNaN(g("min_cell_voltage")) ? Math.min(...valid) : g("min_cell_voltage");
        const balF = S("balancer_flag", "binary_sensor"), balS = S("balancer_bitmask") || S("balancing"), er = S("errors"), t = (k) => {
          const s = S(k);
          return s && s.state && !["", "unknown", "unavailable", "none", "None"].includes(s.state) ? s.state : "";
        };
        const off = online ? online.state !== "on" : isNaN(V0), sw = (k) => {
          const e = S(k, "switch");
          return !!e && e.state === "on";
        };
        return {
          name: b.name || b.entity_base,
          V: V0,
          I,
          P,
          soc: g("state_of_charge"),
          soh: g("state_of_health"),
          rem: g("capacity_remaining"),
          cyc: g("charging_cycles"),
          dV: isNaN(g("delta_cell_voltage")) ? mx - mn : g("delta_cell_voltage"),
          mx,
          mn,
          mxI: g("max_voltage_cell"),
          balI: g("balancing_current"),
          mnI: g("min_voltage_cell"),
          av: g("average_cell_voltage"),
          cells,
          res,
          resUnit: rsS && rsS.attributes && rsS.attributes.unit_of_measurement,
          // the bitmask of the balancing cells; an integration that only says "balancing on / off" balances the highest and the lowest cell
          balMask: balS && !isNaN(parseInt(balS.state)) ? parseInt(balS.state) : balF && balF.state === "on" && g("max_voltage_cell") > 0 && g("min_voltage_cell") > 0 ? 1 << g("max_voltage_cell") - 1 | 1 << g("min_voltage_cell") - 1 : 0,
          temps: Array.from({ length: this._tOf(b) }, (_, i) => g(`temperature_sensor_${i + 1}`)),
          mos: g("power_tube_temperature"),
          state: off ? "offline" : I > 0.3 ? "charging" : I < -0.3 ? "discharging" : "idle",
          balStart: nm("balance_starting_voltage"),
          capTot: nm("total_battery_capacity"),
          balTrig: nm("balance_trigger_voltage"),
          hw: t("hardware_version"),
          swv: t("software_version"),
          rt: t("total_runtime_formatted"),
          // other integrations report "No BMS alarms" / "OK" as the text of the alarm sensor: that is no alarm
          err: (() => {
            const e = t("errors");
            return /^(no\s+(bms\s+)?(alarms?|errors?|faults?)|ok|normal|none)$/i.test(e.trim()) ? "" : e;
          })(),
          cs: t("charge_status"),
          op: t("operation_status"),
          dsp: (() => {
            const e = S("display_always_on", "switch");
            return e ? e.state : "";
          })(),
          sw: { charging: sw("charging"), discharging: sw("discharging"), balancer: sw("balancer") }
        };
      });
      let batt = val(V.power);
      if (batt === null) batt = bats.reduce((a, b) => a + (isNaN(b.P) ? 0 : b.P), 0);
      const vv = val(V.voltage), volts = vv !== null ? vv : (() => {
        const x = bats.map((q) => q.V).filter((q) => !isNaN(q));
        return x.length ? x.reduce((s, q) => s + q, 0) / x.length : NaN;
      })();
      const flow = { batt, volt: volts };
      const inv = (() => {
        const s = V.inverter_state && h.states[V.inverter_state];
        return s ? title(s.state) : "";
      })();
      return { bats, flow, inv };
    }
    _updSimple(d) {
      if (this._screenView) return this._updScreens(d);
      const r = this.shadowRoot, $ = (k) => r.querySelector(`.main [data-k="${k}"]`), V = this._cfg.victron || {};
      const alerts = [];
      const grp = this._grp = this._groupInfo();
      if (grp) this._sel = Math.min(this._sel || 0, grp.order.length - 1);
      const view = grp ? [{ b: d.bats[grp.order[this._sel || 0]], ci: grp.order[this._sel || 0] }] : d.bats.map((b, ci) => ({ b, ci }));
      d.bats.forEach((b) => {
        const tv0 = b.temps.filter((x) => !isNaN(x)), dm0 = (b.mx - b.mn) * 1e3;
        if (b.state === "offline") alerts.push(tt("a_offline", { name: b.name }));
        if (b.err) alerts.push(`${b.name}: ${b.err}`);
        if (dm0 >= 60) alerts.push(tt("a_imb", { name: b.name, mv: dm0.toFixed(0) }));
        if (tv0.length && Math.max(...tv0) >= 45)
          alerts.push(tt("a_temp", { name: b.name, t: Math.max(...tv0).toFixed(0) }));
      });
      view.forEach(({ b, ci }, i) => {
        const G0 = grp ? this._aggr(
          grp.order.map((x) => d.bats[x]),
          grp
        ) : b, dmG = (G0.mx - G0.mn) * 1e3;
        const card = r.querySelectorAll(".bc")[i], q = (k) => card.querySelector(`[data-k="${k}"]`) || (this._pp && this._pp.strip ? this._pp.strip.querySelector(`[data-k="${k}"]`) : null), dmv = (b.mx - b.mn) * 1e3, tv = b.temps.filter((x) => !isNaN(x));
        const bcfg = this._cfg.batteries[ci], n = this._nOf(bcfg), lay = bcfg.layout || (ci === 1 ? "bottom-left" : "top-left"), rw = this._rowsOf(bcfg), M = (el, key, dom) => {
          if (el && !el.dataset.m) el.dataset.m = this._id(bcfg, key, dom);
        };
        {
          const s0 = q("bccells") || (this._pp && this._pp.i === i ? this._pp.strip : null), sg0 = n + "/" + (grp ? grp.order.length : 1) + "/" + lay + "/" + rw + "/" + this._tOf(bcfg);
          if (s0 && s0._n !== sg0) {
            s0._n = sg0;
            s0.innerHTML = packSvg(n, i, grp ? grp.order.length : 1, lay, rw, this._tOf(bcfg), false, this._slim()) + packOverlay(!!grp, bcfg.name || "");
            this._elInit(s0);
            s0.querySelectorAll("[data-mw]").forEach(fitLabel);
            s0.addEventListener("click", (e) => {
              if (e.target.closest(".dsp")) {
                if (e.target.closest(".pwr")) this._toggleDisp(i);
                else this._openDisp(i, s0);
                return;
              }
            });
          }
        }
        M(q("bcsoc").parentNode, "state_of_charge");
        M(q("bcv").parentNode, "total_voltage");
        M(q("bca").parentNode, "current");
        M(q("bcd").parentNode, "delta_cell_voltage");
        M(q("bcw"), "power");
        setH(q("bcsoc"), fmt(b.soc, 0) + "<small>%</small>");
        q("bcsoc").style.color = socColor(b.soc);
        {
          const sl = q("pksel");
          if (grp && sl) {
            const html2 = grp.order.map((x, k) => `<option value="${k}">${k === 0 ? "Master" : "Slave " + k} \xB7 ${d.bats[x].name}</option>`).join("");
            if (sl._h !== html2) {
              sl._h = html2;
              sl.innerHTML = html2;
            }
            sl.value = String(this._sel || 0);
          } else {
            const nm = q("bcname");
            if (nm) this._set2(nm, bcfg.name || "");
          }
        }
        const balOn = !!b.balMask && b.state !== "offline", chip = q("bcchip");
        chip.className = "chip " + (balOn ? "balancing" : b.state);
        chip.textContent = balOn ? tt("st_balancing") : {
          charging: tt("st_charging"),
          discharging: tt("st_discharging"),
          idle: tt("st_idle"),
          offline: tt("st_offline")
        }[b.state];
        setH(q("bcv"), fmt(b.V, 2) + "<small>V</small>");
        setH(q("bca"), fmt(b.I, 1) + "<small>A</small>");
        q("bca").style.color = b.I > 0.3 ? "var(--grn)" : b.I < -0.3 ? "var(--org)" : "";
        q("bcw").textContent = fmtW(b.P) + (b.I > 0.3 ? " \xB7 " + tt("st_charging") : b.I < -0.3 ? " \xB7 " + tt("st_discharging") : " \xB7 " + tt("st_idle"));
        setH(q("bcd"), fmt(dmv, 0) + "<small>mV</small>");
        q("bcd").style.color = dmv < 15 ? "var(--grn)" : dmv < 45 ? "var(--gold)" : "var(--red)";
        const strip = q("bccells") || (this._pp && this._pp.i === i ? this._pp.strip : null), st = b.state === "offline" ? "idle" : b.state;
        const sig = n + "/" + (grp ? grp.order.length : 1) + "/" + lay + "/" + rw + "/" + this._tOf(bcfg);
        if (strip._n !== sig) {
          strip._n = sig;
          strip.innerHTML = packSvg(n, i, grp ? grp.order.length : 1, lay, rw, this._tOf(bcfg), false, this._slim()) + packOverlay(!!grp, bcfg.name || "");
          this._elInit(strip);
          strip.querySelectorAll("[data-mw]").forEach(fitLabel);
          strip.addEventListener("click", (e) => {
            if (e.target.closest(".dsp")) {
              if (e.target.closest(".pwr")) this._toggleDisp(i);
              else this._openDisp(i, strip);
              return;
            }
          });
        }
        const span = Math.max(4e-3, b.mx - b.mn), flat = dmv < 8, okV = b.cells.filter((x) => !isNaN(x)), vmax = Math.max(...okV), vmin = Math.min(...okV), fr = clamp((b.soc || 0) / 100, 0.04, 1);
        const sIdx = (x) => !isNaN(x) && x >= 1 && x <= b.cells.length ? x - 1 : -1, imx = sIdx(b.mxI) >= 0 ? sIdx(b.mxI) : vmax > vmin ? b.cells.indexOf(vmax) : -1, imn = sIdx(b.mnI) >= 0 ? sIdx(b.mnI) : vmax > vmin ? b.cells.indexOf(vmin) : -1;
        strip._elSpeed = clamp(18 + Math.abs(b.I || 0) * 0.9, 18, 70);
        strip._elShow = clamp(0.35 + Math.abs(b.I || 0) / 45, 0.35, 1) * (this.classList.contains("lite") ? 0.5 : 1);
        strip.dataset.st = st;
        strip.style.setProperty("--spd", clamp(3.4 - Math.abs(b.P || 0) / 1100, 0.9, 3.4).toFixed(2) + "s");
        const mk = [];
        for (let k = 0; k < n; k++) if (b.balMask & 1 << k) mk.push(k);
        const avg0 = okV.reduce((a, x) => a + x, 0) / (okV.length || 1);
        let don = -1, rec = -1;
        if (mk.length) {
          don = imx >= 0 ? imx : b.cells.indexOf(vmax);
          rec = imn >= 0 ? imn : b.cells.indexOf(vmin);
        }
        if (don === rec) don = rec = -1;
        const pair = don >= 0 ? [don, rec] : [];
        const G = (sel2) => {
          const arr = [];
          strip.querySelectorAll(sel2).forEach((e) => arr[+e.dataset.k] = e);
          return arr;
        }, liqs = G(".liq"), tvs = G(".tv"), trs = G(".tr"), cls = G(".cell"), mkws = G(".mkw");
        for (let k = 0; k < n; k++) {
          const v = b.cells[k], t = clamp((v - b.mn) / span, 0, 1), col = isNaN(v) ? "#7fb58e" : k === imx ? "var(--mxc)" : k === imn ? "var(--mnc)" : "#7fb58e";
          liqs[k].style.setProperty("--c", col);
          liqs[k].style.transform = `translateY(${((1 - fr) * PK.wh).toFixed(1)}px)`;
          tvs[k].textContent = isNaN(v) ? "\u2013" : v.toFixed(3);
          trs[k].textContent = fmtRb(b, b.res[k]);
          const isMx = k === imx, isMn = k === imn;
          tvs[k].classList.toggle("mx", isMx);
          tvs[k].classList.toggle("mn", isMn);
          cls[k].classList.toggle("mx", isMx);
          cls[k].classList.toggle("mn", isMn);
          mkws[k].classList.toggle("mx", isMx);
          mkws[k].classList.toggle("mn", isMn);
          mkws[k].style.transform = `translate(${mkws[k].dataset.cx}px,${(+mkws[k].dataset.y0 + 24 + (1 - fr) * PK.wh).toFixed(1)}px)`;
          cls[k].classList.toggle("bal", pair.includes(k));
          cls[k].classList.toggle("donor", k === don);
          cls[k].classList.toggle("recv", k === rec);
          cls[k].querySelector("title").textContent = `#${k + 1} \xB7 ${fmt(v, 3)} V${this._cfg.cell_resistance === false ? "" : " \xB7 " + fmtRb(b, b.res[k])}`;
        }
        strip._id = i;
        strip._zp = don >= 0 ? { a: [+cls[don].dataset.lx, +cls[don].dataset.ly], b: [+cls[rec].dataset.lx, +cls[rec].dataset.ly] } : null;
        const dsp = strip.querySelector(".dsp");
        this._paintScreen(dsp, { ci, b, G0, grp, imx, imn, don, rec });
        if (this._pop && this._pop.i === i) this._syncPop(dsp);
        const avgV = okV.reduce((a, x) => a + x, 0) / (okV.length || 1), rv = b.res.filter((x) => !isNaN(x)), ravg = rv.length ? rv.reduce((a, x) => a + x, 0) / rv.length : NaN;
        const tr = tv.length ? Math.round(Math.min(...tv)) === Math.round(Math.max(...tv)) ? Math.round(Math.min(...tv)) + " \xB0C" : Math.round(Math.min(...tv)) + "\u2013" + Math.round(Math.max(...tv)) + " \xB0C" : "\u2013";
        const E = (t, key, dom) => `<u data-m="${this._id(bcfg, key, dom)}">${t}</u>`;
        const row = (l, v, key, dom) => `<div${key ? ` data-m="${this._id(bcfg, key, dom)}"` : ""}><span>${l}</span><b>${v}</b></div>`;
        setH(
          q("facts"),
          row(tt("remaining"), `${fmt(b.rem, 0)} Ah \xB7 ${fmt(b.rem * b.V / 1e3, 2)} kWh`, "capacity_remaining") + row(
            tt("cycles_soh"),
            `${E(fmt(b.cyc, 0), "charging_cycles")} \xB7 ${E(fmt(b.soh, 0) + "%", "state_of_health")}`,
            "charging_cycles"
          ) + row(
            "Min",
            `<i>${E("#" + ((imn >= 0 ? imn : b.cells.indexOf(vmin)) + 1), "min_voltage_cell")}</i> \xB7 ${fmt(vmin, 3)} V`,
            "min_cell_voltage"
          ) + row(
            "Max",
            `<i>${E("#" + ((imx >= 0 ? imx : b.cells.indexOf(vmax)) + 1), "max_voltage_cell")}</i> \xB7 ${fmt(vmax, 3)} V`,
            "max_cell_voltage"
          ) + row(
            tt("balancing"),
            don >= 0 ? `\u26A1 #${don + 1} \u2192 #${rec + 1}` : !b.sw.balancer ? tt("bal_off") : !isNaN(b.balStart) && vmax < b.balStart ? `${tt("bal_wait")} <i>(max ${fmt(vmax, 3)} &lt; ${fmt(b.balStart, 2)} V)</i>` : tt("bal_wait"),
            "balancer",
            "switch"
          ) + row(
            tt("starts_at"),
            isNaN(b.balStart) ? "\u2013" : `${E(fmt(b.balStart, 2) + " V", "balance_starting_voltage", "number")}${isNaN(b.balTrig) ? "" : " \xB7 " + E("\u0394 \u2265 " + fmt(b.balTrig * 1e3, 0) + " mV", "balance_trigger_voltage", "number")}`,
            "balance_starting_voltage",
            "number"
          ) + row(
            `${tt("bms_hw")} \xB7 ${tt("bms_sw")} \xB7 ${tt("bms_time")}`,
            `${E(b.hw || "\u2013", "hardware_version")} \xB7 ${E(b.swv || "\u2013", "software_version")} \xB7 ${E(b.rt || "\u2013", "total_runtime_formatted")}`
          )
        );
        setH(
          q("tmpw"),
          `<div class="tmp"><span>${tt("temperature")}</span><b>${[
            ...b.temps.map(
              (t, i2) => E(`<small>T${i2 + 1}</small>${isNaN(t) ? "\u2013" : fmt(t, 1) + " \xB0C"}`, `temperature_sensor_${i2 + 1}`)
            ),
            E(`<small>MOS</small>${fmt(b.mos, 0)} \xB0C`, "power_tube_temperature")
          ].join("")}</b></div>`
        );
        const ct = q("ctrl");
        if (!ct.children.length || ct._ci !== ci) {
          ct._ci = ci;
          this._ctrlButtons(ct, ci);
        }
        ct.querySelectorAll(".sw").forEach((e) => {
          const st2 = this._hass.states[this._id(this._cfg.batteries[ci], e.dataset.sw, "switch")];
          e.classList.toggle("on", !!st2 && st2.state === "on");
        });
        const er = q("err");
        er.classList.toggle("show", !!b.err);
        er.textContent = b.err ? "\u26A0 " + b.err : "";
        q("bcfoot").textContent = `${dmv < 15 ? tt("cells_ok") : dmv < 45 ? tt("cells_small") : tt("cells_bad")} ${tr !== "\u2013" ? " \xB7 " + tr : ""}`;
        q("bcfoot").style.color = dmv < 45 ? "" : "var(--red)";
      });
      this._zapKick();
      this._elKick();
      this._ringTick();
      const S = (k) => V[k] && this._hass.states[V[k]], vt = r.querySelector('.main [data-k="vtxt"]');
      if (vt) {
        const al = S("alarm_low_battery"), warn = !!al && al.state === "Warning", st = S("inverter_state"), vi = num(S("current"));
        vt.parentNode.classList.toggle("warn", warn);
        setH(
          vt,
          `SmartShunt <b>${fmt(num(S("voltage")), 2)} V</b> \xB7 <b>${fmt(vi, 1)} A</b>${st ? ` \xB7 MultiPlus <b>${title(st.state)}</b>` : ""}${warn ? " \xB7 " + tt("lowbat_warn") : ""}`
        );
        if (warn) alerts.push("MultiPlus-II: " + tt("lowbat_warn"));
      }
      setH($("alerts"), alerts.map((a) => `<div class="alert">\u26A0 ${a}</div>`).join(""));
    }
    /* ------------------------------------------------------------ electrons along the conductors */
    // every conductor already carries a hidden path (class "fl") drawn in the direction of the series string, B- -> B+. Electrons run along it with a
    // little random wobble: B- -> B+ while charging, B+ -> B- while discharging (opposite to the conventional current).
    // paints the values of one JK display (the live one of the card, or the only thing of the "screen" view)
    _paintScreen(dsp, { ci, b, G0, grp, imx, imn, don, rec }) {
      dsp._ci = ci;
      this._stgFill(dsp);
      const D = (k) => dsp.querySelector(`[data-d="${k}"]`), swOff = this._dpv(ci, b.dsp) === "off", dOn = grp ? !this._vOff : !swOff;
      dsp.classList.toggle("off", !dOn);
      dsp.classList.toggle("pwroff", swOff);
      {
        const tip = dsp.querySelector(".pwr title");
        if (tip && tip.textContent !== tt(dOn ? "pwr_off" : "pwr_on")) tip.textContent = tt(dOn ? "pwr_off" : "pwr_on");
      }
      dsp.classList.toggle("act", G0.I > 0.04);
      if (dOn) {
        const T = (k, s, col) => {
          const e = D(k);
          if (e.textContent !== s) e.textContent = s;
          if (col) e.setAttribute("fill", col);
        }, soc = clamp(G0.soc || 0, 0, 100), L = soc * 2.4504, mn_ = Math.min, mx_ = Math.max, red = soc <= 10, st = dsp.style, f1 = (x) => x.toFixed(1), tot = !isNaN(G0.capTot) && G0.capTot > 0 ? G0.capTot : soc > 0 && !isNaN(G0.rem) ? G0.rem / soc * 100 : NaN, pct = tot > 0 && !isNaN(G0.rem) ? clamp(G0.rem / tot * 100, 0, 100) : soc, rn = Math.ceil(pct / 5), Lc = mn_(245, rn * 12.25);
        T("v", fmt(G0.V, 2) + "V");
        T("a", fmt(G0.I, 1) + "A");
        T("soc", fmt(G0.soc, 0) + "%");
        T("np", String(grp ? grp.order.length : 1));
        T("pn", String(grp ? this._sel || 0 : 0));
        const full = 1.75 * Math.exp(-mx_(0, G0.I - 30) / 60), rst = String(Math.round(mx_(30, full * 1e3 / 20)));
        {
          const n1 = Math.max(0, rn);
          if (st.getPropertyValue("--rn") !== String(n1)) st.setProperty("--rn", n1);
          if (st.getPropertyValue("--rst") !== rst) st.setProperty("--rst", rst);
        }
        T(
          "cap",
          !isNaN(G0.capTot) ? G0.capTot.toFixed(1) : G0.soc > 0 && !isNaN(G0.rem) ? (G0.rem / G0.soc * 100).toFixed(1) : "\u2013"
        );
        T("rem", fmt(G0.rem, 1));
        T("mx", fmt(G0.mx, 3) + "V");
        T("mn", fmt(G0.mn, 3) + "V");
        T("tp", isNaN(G0.mos) ? "\u2013" : Math.round(G0.mos) + " \xB0C");
        T("pw", fmt(Math.abs(G0.P) / 1e3, 1));
        T("alm", G0.err ? tt("scr_alarmv") : tt("scr_normal"), G0.err ? "#ff4d4d" : GRN);
        T("chg", b.sw.charging ? tt("scr_on") : tt("scr_off"), b.sw.charging ? GRN : "#e0705f");
        T("dch", b.sw.discharging ? tt("scr_on") : tt("scr_off"), b.sw.discharging ? GRN : "#e0705f");
        T(
          "cap2",
          (!isNaN(b.capTot) ? b.capTot.toFixed(1) : b.soc > 0 && !isNaN(b.rem) ? (b.rem / b.soc * 100).toFixed(1) : "\u2013") + "AH"
        );
        T("rem2", fmt(b.rem, 1) + "AH");
        T("pct2", fmt(b.soc, 0) + "%");
        T("vd", fmt(b.mx - b.mn, 3) + "V");
        T("a2", fmt(b.I, 1) + "A");
        T("tp2", isNaN(b.mos) ? "\u2013" : Math.round(b.mos) + " \xB0C");
        b.temps.forEach((t, k) => T("ts" + k, isNaN(t) ? "\u2013" : fmt(t, 1) + "\xB0C"));
        {
          const I = b.balI, on = don >= 0 && rec >= 0, pos = I > 5e-3, neg = I < -5e-3, col = isNaN(I) ? GRN : pos ? "#ff5a4d" : neg ? "#4da3ff" : GRN, ln = D("bal");
          T("bal2", isNaN(I) ? "\u2013" : (I > 0 ? "+" : "") + fmt(I, 2) + "A", col);
          if (ln) {
            const g0 = +ln.dataset.g0, gp = +ln.dataset.gp, cx = (k) => 115 + k % 4 * 78 + 44, ty = (k) => g0 + Math.floor(k / 4) * gp, gy = (r) => g0 + r * gp + gp / 2 - 3;
            let d = "";
            if (on) {
              const a = don, z = rec, ra = Math.floor(a / 4), rb = Math.floor(z / 4), xa = cx(a), xb = cx(z), down = ra < rb, y0 = down || ra === rb ? ty(a) + 3 : ty(a) - 10, y1 = down ? ty(z) - 10 : ty(z) + 3, bandA = down || ra === rb ? gy(ra) : gy(ra - 1), bandB = ra === rb ? gy(ra) : down ? gy(rb - 1) : gy(rb);
              if (bandA === bandB) d = `M${xa} ${y0} V${bandA} H${xb} V${y1}`;
              else {
                const xv = [116, 190, 268, 346].reduce(
                  (p, q) => Math.abs(q - xa) + Math.abs(q - xb) < Math.abs(p - xa) + Math.abs(p - xb) ? q : p
                );
                d = `M${xa} ${y0} V${bandA} H${xv} V${bandB} H${xb} V${y1}`;
              }
            }
            const sign = pos ? "pos" : neg ? "neg" : "unk", set = (el, k, v) => {
              if (el && el.getAttribute(k) !== String(v)) el.setAttribute(k, v);
            };
            [
              ["bal", "balline"],
              ["balt", "baltail"],
              ["balh", "balhead"]
            ].forEach(([k, base]) => {
              const p = D(k);
              if (!p) return;
              set(p, "d", d);
              set(p, "class", base + (on ? " on " : " ") + sign);
            });
          }
        }
        T("chg2", b.sw.charging ? tt("scr_on") : tt("scr_off"), b.sw.charging ? GRN : "#e0705f");
        T("dch2", b.sw.discharging ? tt("scr_on") : tt("scr_off"), b.sw.discharging ? GRN : "#e0705f");
        {
          const totB = !isNaN(b.capTot) && b.capTot > 0 ? b.capTot : b.soc > 0 && !isNaN(b.rem) ? b.rem / b.soc * 100 : NaN, pctB = totB > 0 && !isNaN(b.rem) ? clamp(b.rem / totB * 100, 0, 100) : clamp(b.soc || 0, 0, 100), bn = Math.ceil(pctB / 20);
          if (dsp._bk !== bn) {
            dsp._bk = bn;
            const bcol = bn <= 2 ? "#e0302f" : bn <= 4 ? "#2f8cff" : "#2fd24a";
            dsp.querySelectorAll(".bb").forEach((e, k) => e.setAttribute("fill", k < bn ? bcol : "#1a0d0d"));
            dsp.querySelectorAll(".bo").forEach((e) => e.setAttribute(e.classList.contains("bcap") ? "fill" : "stroke", bcol));
          }
        }
        b.cells.forEach(
          (v, k) => T("cv" + k, isNaN(v) ? "\u2013" : fmt(v, 3) + "V", k === imx ? "#6f8cff" : k === imn ? "#ff4d4d" : GRN)
        );
      }
    }
    // "screen" view: nothing but the JK display (no BMS, cells, tiles or texts); view_page chooses its page
    _buildScreens(root) {
      const c = this._cfg, grp = this._groupInfo(), list = grp ? [c.batteries[grp.mi]] : c.batteries;
      root.innerHTML = `<style>${CSS}</style><ha-card class="scronly"><div class="scrnote" data-k="note"><span>${tt("scr_note_narrow")}</span><button type="button" data-s="width">${tt("scr_note_btn")}</button><span class="stgm" data-s="wmsg"></span></div>${list.map(
        () => `<div class="scrbox">
        ${grp ? `<select class="pksel scrsel" data-k="pksel" title="${tt("pick_battery")}"></select>` : ""}
        <div class="pk2 scrmini" data-k="bccells"></div>${c.screen_cells ? '<div class="pk2 scrmini scrmini2"></div>' : ""}</div>`
      ).join("")}</ha-card>`;
      if (!root._mc) {
        root._mc = 1;
        root.addEventListener("change", (e) => {
          const sl = e.target.closest(".pksel");
          if (sl) {
            this._sel = +sl.value;
            this._vOff = false;
            if (this._data) this._updSimple(this._data);
          }
        });
        root.addEventListener("click", (e) => {
          const m = e.target.closest("[data-m]");
          if (m) this._more(m.dataset.m);
        });
      }
      this._built = true;
      if (this._hass) this._update();
    }
    _updScreens(d) {
      const r = this.shadowRoot, grp = this._grp = this._groupInfo(), two = !!this._cfg.screen_cells;
      if (grp) this._sel = Math.min(this._sel || 0, grp.order.length - 1);
      const view = grp ? [{ b: d.bats[grp.order[this._sel || 0]], ci: grp.order[this._sel || 0] }] : d.bats.map((b, ci) => ({ b, ci }));
      view.forEach(({ b, ci }, i) => {
        const box = r.querySelectorAll(".scrbox")[i];
        if (!box) return;
        const G0 = grp ? this._aggr(
          grp.order.map((x) => d.bats[x]),
          grp
        ) : b, bcfg = this._cfg.batteries[ci], n = this._nOf(bcfg);
        const sl = box.querySelector(".pksel");
        if (grp && sl) {
          const html2 = grp.order.map((x, k) => `<option value="${k}">${k === 0 ? "Master" : "Slave " + k} \xB7 ${d.bats[x].name}</option>`).join("");
          if (sl._h !== html2) {
            sl._h = html2;
            sl.innerHTML = html2;
          }
          sl.value = String(this._sel || 0);
        }
        const okV = b.cells.filter((x) => !isNaN(x)), vmax = Math.max(...okV), vmin = Math.min(...okV), sIdx = (x) => !isNaN(x) && x >= 1 && x <= b.cells.length ? x - 1 : -1, imx = sIdx(b.mxI) >= 0 ? sIdx(b.mxI) : vmax > vmin ? b.cells.indexOf(vmax) : -1, imn = sIdx(b.mnI) >= 0 ? sIdx(b.mnI) : vmax > vmin ? b.cells.indexOf(vmin) : -1;
        let don = -1, rec = -1;
        if (b.balMask) {
          don = imx >= 0 ? imx : b.cells.indexOf(vmax);
          rec = imn >= 0 ? imn : b.cells.indexOf(vmin);
        }
        if (don === rec) don = rec = -1;
        [box.querySelector(".scrmini"), box.querySelector(".scrmini2")].forEach((strip, si) => {
          if (!strip) return;
          const page = si === 1 ? "cells" : two ? "group" : this._cfg.view_page === "cells" ? "cells" : "group", sg = n + "/" + (grp ? grp.order.length : 1) + "/" + this._tOf(bcfg) + "/" + page + "/" + si + "/" + two;
          if (strip._n !== sg) {
            strip._n = sg;
            strip.innerHTML = packSvg(n, i * 2 + si, grp ? grp.order.length : 1, "top-left", 2, this._tOf(bcfg), true, this._slim());
            const svg = strip.querySelector("svg");
            svg.querySelectorAll("title").forEach((t) => !t.closest(".pwr") && t.remove());
            svg.querySelectorAll("clipPath rect, .dsp > rect:first-of-type").forEach((e) => {
              e.setAttribute("rx", 15);
              e.setAttribute("ry", 15);
            });
            const dsp0 = svg.querySelector(".dsp");
            dsp0.setAttribute("data-pg", page);
            if (two) dsp0.classList.add("nopacks");
            svg.querySelectorAll("[data-mw]").forEach(fitLabel);
            strip.addEventListener("click", (e) => {
              if (e.target.closest(".pwr")) return this._toggleDisp(ci);
              const go = e.target.closest("[data-go]"), lm = strip.querySelector(".lmenu");
              if (lm && !e.target.closest(".lmenu") && !(go && go.dataset.go === "lang")) lm.remove();
              if (!go) return;
              if (go.dataset.go === "lang") return this._langMenu(strip);
              if (two && (go.dataset.go === "packs" || go.dataset.pk !== void 0)) return;
              if (go.dataset.pk !== void 0) {
                this._sel = +go.dataset.pk;
                this._vOff = false;
                if (this._data) this._updSimple(this._data);
              }
              strip.querySelector(".dsp").setAttribute("data-pg", go.dataset.go);
            });
          }
          const nm = strip.querySelector(".scrname"), label = si === 0 ? bcfg.name || "" : "";
          if (nm && nm.textContent !== label) nm.textContent = label;
          this._paintScreen(strip.querySelector(".dsp"), { ci, b, G0, grp, imx, imn, don, rec });
        });
      });
      this._widthHint();
      this._ringTick();
    }
    // a width saved in the dashboard (grid_options.columns: 12, what Home Assistant keeps from the first placement) keeps the card
    // narrow in a wide section: the card offers to switch it to the full width with one click, no YAML to edit
    _widthHint() {
      const note = this.shadowRoot.querySelector(".scrnote");
      if (!note) return;
      const go = this._raw && this._raw.grid_options;
      let sec = null, n = this;
      for (let i = 0; n && i < 14 && !sec; i++) {
        n = n.parentNode || n.host;
        if (n && n.localName && n.localName.indexOf("hui-grid-section") === 0) sec = n;
      }
      const w = this.getBoundingClientRect().width, sw = sec ? sec.getBoundingClientRect().width : 0, show = !!(go && typeof go.columns === "number" && sw > w * 1.35 && w > 0);
      note.classList.toggle("on", show);
    }
    async _widthSave(btn) {
      const msg = this.shadowRoot.querySelector('.scrnote [data-s="wmsg"]'), say = (k, cls, p) => {
        msg.className = "stgm " + (cls || "");
        msg.textContent = k ? tt(k, p) : "";
      }, old = this._raw, next = JSON.parse(JSON.stringify(old));
      next.grid_options = { ...next.grid_options || {}, columns: "full" };
      btn.disabled = true;
      say("scr_st_saving");
      try {
        await this._dashSave(old, next);
        say("scr_st_ok", "ok");
        this.setConfig(next);
      } catch (e) {
        const k = e && e.message && e.message.startsWith("scr_st_err") ? e.message : "scr_st_err_save";
        say(k, "err", { e: e && (e.message || e.code) || "" });
      }
      btn.disabled = false;
    }
    // ---- SETTINGS page of the screen: a part of the editor; the changes are saved in the dashboard configuration
    _wireSettings(root) {
      if (root._sw) return;
      root._sw = 1;
      const on = (e) => {
        const s = e.target.closest && e.target.closest("[data-s]");
        if (!s || s.dataset.s === "save" || s.dataset.s === "msg") return;
        const v = this._stgv || (this._stgv = {}), k = s.dataset.s;
        v[k] = s.type === "checkbox" ? s.checked : k === "name" || k === "view" ? s.value : +s.value;
        this.shadowRoot.querySelectorAll(".dsp").forEach((d) => this._stgFill(d));
      };
      const size = (e) => {
        const s = e.target.closest && e.target.closest(".stg select");
        const scr = s && s.closest(".dsp").querySelector(".scr");
        if (!scr) return;
        const px = Math.max(14, Math.round(12 * scr.getBoundingClientRect().width / 433)) + "px";
        s.querySelectorAll("option").forEach((o) => o.style.fontSize = px);
      };
      root.addEventListener("pointerdown", size);
      root.addEventListener("focusin", size);
      root.addEventListener("input", on);
      root.addEventListener("change", on);
      root.addEventListener("click", (e) => {
        const b = e.target.closest && e.target.closest('button[data-s="save"]');
        if (b) this._stgSave(b);
        const w = e.target.closest && e.target.closest('button[data-s="width"]');
        if (w) this._widthSave(w);
      });
      root.addEventListener("keydown", (e) => {
        if (e.target.closest && e.target.closest(".stg")) e.stopPropagation();
      });
    }
    _stgFill(dsp) {
      const f = dsp.querySelector(".stg");
      if (!f || dsp._ci === void 0) return;
      const raw = this._raw || {}, bc = (raw.batteries || [])[dsp._ci] || {}, p = this._stgv || {}, v = (k, d) => k in p ? p[k] : d, act = f.getRootNode().activeElement, set = (k, val) => {
        const e = f.querySelector(`[data-s="${k}"]`);
        if (!e || e === act) return;
        if (e.type === "checkbox") e.checked = !!val;
        else if (e.value !== String(val)) e.value = String(val);
      }, view = v("view", raw.view === "screen" ? "screen" : "full"), cells = +v("cells", this._nOf(bc));
      set("view", view);
      set("name", v("name", bc.name || ""));
      set("cells", cells);
      set("rows", v("rows", bc.rows === 1 ? 1 : 2));
      set("sver", v("sver", raw.screen_version === 2 ? 2 : 1));
      set("btn", v("btn", raw.button_all_pages !== false));
      set("cells2", v("cells2", !!raw.screen_cells));
      f.querySelector('[data-s-row="cells2"]').style.display = view === "screen" ? "" : "none";
      f.querySelector('[data-s-row="rows"]').style.display = cells === 8 && view !== "screen" ? "" : "none";
    }
    async _stgSave(btn) {
      const f = btn.closest(".stg"), ci = btn.closest(".dsp")._ci, say = (k, cls, p2) => {
        const m = f.querySelector('[data-s="msg"]');
        m.className = "stgm " + (cls || "");
        m.textContent = k ? tt(k, p2) : "";
      }, reset = () => {
        clearTimeout(btn._ct);
        btn._confirm = false;
        btn.classList.remove("confirm");
        btn.textContent = tt("scr_st_save");
      };
      if (!btn._confirm) {
        btn._confirm = true;
        btn.classList.add("confirm");
        btn.textContent = tt("scr_st_confirm");
        btn._ct = setTimeout(reset, 8e3);
        say("");
        return;
      }
      reset();
      const old = this._raw, next = JSON.parse(JSON.stringify(old)), p = this._stgv || {};
      if ("view" in p) {
        if (p.view === "screen") next.view = "screen";
        else {
          delete next.view;
          delete next.view_page;
        }
      }
      if (next.view !== "screen") delete next.screen_cells;
      else if ("cells2" in p) {
        if (p.cells2) next.screen_cells = true;
        else delete next.screen_cells;
      }
      if ("sver" in p) {
        if (p.sver === 2) next.screen_version = 2;
        else delete next.screen_version;
      }
      if ("btn" in p) {
        if (p.btn) delete next.button_all_pages;
        else next.button_all_pages = false;
      }
      const bc = (next.batteries || [])[ci];
      if (bc) {
        if ("name" in p) {
          if (p.name) bc.name = p.name;
          else delete bc.name;
        }
        if ("cells" in p) bc.cells = p.cells;
        if ("rows" in p || "cells" in p) {
          const rows = "rows" in p ? p.rows : bc.rows === 1 ? 1 : 2;
          if (+bc.cells === 8 && rows === 1) bc.rows = 1;
          else delete bc.rows;
        }
      } else if (["name", "cells", "rows"].some((k) => k in p)) return say("scr_st_err_auto", "err");
      if (canon(next) === canon(old)) return say("scr_st_nochg");
      say("scr_st_saving");
      try {
        await this._dashSave(old, next);
        this._stgv = null;
        say("scr_st_ok", "ok");
        this.setConfig(next);
      } catch (e) {
        const k = e && e.message && e.message.startsWith("scr_st_err") ? e.message : "scr_st_err_save";
        say(k, "err", { e: e && (e.message || e.code) || "" });
      }
    }
    // finds this card (by its configuration) in the dashboard that is open and saves the changed copy
    async _dashSave(old, next) {
      const h = this._hass;
      if (!h || typeof h.callWS !== "function") throw new Error("scr_st_err_ws");
      const seg = location.pathname.split("/")[1] || "lovelace", url_path = seg === "lovelace" ? null : seg;
      let cfg;
      try {
        cfg = await h.callWS({ type: "lovelace/config", url_path, force: false });
      } catch (e) {
        throw new Error("scr_st_err_yaml");
      }
      const key = canon(old), hits = [], walk = (o) => {
        if (Array.isArray(o)) o.forEach(walk);
        else if (o && typeof o === "object") {
          if (o.type === old.type && canon(o) === key) hits.push(o);
          else Object.values(o).forEach(walk);
        }
      };
      walk(cfg);
      if (hits.length !== 1) throw new Error(hits.length ? "scr_st_err_many" : "scr_st_err_nf");
      Object.keys(hits[0]).forEach((k) => delete hits[0][k]);
      Object.assign(hits[0], next);
      await h.callWS({ type: "lovelace/config/save", url_path, config: cfg });
    }
    _elInit(strip) {
      const NS2 = "http://www.w3.org/2000/svg", svg = strip.querySelector("svg"), layer = document.createElementNS(NS2, "g"), und = svg.querySelector(".und"), layerUnder = document.createElementNS(NS2, "g");
      strip._el = [];
      layer.setAttribute("class", "el");
      svg.insertBefore(layer, svg.querySelector(".zap"));
      layerUnder.setAttribute("class", "el");
      if (und) und.after(layerUnder);
      svg.querySelectorAll(".fl").forEach((path) => {
        const len = path.getTotalLength();
        if (!len) return;
        const cnt = clamp(Math.round(len / 17), 2, 60), stepL = 3, np = Math.ceil(len / stepL) + 2, pts = new Float32Array(np * 2);
        for (let k = 0; k < np; k++) {
          const pt = path.getPointAtLength(Math.min(len, k * stepL));
          pts[k * 2] = pt.x;
          pts[k * 2 + 1] = pt.y;
        }
        for (let q = 0; q < cnt; q++) {
          const c = document.createElementNS(NS2, "circle");
          c.setAttribute("r", "1.8");
          c.setAttribute("opacity", "0");
          (path.closest(".und") ? layerUnder : layer).appendChild(c);
          strip._el.push({
            pts,
            np,
            stepL,
            len,
            s: Math.random() * len,
            v: 0.75 + Math.random() * 0.5,
            jx: 0,
            thr: (q + 0.5) / cnt,
            c
          });
        }
      });
    }
    _elKick() {
      if (!this._elT) this._elT = requestAnimationFrame((t) => this._elTick(t));
    }
    _elTick(t) {
      this._elT = null;
      if (ST.editing > 0 || this._hidden()) return;
      if (t - (this._elLast || 0) < (this.classList.contains("lite") ? 85 : 45)) {
        this._elT = requestAnimationFrame((tt2) => this._elTick(tt2));
        return;
      }
      const dt = Math.min(0.05, (t - (this._elLast || t)) / 1e3);
      this._elLast = t;
      let any = false;
      this.shadowRoot.querySelectorAll(".pk2").forEach((strip) => {
        const els = strip._el;
        if (!els) return;
        const st = strip.dataset.st, act = st === "charging" || st === "discharging";
        if (!act) {
          if (strip._elOn) {
            els.forEach((e) => e.c.setAttribute("opacity", "0"));
            strip._elOn = false;
          }
          return;
        }
        any = true;
        strip._elOn = true;
        const dir = st === "charging" ? 1 : -1, speed = strip._elSpeed || 30, show = strip._elShow ?? 1;
        els.forEach((e) => {
          if (e.thr > show) {
            e.c.setAttribute("opacity", "0");
            return;
          }
          e.v = clamp(e.v + (Math.random() - 0.5) * 0.06, 0.6, 1.5);
          e.s = (e.s + dir * speed * e.v * dt + e.len) % e.len;
          e.jx = e.jx * 0.9 + (Math.random() - 0.5) * 0.5;
          const fi = Math.min(e.np - 1.001, e.s / e.stepL), i0 = Math.floor(fi), fr = fi - i0, ax = e.pts[i0 * 2], ay = e.pts[i0 * 2 + 1], bx = e.pts[i0 * 2 + 2], by = e.pts[i0 * 2 + 3], p = { x: ax + (bx - ax) * fr, y: ay + (by - ay) * fr }, tx = bx - ax, ty = by - ay, tl = Math.hypot(tx, ty) || 1;
          e.c.setAttribute("cx", (p.x - ty / tl * e.jx * 1.4).toFixed(2));
          e.c.setAttribute("cy", (p.y + tx / tl * e.jx * 1.4).toFixed(2));
          e.c.setAttribute("opacity", "0.95");
        });
      });
      if (any) this._elT = requestAnimationFrame((tt2) => this._elTick(tt2));
    }
    /* ------------------------------------------------------------ lightning between the two balancing cells */
    _zapKick() {
      const on = [...this.shadowRoot.querySelectorAll(".pk2")].some((e) => e._zp);
      if (on && !this._zapT) this._zapT = setTimeout(() => this._zapTick(), 20);
      if (!on) {
        clearTimeout(this._zapT);
        this._zapT = null;
        this.shadowRoot.querySelectorAll(".pk2 .zap").forEach((z) => z.innerHTML = "");
      }
    }
    // rhythm of a real discharge: 2-4 quick strikes that weaken, then a pause; the bolt takes a new shape on every strike
    _zapTick() {
      this._zapT = null;
      if (ST.editing > 0 || this._hidden()) return;
      const now = performance.now();
      let active = false, still = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
      this.shadowRoot.querySelectorAll(".pk2").forEach((strip) => {
        const pr = strip._zp, zap = strip.querySelector(".zap");
        if (!zap) return;
        if (!pr) {
          if (zap.innerHTML) zap.innerHTML = "";
          return;
        }
        active = true;
        const z = strip._zs = strip._zs || { next: 0, left: 0, step: 0, fade: 0 };
        if (now >= z.next) {
          if (z.left <= 0) {
            z.left = 2 + Math.floor(Math.random() * 3);
            z.step = 0;
          }
          z.left--;
          const k = [1, 0.7, 0.95, 0.5, 0.32][Math.min(z.step++, 4)] * (0.85 + Math.random() * 0.3);
          zap.style.opacity = 1;
          zap.innerHTML = this._bolt(pr.a, pr.b, k, strip._id);
          z.next = now + (still ? 1500 : z.left > 0 ? 45 + Math.random() * 50 : 420 + Math.random() * 1e3);
          z.fade = z.left === 0 ? now + 160 : 0;
        } else if (z.fade && now >= z.fade) {
          zap.style.opacity = 0;
          z.fade = 0;
        }
      });
      if (active) this._zapT = setTimeout(() => this._zapTick(), 25);
    }
    // fractal bolt (midpoint displacement) with forks, a soft halo, a white-hot core and a spark burst where it lands
    _bolt(a, b, k, id) {
      const rnd = (x) => (Math.random() * 2 - 1) * x, L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const jag = (p, q, d, depth, out) => {
        if (!depth) {
          out.push(q);
          return;
        }
        const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], nx = -(q[1] - p[1]), ny = q[0] - p[0], nl = Math.hypot(nx, ny) || 1, o = rnd(d), mm = [m[0] + nx / nl * o, m[1] + ny / nl * o];
        jag(p, mm, d / 2, depth - 1, out);
        jag(mm, q, d / 2, depth - 1, out);
      };
      const path = (pts) => "M" + pts.map((q) => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L");
      const main = [a];
      jag(a, b, Math.min(34, L * 0.2), 5, main);
      let forks = "";
      for (let i = 3; i < main.length - 4; i += 2 + Math.floor(Math.random() * 5))
        if (Math.random() < 0.6) {
          const p = main[i], q = main[Math.min(main.length - 1, i + 2)], ang = Math.atan2(q[1] - p[1], q[0] - p[0]) + (Math.random() < 0.5 ? -1 : 1) * (0.4 + Math.random() * 0.6), len = Math.min(70, L * (0.14 + Math.random() * 0.22)), e = [p[0] + Math.cos(ang) * len, p[1] + Math.sin(ang) * len], pts = [p];
          jag(p, e, len * 0.32, 3, pts);
          forks += path(pts) + " ";
        }
      let sparks = "";
      for (let i = 0; i < 7; i++) {
        const t = Math.random() * 6.283, r1 = 3 + Math.random() * 3, r2 = r1 + 5 + Math.random() * 9;
        sparks += `M${(b[0] + Math.cos(t) * r1).toFixed(1)} ${(b[1] + Math.sin(t) * r1).toFixed(1)} L${(b[0] + Math.cos(t) * r2).toFixed(1)} ${(b[1] + Math.sin(t) * r2).toFixed(1)} `;
      }
      const st = (w, col, o, f) => `fill="none" stroke="${col}" stroke-width="${w}" stroke-opacity="${(o * k).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round"${f ? ` filter="url(#zg${id})"` : ""}`;
      return `<path d="${path(main)}" ${st(8, "#a99bc4", 0.5, 1)}/>${forks ? `<path d="${forks}" ${st(4, "#a99bc4", 0.35, 1)}/>` : ""}<circle cx="${b[0]}" cy="${b[1]}" r="9" fill="#c9b8ee" fill-opacity="${(0.55 * k).toFixed(2)}" filter="url(#zg${id})"/>
      <circle cx="${a[0]}" cy="${a[1]}" r="6" fill="#c9b8ee" fill-opacity="${(0.4 * k).toFixed(2)}" filter="url(#zg${id})"/><path d="${path(main)}" ${st(2.6, "#e4d9fb", 0.9)}/>${forks ? `<path d="${forks}" ${st(1.1, "#e4d9fb", 0.7)}/>` : ""}<path d="${path(main)}" ${st(1, "#ffffff", 1)}/>
      <path d="${sparks}" ${st(0.9, "#ffffff", 0.9)}/>`;
    }
    // charging animation of the BMS-screen ring: 20 sectors of 18 deg, from 12 o'clock; ceil(remaining/total) of them are drawn one after another, then it starts over.
    // Up to 2 sectors the arc is red; from the 3rd one it is green and the last sector fades from green to blue. A timer (not a frame loop) steps it, and only while charging.
    _ringTick() {
      clearTimeout(this._rgT);
      this._rgT = null;
      if (!this.shadowRoot || ST.editing > 0 || this._hidden()) return;
      const now = performance.now();
      let next = Infinity;
      this.shadowRoot.querySelectorAll(".dsp:not(.off)").forEach((d) => {
        const n = +d.style.getPropertyValue("--rn") || 0, st = +d.style.getPropertyValue("--rst") || 75, act = d.classList.contains("act");
        if (act && n) {
          if (!d._nx || now >= d._nx) {
            d._c = d._c >= n ? 1 : (d._c || 0) + 1;
            d._nx = now + st;
          }
          next = Math.min(next, d._nx);
        } else d._c = 0;
        const c = !n ? 0 : act ? Math.min(d._c, n) : n, key = c + "/" + n;
        if (d._rk === key) return;
        d._rk = key;
        const arc = d.querySelector(".rng");
        if (arc) {
          arc.setAttribute("stroke-dasharray", `${Math.min(245, c * 12.25).toFixed(2)} 245`);
          arc.setAttribute("stroke", c <= 2 ? "#e0453a" : "#4ee07e");
        }
        d.querySelectorAll(".sgt").forEach((e, j) => {
          if (c <= 2) {
            e.style.display = "none";
            return;
          }
          e.style.display = "inline";
          e.setAttribute("stroke-dashoffset", (-((c - 1) * 12.25 + j * 2.0417)).toFixed(3));
        });
      });
      if (next < Infinity) this._rgT = setTimeout(() => this._ringTick(), Math.max(20, next - performance.now()));
    }
    // ---- the pack drawing of one battery, enlarged: the live element itself moves into a popup (so every animation keeps running) and goes back on close
    _openPack(i, pkw) {
      const strip = pkw.querySelector(".pk2");
      if (!strip || this._pp) return;
      const a = strip.getBoundingClientRect(), ph = document.createElement("div");
      ph.style.height = a.height + "px";
      pkw.insertBefore(ph, strip);
      const bk = html(
        `<div class="ppopbk"><button class="dpx" title="${tt("close")}">\u2715</button><div class="pp"></div></div>`
      );
      bk.querySelector(".pp").appendChild(strip);
      ["wheel", "touchmove"].forEach((t) => bk.addEventListener(t, (e) => e.preventDefault(), { passive: false }));
      bk.onclick = (e) => {
        if (e.target === bk || e.target.closest(".dpx")) this._closePack();
      };
      this._pesc = (e) => {
        if (e.key === "Escape" && !this._pop) this._closePack();
      };
      document.addEventListener("keydown", this._pesc);
      this.shadowRoot.appendChild(bk);
      this._pp = { i, bk, strip, ph, pkw };
      this._flip(bk, strip, a, true);
    }
    _flip(bk, strip, from, open, done) {
      const b = strip.getBoundingClientRect();
      if (!strip.animate || !from.width || matchMedia("(prefers-reduced-motion:reduce)").matches) {
        done && done();
        return;
      }
      const s = from.width / b.width, dx = from.left + from.width / 2 - (b.left + b.width / 2), dy = from.top + from.height / 2 - (b.top + b.height / 2), small = { transform: `translate(${dx}px,${dy}px) scale(${s})` }, big = { transform: "none" };
      bk.animate(
        open ? [{ backgroundColor: "rgba(0,0,0,0)" }, { backgroundColor: "rgba(0,0,0,.78)" }] : [{ backgroundColor: "rgba(0,0,0,.78)" }, { backgroundColor: "rgba(0,0,0,0)" }],
        { duration: 1e3, fill: "both" }
      );
      const an = strip.animate(open ? [small, big] : [big, small], {
        duration: 1e3,
        easing: "cubic-bezier(.25,.6,.2,1)",
        fill: "both"
      });
      if (done) an.onfinish = done;
    }
    _closePack(now) {
      const p = this._pp;
      if (!p || p.closing) return;
      p.closing = true;
      if (this._pesc) {
        document.removeEventListener("keydown", this._pesc);
        this._pesc = null;
      }
      const end = () => {
        p.strip.getAnimations().forEach((a) => a.cancel());
        p.pkw.insertBefore(p.strip, p.ph);
        p.ph.remove();
        p.bk.remove();
        if (this._pp === p) this._pp = null;
        this._visSync();
      };
      if (now || !p.ph.isConnected) {
        end();
        return;
      }
      this._flip(p.bk, p.strip, p.ph.getBoundingClientRect(), false, end);
    }
    _toggleDisp(i) {
      const ci = this._grp ? this._grp.order[this._sel || 0] : i, sid = this._id(this._cfg.batteries[ci], "display_always_on", "switch"), ss = this._hass.states[sid];
      if (!ss) return;
      const want = ss.state === "on" ? "off" : "on";
      (this._dp = this._dp || {})[ci] = { want, t: performance.now() };
      if (this._grp) this._vOff = want === "off";
      this._hass.callService("switch", "turn_" + want, { entity_id: sid });
      this._lastU = performance.now();
      this._update();
    }
    _dpv(i, cur) {
      const p = this._dp && this._dp[i];
      if (!p) return cur;
      if (cur === p.want || performance.now() - p.t > 6e3) {
        delete this._dp[i];
        return cur;
      }
      return p.want;
    }
    // show the new screen state at once; HA confirms a moment later
    _openDisp(i, strip) {
      ST.lang = this._lang || ST.lang;
      this._closeDisp();
      const src = strip.querySelector(".dsp"), bk = html(
        `<div class="dpopbk"><button class="dpx" title="${tt("close")}">\u2715</button>
          <div class="pk2 dp${this._slim() ? " slim" : ""}">
            <svg class="dpsvg" viewBox="${this._slim() ? "43.5 45.5 526 355" : "0 0 610 423"}">
            </svg>
          </div>
        </div>`
      );
      const svg = bk.querySelector("svg");
      svg.innerHTML = src.outerHTML;
      svg.firstChild.removeAttribute("transform");
      svg.querySelectorAll("title").forEach((t) => !t.closest(".pwr") && t.remove());
      {
        const cp = svg.querySelector("clipPath"), gl = svg.querySelector(".gl");
        if (cp && gl) {
          cp.id += "P";
          gl.setAttribute("clip-path", `url(#${cp.id})`);
        }
        svg.querySelectorAll("clipPath rect, .dsp > rect:first-of-type").forEach((e) => {
          e.setAttribute("rx", 15);
          e.setAttribute("ry", 15);
        });
      }
      bk.querySelector(".dp").dataset.st = strip.dataset.st;
      bk.onclick = (e) => {
        const go = e.target.closest("[data-go]");
        {
          const lm = bk.querySelector(".lmenu");
          if (lm && !e.target.closest(".lmenu") && !(go && go.dataset.go === "lang")) lm.remove();
        }
        if (e.target.closest(".pwr")) this._toggleDisp(i);
        else if (go && go.dataset.go === "lang") this._langMenu(bk);
        else if (go) {
          if (go.dataset.pk !== void 0) {
            this._sel = +go.dataset.pk;
            this._vOff = false;
            if (this._data) this._updSimple(this._data);
          }
          bk.querySelector(".dsp").setAttribute("data-pg", go.dataset.go);
        } else if (e.target === bk || e.target.closest(".dpx")) this._closeDisp();
      };
      ["wheel", "touchmove"].forEach((t) => bk.addEventListener(t, (e) => e.preventDefault(), { passive: false }));
      this._esc = (e) => {
        if (e.key === "Escape") this._closeDisp();
      };
      document.addEventListener("keydown", this._esc);
      this.shadowRoot.appendChild(bk);
      this._pop = { i, el: bk, from: src };
      this._syncPop(src);
      this._ringTick();
      this._grow(bk, src, true);
    }
    _grow(bk, src, open, done) {
      const dp = bk.querySelector(".dp"), a = src.getBoundingClientRect(), b = dp.getBoundingClientRect();
      if (!dp.animate || !a.width || matchMedia("(prefers-reduced-motion:reduce)").matches) {
        done && done();
        return;
      }
      const s = a.width / b.width, dx = a.left + a.width / 2 - (b.left + b.width / 2), dy = a.top + a.height / 2 - (b.top + b.height / 2), small = { transform: `translate(${dx}px,${dy}px) scale(${s})` }, big = { transform: "none" }, o = { duration: 1e3, easing: "cubic-bezier(.25,.6,.2,1)", fill: "both" };
      bk.animate(
        open ? [{ backgroundColor: "rgba(0,0,0,0)" }, { backgroundColor: "rgba(0,0,0,.78)" }] : [{ backgroundColor: "rgba(0,0,0,.78)" }, { backgroundColor: "rgba(0,0,0,0)" }],
        { duration: 1e3, fill: "both" }
      );
      const an = dp.animate(open ? [small, big] : [big, small], o);
      if (done) an.onfinish = done;
    }
    _closeDisp() {
      if (this._pop && !this._pop.closing && this._pop.from && this._pop.from.isConnected) {
        const p = this._pop;
        p.closing = true;
        this._grow(p.el, p.from, false, () => {
          p.el.remove();
          if (this._pop === p) this._pop = null;
          this._afterClose();
        });
      } else if (this._pop) {
        this._pop.el.remove();
        this._pop = null;
        this._afterClose();
      }
      if (this._esc) {
        document.removeEventListener("keydown", this._esc);
        this._esc = null;
      }
    }
    _syncPop(src) {
      const p = this._pop;
      if (!p) return;
      const dst = p.el.querySelector(".dsp");
      if (!dst) return;
      dst._ci = src._ci;
      {
        const a = src.querySelector(".pwr title"), b = dst.querySelector(".pwr title");
        if (a && b && b.textContent !== a.textContent) b.textContent = a.textContent;
      }
      this._stgFill(dst);
      ["class", "style"].forEach((a) => {
        const v = src.getAttribute(a) || "";
        if (dst.getAttribute(a) !== v) dst.setAttribute(a, v);
      });
      ["bb", "bo"].forEach((cl) => {
        const d2 = dst.querySelectorAll("." + cl);
        src.querySelectorAll("." + cl).forEach((e, k) => {
          const o = d2[k];
          if (!o) return;
          ["fill", "stroke"].forEach((a2) => {
            const v = e.getAttribute(a2);
            if (v !== o.getAttribute(a2) && v !== null) o.setAttribute(a2, v);
          });
        });
      });
      src.querySelectorAll("[data-d]").forEach((e) => {
        if (e === src) return;
        const d = dst.querySelector(`[data-d="${e.dataset.d}"]`);
        if (!d) return;
        if (d.textContent !== e.textContent) d.textContent = e.textContent;
        (/^bal[th]?$/.test(e.dataset.d) ? ["fill", "stroke", "stroke-dasharray", "d", "class", "x", "y", "transform"] : ["fill", "stroke", "stroke-dasharray"]).forEach((a) => {
          const v = e.getAttribute(a);
          if (v !== null && v !== d.getAttribute(a)) d.setAttribute(a, v);
        });
      });
    }
    _ctrlButtons(ct, i) {
      ST.lang = this._lang || ST.lang;
      const base = this._cfg.batteries[i], list = [
        ["charging", "\u26A1", tt("sw_charge"), tt("sw_charge_n")],
        ["discharging", "\u{1F50C}", tt("sw_discharge"), tt("sw_discharge_n")],
        ["balancer", "\u2696", tt("sw_balance"), tt("sw_balance_n")]
      ];
      if (base.heating !== false && this._hass && this._hass.states[this._id(base, "heating", "switch")])
        list.push(["heating", "\u{1F525}", tt("sw_heat"), tt("sw_heat_n")]);
      ct.innerHTML = "";
      ct.style.setProperty("--n", list.length);
      list.forEach(([k, ic, l, nm]) => {
        const e = html(`<div class="sw" data-sw="${k}"><i class="ic">${ic}</i><span class="tx">${l}</span></div>`);
        e.onclick = () => this._askSwitch(ct, i, k, nm);
        ct.appendChild(e);
      });
    }
    // a switch only changes after an explicit "yes" (auto-cancels after 8 s)
    _askSwitch(ct, i, k, nm) {
      ST.lang = this._lang || ST.lang;
      const b = this._cfg.batteries[i], id = this._id(b, k, "switch"), st = this._hass.states[id], on = !!st && st.state === "on";
      ct.innerHTML = "";
      const box = html(
        `<div class="confirm"><span>${tt(on ? "confirm_off" : "confirm_on", { what: nm, name: "<b>" + (b.name || b.entity_base) + "</b>" })}</span>
        <button class="yes">${tt(on ? "yes_off" : "yes_on")}</button>
        <button class="no">${tt("cancel")}</button>
      </div>`
      );
      ct.appendChild(box);
      const back = () => {
        clearTimeout(box._t);
        this._ctrlButtons(ct, i);
      };
      box.querySelector(".no").onclick = back;
      box.querySelector(".yes").onclick = () => {
        this._hass.callService("switch", on ? "turn_off" : "turn_on", { entity_id: id });
        back();
      };
      box._t = setTimeout(back, 8e3);
    }
    // the card must not get shorter while it is being refreshed, not even for a moment: on iPhone, a page that shrinks under the scroll
    // position pulls the view up and leaves it there. The height is released after the new content has been laid out and painted.
    _holdHeight() {
      const h = this.offsetHeight;
      if (h) this.style.minHeight = h + "px";
      cancelAnimationFrame(this._hr);
      this._hr = requestAnimationFrame(() => this._hr = requestAnimationFrame(() => this.style.minHeight = ""));
    }
    _update() {
      if (!this._built || !this._hass || ST.editing > 0 && this._shown || this._hidden()) return;
      ST.lang = this._lang || ST.lang;
      const d = this._data = this._compute();
      const sig = this._hass ? Object.values(this._cfg.victron || {}).concat((this._cfg.batteries || []).map((b) => this._id(b, "heating", "switch"))).map((id) => {
        const x = id && this._hass.states[id];
        return x ? x.state : "";
      }).join("|") + JSON.stringify(d) : "";
      if (sig && sig === this._dsig && this._shown && !this._pop && !this._pp) return;
      this._dsig = sig;
      this._holdHeight();
      this._updSimple(d);
      this._updVictron();
      this._shown = true;
    }
  };
  customElements.define("jk-bms-battery-card", JkBatteryCard);

  // src/editor-styles.js
  var ECSS = `
  :host {
    display: block;
  }
  .row {
    display: flex;
    gap: 8px;
    align-items: center;
    margin-bottom: 8px;
    flex-wrap: wrap;
  }
  .row > * {
    flex: 1;
    min-width: 120px;
  }
  input,
  select {
    background: var(--card-background-color, #222);
    color: var(--primary-text-color, #fff);
    border: 1px solid var(--divider-color, #555);
    border-radius: 8px;
    padding: 10px;
    font-size: 14px;
    width: 100%;
    box-sizing: border-box;
  }
  h4 {
    margin: 16px 0 8px;
    font-weight: 600;
    color: var(--primary-text-color);
  }
  .btn {
    cursor: pointer;
    flex: 0 0 auto;
    min-width: 0;
    background: var(--primary-color, #03a9f4);
    color: #fff;
    border: none;
    border-radius: 8px;
    padding: 9px 14px;
    font-size: 13px;
    width: auto;
  }
  .btn.ghost {
    background: transparent;
    color: var(--primary-text-color);
    border: 1px solid var(--divider-color, #555);
  }
  .btn.del {
    background: transparent;
    color: #ff6b6b;
    border: 1px solid #ff6b6b;
  }
  .chk {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 6px 0 10px;
    font-size: 14px;
    color: var(--primary-text-color);
  }
  .chk input {
    width: auto;
  }
  .dd {
    position: relative;
  }
  .ddb {
    width: 100%;
    text-align: left;
    padding: 10px 28px 10px 10px;
    border-radius: 8px;
    border: 1px solid var(--divider-color, #555);
    background: var(--card-background-color, #222);
    color: var(--primary-text-color, #fff);
    font: inherit;
    font-size: 14px;
    cursor: pointer;
    position: relative;
  }
  .ddb::after {
    content: "\u25BE";
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    opacity: 0.7;
  }
  .ddl {
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    z-index: 30;
    margin-top: 2px;
    max-height: 230px;
    overflow: auto;
    background: var(--card-background-color, #222);
    border: 1px solid var(--divider-color, #555);
    border-radius: 8px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
  }
  .ddi {
    padding: 9px 12px;
    cursor: pointer;
    font-size: 14px;
    color: var(--primary-text-color, #fff);
  }
  .ddi:hover {
    background: rgba(127, 127, 127, 0.22);
  }
  .ddi.on {
    background: rgba(143, 180, 201, 0.28);
  }
  details {
    margin: 10px 0;
  }
  summary {
    cursor: pointer;
    font-weight: 600;
    color: var(--primary-text-color);
    padding: 6px 0;
  }
  .hint {
    font-size: 12px;
    color: var(--secondary-text-color);
    margin: 4px 0 10px;
  }
  .bat {
    border: 1px solid var(--divider-color, #555);
    border-radius: 12px;
    padding: 10px 12px 4px;
    margin-bottom: 12px;
  }
  .bh {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 10px;
  }
  .bh .tt {
    flex: 1;
    font-weight: 600;
    color: var(--primary-text-color);
  }
  .badge {
    font-size: 12px;
    font-weight: 600;
    padding: 3px 10px;
    border-radius: 999px;
    background: var(--divider-color, #555);
    color: var(--primary-text-color);
  }
  .badge.m {
    background: #0ea5e9;
    color: #fff;
  }
  .badge.s {
    background: #f59e0b;
    color: #000;
  }
  .fld {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin-bottom: 10px;
    flex: 1;
    min-width: 150px;
  }
  .fld > span {
    font-size: 12px;
    color: var(--secondary-text-color);
  }
  .fg {
    display: flex;
    flex-wrap: wrap;
    gap: 0 10px;
  }
`;

  // src/editor.js
  var lab = (n) => ({
    title: tt("lbl_title"),
    cells: tt("lbl_cells"),
    temps: tt("lbl_temps"),
    glare: tt("lbl_glare"),
    language: tt("lbl_language")
  })[n] || (String(n).startsWith("v_") ? "Victron \u2013 " + tt("vt_" + n.slice(2)) : n);
  var VIC_KEYS = [...VIC_EXTRA, ...VIC_TILES].map((t) => t.k);
  var NUMD = ["sensor", "number"];
  var BAT_DOM = {
    total_battery_capacity: "number",
    balance_starting_voltage: "number",
    balance_trigger_voltage: "number",
    online_status: "binary_sensor",
    charging: "switch",
    discharging: "switch",
    balancer: "switch",
    heating: "switch"
  };
  var batDom = (k) => BAT_DOM[k] || "sensor";
  var batSel = (k) => ({ entity: { domain: BAT_DOM[k] === "number" ? NUMD : BAT_DOM[k] ? [BAT_DOM[k]] : NUMD } });
  var batGroups = (n, t) => [
    [
      "eg_main",
      [
        "total_voltage",
        "current",
        "power",
        "state_of_charge",
        "state_of_health",
        "capacity_remaining",
        "total_battery_capacity",
        "charging_cycles"
      ]
    ],
    [
      "eg_cellsum",
      [
        "max_cell_voltage",
        "min_cell_voltage",
        "max_voltage_cell",
        "min_voltage_cell",
        "delta_cell_voltage",
        "average_cell_voltage",
        "balancer_bitmask"
      ]
    ],
    ["eg_temps", [...Array.from({ length: t }, (_, i) => "temperature_sensor_" + (i + 1)), "power_tube_temperature"]],
    ["eg_cellv", Array.from({ length: n }, (_, i) => "cell_voltage_" + (i + 1))],
    ["eg_cellr", Array.from({ length: n }, (_, i) => "cell_resistance_" + (i + 1))],
    ["eg_switches", ["charging", "discharging", "balancer", "heating"]],
    [
      "eg_other",
      [
        "balance_starting_voltage",
        "balance_trigger_voltage",
        "online_status",
        "errors",
        "hardware_version",
        "software_version",
        "total_runtime_formatted",
        "charge_status",
        "operation_status"
      ]
    ]
  ];
  var batLabel = (k) => {
    const m = /^(cell_voltage|cell_resistance|temperature_sensor)_(\d+)$/.exec(k);
    if (m) return tt("ek_" + m[1], { n: m[2] });
    const tr = tt("ek_" + k);
    if (tr !== "ek_" + k) return tr;
    const s = k.replace(/_/g, " ");
    return s.charAt(0).toUpperCase() + s.slice(1);
  };
  var stable = (o) => JSON.stringify(
    o,
    (k, v) => v && typeof v === "object" && !Array.isArray(v) ? Object.fromEntries(
      Object.keys(v).sort().map((x) => [x, v[x]])
    ) : v
  );
  var cfgSig = (c) => {
    const { type, ...r } = c || {};
    return stable(r);
  };
  var JkBatteryCardEditor = class extends HTMLElement {
    connectedCallback() {
      ST.editing++;
      this._on = true;
      CARDS.forEach((c) => {
        if (!c._pvw && inPreview(c)) {
          c._pvw = true;
          c._built = false;
          c._pvwShow();
        }
      });
    }
    // a card that sits in the editor preview becomes a stub
    disconnectedCallback() {
      if (this._on) {
        this._on = false;
        ST.editing = Math.max(0, ST.editing - 1);
        if (!ST.editing) CARDS.forEach((c) => c._wake && c._wake());
      }
      clearTimeout(this._et);
    }
    setConfig(config) {
      const sig = cfgSig(config);
      if (sig === this._sig && this._config) return;
      this._sig = sig;
      this._config = { ...config, batteries: (config.batteries || []).map((b) => ({ ...b })) };
      if (this._hass) this._render();
    }
    set hass(h) {
      const first = !this._hass;
      this._hass = h;
      const t = performance.now();
      if (t - (this._ft || 0) > 1e4) {
        this._ft = t;
        if (this._form) this._form.hass = h;
        if (this._vform) this._vform.hass = h;
        (this._sf || []).forEach((f) => f.hass = h);
      }
      if (first && this._config) this._render();
    }
    // every state change of HA used to re-render ~30 entity pickers: that froze the editor
    _dd(sel, root) {
      if (!root._ddc) {
        root._ddc = 1;
        root.addEventListener(
          "click",
          () => root.querySelectorAll(".ddl").forEach((x) => {
            x.hidden = true;
          })
        );
      }
      const w = document.createElement("div"), b = document.createElement("button"), l = document.createElement("div");
      w.className = "dd";
      b.type = "button";
      b.className = "ddb";
      l.className = "ddl";
      l.hidden = true;
      sel.style.display = "none";
      const sync = () => {
        const o = sel.options[sel.selectedIndex];
        b.textContent = o ? o.text : "";
        b.disabled = sel.disabled;
        b.style.opacity = sel.disabled ? 0.5 : "";
      };
      sel._sync = sync;
      b.onclick = (e) => {
        e.stopPropagation();
        if (sel.disabled) return;
        const open = l.hidden;
        root.querySelectorAll(".ddl").forEach((x) => {
          x.hidden = true;
        });
        if (!open) return;
        l.innerHTML = "";
        [...sel.options].forEach((o) => {
          const it = document.createElement("div");
          it.className = "ddi" + (o.value === sel.value ? " on" : "");
          it.textContent = o.text;
          it.onclick = (ev) => {
            ev.stopPropagation();
            l.hidden = true;
            if (sel.value !== o.value) {
              sel.value = o.value;
              sync();
              sel.dispatchEvent(new Event("change", { bubbles: true }));
            }
          };
          l.appendChild(it);
        });
        l.hidden = false;
      };
      w.append(b, l);
      sel.after(w);
      sync();
    }
    _emit() {
      clearTimeout(this._et);
      this._et = setTimeout(() => {
        const cfg = JSON.parse(JSON.stringify(this._config));
        this._sig = cfgSig(cfg);
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: cfg }, bubbles: true, composed: true }));
      }, 150);
    }
    // the manual sensors of one battery: a collapsed section with collapsed groups. Home Assistant's entity pickers (ha-form) are heavy: dozens of them at
    // once take 20-30 s, so the pickers of a group are only created when that group is opened. Without ha-form (or when it draws nothing) plain inputs with a list of entities are used
    _sensorsUI(b, i) {
      const d = document.createElement("details");
      d.className = "bsd";
      d.innerHTML = `<summary>${tt("ed_sensors")}</summary><div class="hint">${tt("ed_sensors_hint")}</div><div class="bsf"></div>`;
      const dflt = (k) => stdId(b, k, batDom(k)), cur = (k) => b.entities && b.entities[k] || (this._hass && this._hass.states[dflt(k)] ? dflt(k) : ""), sleep = (ms) => new Promise((r) => setTimeout(r, ms)), slot = () => d.querySelector(".bsf");
      const dims = () => {
        const n = +(b.cells ?? this._config.cells ?? 16) <= 8 ? 8 : 16, t = +(b.temps ?? this._config.temps ?? 4);
        return batGroups(n, t).filter((g) => g[1].length);
      };
      const commit = (v) => {
        const ent = {};
        Object.entries(v || {}).forEach(([k, x]) => {
          if (x && x !== dflt(k)) ent[k] = x;
        });
        const old = { ...b.entities || {} };
        if (old.display_always_on) ent.display_always_on = old.display_always_on;
        if (stable(old) === stable(ent)) return false;
        if (Object.keys(ent).length) b.entities = ent;
        else delete b.entities;
        this._emit();
        return true;
      };
      let all = {};
      const plainFields = (box, keys) => {
        const ids = this._hass ? Object.keys(this._hass.states) : [], list = (k) => batDom(k) === "switch" ? "s" : batDom(k) === "binary_sensor" ? "b" : "n", dl = (id, pre) => `<datalist id="${id}">${ids.filter((x) => pre.some((p) => x.startsWith(p))).map((x) => `<option value="${x}">`).join("")}</datalist>`;
        box.innerHTML = dl(`bl${i}n`, ["sensor.", "number."]) + dl(`bl${i}s`, ["switch."]) + dl(`bl${i}b`, ["binary_sensor."]) + keys.map(
          (k) => `<label class="fld"><span>${batLabel(k)}</span><input class="bsi" data-k="${k}" list="bl${i}${list(k)}" placeholder="${dflt(k)}"></label>`
        ).join("");
        box.querySelectorAll(".bsi").forEach((inp) => {
          inp.value = all[inp.dataset.k] || "";
          inp.onchange = () => {
            all[inp.dataset.k] = inp.value.trim();
            commit(all);
          };
        });
      };
      const build = (usePlain) => {
        all = Object.fromEntries(
          dims().flatMap((g) => g[1]).map((k) => [k, cur(k)])
        );
        slot().innerHTML = "";
        dims().forEach(([t, keys]) => {
          const g = document.createElement("details");
          g.innerHTML = `<summary>${tt(t)} <small>(${keys.length})</small></summary><div class="gb"></div>`;
          const gb = g.querySelector(".gb");
          let built = false;
          g.addEventListener("toggle", async () => {
            if (!g.open || built) return;
            built = true;
            if (usePlain) return plainFields(gb, keys);
            const wait = document.createElement("div");
            wait.className = "hint";
            wait.textContent = tt("ed_loading");
            gb.appendChild(wait);
            await sleep(40);
            const f = document.createElement("ha-form");
            try {
              this._sf.add(f);
              f.hass = this._hass;
              f.computeLabel = (s) => batLabel(s.name);
              f.schema = keys.map((k) => ({ name: k, selector: batSel(k) }));
              f.data = Object.fromEntries(keys.map((k) => [k, all[k]]));
              f.addEventListener("value-changed", (e) => {
                e.stopPropagation();
                const v = e.detail.value || {};
                f.data = v;
                Object.assign(all, v);
                commit(all);
              });
              gb.appendChild(f);
              await Promise.race([f.updateComplete, sleep(4e3)]);
              await sleep(400);
            } catch (e) {
            }
            wait.remove();
            if (d.isConnected && !(f.shadowRoot && f.shadowRoot.childElementCount)) {
              this._sf.delete(f);
              plainFields(gb, keys);
            }
          });
          slot().appendChild(g);
        });
      };
      let mode = null;
      d._rebuild = () => {
        if (mode !== null) build(mode === "plain");
      };
      d.addEventListener("toggle", async () => {
        if (!d.open || mode !== null) return;
        mode = "pending";
        try {
          if (!customElements.get("ha-form") && window.loadCardHelpers) {
            const h = await Promise.race([window.loadCardHelpers(), sleep(3e3)]);
            if (h && h.createCardElement)
              await Promise.race([h.createCardElement({ type: "entities", entities: [] }), sleep(3e3)]);
          }
          if (customElements.get("ha-form")) await Promise.race([customElements.whenDefined("ha-form"), sleep(1e3)]);
        } catch (e) {
        }
        if (!d.isConnected) return;
        mode = customElements.get("ha-form") ? "ha" : "plain";
        build(mode === "plain");
      });
      return d;
    }
    async _render() {
      if (!this._config) return;
      const root = this.shadowRoot || this.attachShadow({ mode: "open" }), token = this._tok = (this._tok || 0) + 1, tok2 = token;
      ST.lang = pickLang(this._config.language, this._hass && this._hass.language);
      if (ST.lang !== "en" && !I18N[ST.lang])
        loadLang(ST.lang).then((ok) => {
          if (ok && tok2 === this._tok && !root.activeElement) this._render();
        });
      root.innerHTML = `<style>${ECSS}</style><div id="form"></div><h4>${tt("ed_batteries")}</h4><div id="bats"></div>
    <div class="row">
      <button class="btn" id="det">\u{1F50D} ${tt("ed_detect")}</button>
      <button class="btn ghost" id="add">${tt("ed_add")}</button>
    </div>
    <div class="hint" id="dh">
    </div>
    <h4>${tt("ed_victron")}</h4>
    <div class="row">
      <button class="btn ghost" id="vdet">\u{1F50D} ${tt("ed_vdetect")}</button>
    </div>
    <details id="vd">
      <summary>${tt("ed_vsummary")}</summary>
      <div id="vf">
      </div>
    </details>`;
      this._vform = null;
      this._sf = /* @__PURE__ */ new Set();
      const detected = this._hass ? discoverBatteries(this._hass) : [];
      root.querySelector("#dh").textContent = this._hass ? tt("ed_found", { n: detected.length }) : "";
      const bats = root.querySelector("#bats");
      const bl = this._config.batteries, mi = bl.findIndex((x) => x.role === "master"), hasG = mi >= 0 && bl.length >= 2, ord = hasG ? grpOrder(bl, mi) : [];
      bl.forEach((b, i) => {
        const row = document.createElement("div"), opts = [...detected], pos = ord.indexOf(i);
        row.className = "bat";
        if (b.entity_base && !opts.find((d) => d.entity_base === b.entity_base))
          opts.push({ name: b.entity_base, entity_base: b.entity_base });
        const badge = !hasG ? `<span class="badge">${tt("ed_independent")}</span>` : pos === 0 ? `<span class="badge m">Master</span>` : `<span class="badge s">Slave ${b.slave || pos}</span>`;
        const defId = stdId({ ...b, entity_base: b.entity_base || "jk_bms_bms" + i }, "display_always_on", "switch"), swIds = this._hass ? Object.keys(this._hass.states).filter((x) => x.startsWith("switch.") && /display/.test(x)) : [];
        row.innerHTML = `<div class="bh"><span class="tt">${tt("ed_battery_n", { n: i + 1 })}</span>${badge}<button class="btn del" title="${tt("ed_delete")}">\u2715</button>
      </div>
      <div class="fg"><label class="fld"><span>${tt("ed_name")}</span><input class="nm" placeholder="${tt("ed_name_ph")}"></label>
      <label class="fld"><span>${tt("ed_entity")}</span>
        <select class="sel">
          <option value="">${tt("ed_choose")}</option>${opts.map((d) => `<option value="${d.entity_base}">${d.entity_base}</option>`).join("")}</select>
      </label>
      </div>
      <div class="fg"><label class="fld"><span>${tt("ed_integration")}</span>
        <select class="intg">${Object.entries(INTEGRATIONS).map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select>
      </label></div>
      <div class="fg"><label class="fld"><span>${tt("lbl_cells")}</span><select class="b-cells">${[.../* @__PURE__ */ new Set([8, 16])].sort((x, y) => x - y).map((v) => `<option value="${v}">${v}</option>`).join("")}</select>
        </label>
        <label class="fld"><span>${tt("lbl_temps")}</span>
          <select class="b-temps">${[0, 1, 2, 3, 4].map((v) => `<option value="${v}">${v}</option>`).join("")}</select>
        </label>
        <label class="fld b-rowsw"><span>${tt("ed_rows")}</span>
          <select class="b-rows"><option value="2">${tt("ed_rows_2")}</option><option value="1">${tt("ed_rows_1")}</option></select>
        </label>
        </div>
      <label class="chk"><input class="b-heat" type="checkbox"> ${tt("ed_heating")}</label>
      <div class="fg"><label class="fld"><span>${tt("ed_cell1")}</span><select class="lay">${[
          ["top-left", tt("pos_tl")],
          ["top-right", tt("pos_tr")],
          ["bottom-left", tt("pos_bl")],
          ["bottom-right", tt("pos_br")]
        ].map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>
      <label class="fld"><span>${tt("ed_role")}</span>
        <select class="role">
          <option value="">${tt("ed_independent")}</option>
          <option value="master">Master</option>${Array.from({ length: 16 }, (_, k) => `<option value="slave:${k + 1}">Slave ${k + 1}</option>`).join("")}</select>
      </label>
      </div>
      <div class="fg">
        <label class="fld"><span>${tt("ed_display")}</span><input class="ds" title="${tt("ed_display_hint")}" list="dl${i}" placeholder="${defId}"><datalist id="dl${i}">${swIds.map((x) => `<option value="${x}">`).join("")}</datalist>
          </label>
        </div>`;
        const nm = row.querySelector(".nm"), sel = row.querySelector(".sel"), lay = row.querySelector(".lay"), role = row.querySelector(".role"), ds = row.querySelector(".ds");
        const sd = this._sensorsUI(b, i);
        row.appendChild(sd);
        nm.value = b.name || "";
        sel.value = b.entity_base || "";
        row.querySelector(".intg").value = b.integration || "esphome";
        lay.value = b.layout || (i === 1 ? "bottom-left" : "top-left");
        role.value = b.role === "master" ? "master" : b.slave ? "slave:" + b.slave : b.role === "slave" ? "slave:" + (pos > 0 ? pos : 1) : "";
        ds.value = b.entities && b.entities.display_always_on || (this._hass && this._hass.states[defId] ? defId : "");
        {
          const bc = row.querySelector(".b-cells"), bt = row.querySelector(".b-temps"), bh = row.querySelector(".b-heat"), br = row.querySelector(".b-rows"), showRows = () => {
            const eight = +(b.cells ?? this._config.cells ?? 16) <= 8;
            row.querySelector(".b-rowsw").style.display = eight ? "" : "none";
            lay.disabled = eight && b.rows === 1;
            if (lay._sync) lay._sync();
          };
          br.value = b.rows === 1 ? "1" : "2";
          br.onchange = (e) => {
            if (+e.target.value === 1) b.rows = 1;
            else delete b.rows;
            showRows();
            this._emit();
          };
          showRows();
          bh.checked = b.heating !== false;
          bh.onchange = (e) => {
            if (e.target.checked) delete b.heating;
            else b.heating = false;
            this._emit();
          };
          bc.value = +(b.cells ?? this._config.cells ?? 16) <= 8 ? "8" : "16";
          bt.value = String(b.temps ?? this._config.temps ?? 4);
          bc.onchange = (e) => {
            b.cells = +e.target.value;
            if (b.cells > 8) delete b.rows;
            showRows();
            sd._rebuild();
            this._emit();
          };
          bt.onchange = (e) => {
            b.temps = +e.target.value;
            sd._rebuild();
            this._emit();
          };
        }
        lay.onchange = (e) => {
          b.layout = e.target.value;
          this._emit();
        };
        role.onchange = (e) => {
          const v = e.target.value, B = this._config.batteries;
          if (v === "master") {
            B.forEach((o) => {
              if (o.role === "master") {
                o.role = "slave";
              }
            });
            b.role = "master";
            delete b.slave;
          } else if (v.startsWith("slave:")) {
            b.role = "slave";
            b.slave = +v.slice(6);
          } else {
            delete b.role;
            delete b.slave;
          }
          this._emit();
          this._render();
        };
        nm.oninput = (e) => {
          b.name = e.target.value;
          this._emit();
        };
        sel.onchange = (e) => {
          b.entity_base = e.target.value;
          const d = detected.find((x) => x.entity_base === b.entity_base);
          if (d && d.integration) b.integration = d.integration;
          if (d && !b.name) {
            b.name = d.name;
            nm.value = d.name;
          }
          this._emit();
        };
        row.querySelector(".intg").onchange = (e) => {
          if (e.target.value === "esphome") delete b.integration;
          else b.integration = e.target.value;
          this._emit();
          this._render();
        };
        ds.onchange = (e) => {
          const v = e.target.value.trim();
          b.entities = { ...b.entities || {} };
          if (v && v !== defId) b.entities.display_always_on = v;
          else delete b.entities.display_always_on;
          if (!Object.keys(b.entities).length) delete b.entities;
          this._emit();
        };
        row.querySelector(".del").onclick = () => {
          this._config.batteries.splice(i, 1);
          this._emit();
          this._render();
        };
        bats.appendChild(row);
        row.querySelectorAll("select").forEach((sl) => this._dd(sl, root));
      });
      root.querySelector("#det").onclick = () => {
        const have = new Set(this._config.batteries.map((b) => b.entity_base));
        detected.filter((d) => !have.has(d.entity_base)).forEach((d) => this._config.batteries.push({ ...d }));
        this._emit();
        this._render();
      };
      root.querySelector("#add").onclick = () => {
        this._config.batteries.push({ name: "", entity_base: "" });
        this._emit();
        this._render();
      };
      root.querySelector("#vdet").onclick = () => {
        if (!this._hass) return;
        const cur = Object.fromEntries(Object.entries(this._config.victron || {}).filter(([, x]) => x));
        this._config.victron = { ...discoverVictron(this._hass), ...cur };
        this._emit();
        this._render();
      };
      const ent = { entity: { domain: "sensor" } }, c0 = this._config, slot = root.querySelector("#form");
      this._form = null;
      slot.innerHTML = `<div class="fg">
      <label class="fld"><span>${tt("lbl_title")}</span><input class="f-title" placeholder="">
      </label>
    <label class="fld"><span>${tt("lbl_language")}</span><select class="f-lang"><option value="auto">${tt("lang_auto")}</option>${Object.entries(
        ST.langList || { en: "English", fr: "Fran\xE7ais", de: "Deutsch", it: "Italiano", es: "Espa\xF1ol", ro: "Rom\xE2n\u0103" }
      ).map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label></div>
    <label class="fld"><span>${tt("lbl_view")}</span>
      <select class="f-view">
        <option value="full">${tt("view_full")}</option>
        <option value="screen">${tt("view_screen")}</option>
      </select>
    </label>${c0.view === "screen" ? `<label class="chk"><input class="f-scells" type="checkbox"> ${tt("lbl_scells")}</label>` + (c0.screen_cells ? "" : `<label class="fld"><span>${tt("lbl_vpage")}</span>
      <select class="f-vpage">
        <option value="group">${tt("vpage_group")}</option>
        <option value="cells">${tt("vpage_cells")}</option>
      </select>
    </label>`) : ""}
    <label class="fld"><span>${tt("scr_st_ver")}</span>
      <select class="f-sver">
        <option value="1">${tt("sver_1")}</option>
        <option value="2">${tt("sver_2")}</option>
      </select>
    </label>
${c0.view === "screen" ? "" : `    <label class="fld"><span>${tt("lbl_zoompos")}</span>
      <select class="f-zoompos">
        <option value="right">${tt("pos_right")}</option>
        <option value="left">${tt("pos_left")}</option>
      </select>
    </label>`}
    <label class="fld"><span>${tt("lbl_perf")}</span>
      <select class="f-perf">
        <option value="auto">${tt("perf_auto")}</option>
        <option value="full">${tt("perf_full")}</option>
        <option value="lite">${tt("perf_lite")}</option>
      </select>
    </label>
    <label class="chk"><input class="f-glare" type="checkbox"> ${tt("lbl_glare")}</label>
    <label class="chk"><input class="f-btnall" type="checkbox"> ${tt("lbl_btnall")}</label>
    <label class="chk"><input class="f-cellres" type="checkbox"> ${tt("lbl_cellres")}</label>`;
      const q2 = (k) => slot.querySelector(k);
      q2(".f-title").value = c0.title || "";
      q2(".f-lang").value = c0.language || "auto";
      q2(".f-glare").checked = c0.glare !== false;
      q2(".f-btnall").checked = c0.button_all_pages !== false;
      q2(".f-btnall").onchange = (ev) => {
        if (ev.target.checked) delete this._config.button_all_pages;
        else this._config.button_all_pages = false;
        this._emit();
      };
      q2(".f-cellres").checked = c0.cell_resistance !== false;
      q2(".f-cellres").onchange = (ev) => {
        if (ev.target.checked) delete this._config.cell_resistance;
        else this._config.cell_resistance = false;
        this._emit();
      };
      q2(".f-sver").value = c0.screen_version === 2 ? "2" : "1";
      q2(".f-sver").onchange = (e) => {
        if (e.target.value === "2") this._config.screen_version = 2;
        else delete this._config.screen_version;
        this._emit();
      };
      if (q2(".f-zoompos")) {
        q2(".f-zoompos").value = c0.zoom_button === "left" ? "left" : "right";
        q2(".f-zoompos").onchange = (e) => {
          if (e.target.value === "left") this._config.zoom_button = "left";
          else delete this._config.zoom_button;
          this._emit();
        };
      }
      q2(".f-perf").value = c0.performance || "auto";
      q2(".f-view").value = c0.view === "screen" ? "screen" : "full";
      q2(".f-view").onchange = (e) => {
        if (e.target.value === "screen") this._config.view = "screen";
        else {
          delete this._config.view;
          delete this._config.view_page;
          delete this._config.screen_cells;
        }
        this._emit();
        this._render();
      };
      if (q2(".f-scells")) {
        q2(".f-scells").checked = !!c0.screen_cells;
        q2(".f-scells").onchange = (ev) => {
          if (ev.target.checked) this._config.screen_cells = true;
          else delete this._config.screen_cells;
          this._emit();
          this._render();
        };
      }
      if (q2(".f-vpage")) {
        q2(".f-vpage").value = c0.view_page === "cells" ? "cells" : "group";
        q2(".f-vpage").onchange = (e) => {
          if (e.target.value === "cells") this._config.view_page = "cells";
          else delete this._config.view_page;
          this._emit();
        };
      }
      q2(".f-perf").onchange = (e) => {
        if (e.target.value === "auto") delete this._config.performance;
        else this._config.performance = e.target.value;
        this._emit();
      };
      q2(".f-title").oninput = (e) => {
        if (e.target.value) this._config.title = e.target.value;
        else delete this._config.title;
        this._emit();
      };
      if (!ST.langList)
        loadLangList().then((list) => {
          const sel = q2(".f-lang");
          if (!sel || !list || root.activeElement === sel) return;
          sel.innerHTML = `<option value="auto">${tt("lang_auto")}</option>` + Object.entries(list).map(([v, l]) => `<option value="${v}">${l}</option>`).join("");
          sel.value = c0.language || "auto";
          if (sel._sync) sel._sync();
        });
      q2(".f-lang").onchange = (e) => {
        if (e.target.value === "auto") delete this._config.language;
        else this._config.language = e.target.value;
        this._emit();
        this._render();
      };
      q2(".f-glare").onchange = (e) => {
        this._config.glare = e.target.checked;
        this._emit();
      };
      slot.querySelectorAll("select").forEach((sl) => this._dd(sl, root));
      const vd = root.querySelector("#vd");
      vd.addEventListener("toggle", async () => {
        if (!vd.open || vd._b) return;
        vd._b = 1;
        try {
          if (!customElements.get("ha-form") && window.loadCardHelpers) {
            const h = await window.loadCardHelpers();
            await h.createCardElement({ type: "entities", entities: [] });
          }
        } catch (e) {
        }
        if (token !== this._tok) return;
        const vf = document.createElement("ha-form");
        this._vform = vf;
        vf.schema = VIC_KEYS.map((k) => ({ name: "v_" + k, selector: ent }));
        vf.data = Object.fromEntries(VIC_KEYS.map((k) => ["v_" + k, (this._config.victron || {})[k] || ""]));
        vf.hass = this._hass;
        vf.computeLabel = (s2) => lab(s2.name);
        vf.addEventListener("value-changed", (e) => {
          e.stopPropagation();
          const d = e.detail.value, victron = {};
          Object.entries(d || {}).forEach(([k, x]) => {
            if (x) victron[k.slice(2)] = x;
          });
          const cur = Object.fromEntries(Object.entries(this._config.victron || {}).filter(([, x]) => x));
          if (stable(cur) === stable(victron)) return;
          vf.data = d;
          this._config = { ...this._config, victron };
          this._emit();
        });
        root.querySelector("#vf").appendChild(vf);
      });
    }
  };
  customElements.define("jk-bms-battery-card-editor", JkBatteryCardEditor);

  // src/index.js
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "jk-bms-battery-card",
    name: "JK-BMS Battery",
    description: "JK-BMS battery bank: 3D scene, per-battery view, cells with voltage and resistance",
    preview: false
  });
  console.info(
    `%c JK-BMS-BATTERY %c v${VERSION} \xB7 ${Object.keys(I18N).length} languages bundled `,
    "background:#0ea5e9;color:#fff",
    "background:#111;color:#8fb4c9"
  );
})();
