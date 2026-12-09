import { EQ_TEXTS } from "@libretracks/shared/eq/eqTexts";
import { CHART_SOURCE_TEXTS } from "../../features/chartSources/chartSourceTexts";

import core from "./ru/core";
import live from "./ru/live";
import menus from "./ru/menus";
import rhythm from "./ru/rhythm";
import setlist from "./ru/setlist";
import projectTabs from "./ru/projectTabs";
import settings1 from "./ru/settings1";
import arrangement from "./ru/arrangement";
import shortcuts from "./ru/shortcuts";
import lyrics1 from "./ru/lyrics1";
import network from "./ru/network";
import redundancy from "./ru/redundancy";
import automation from "./ru/automation";
import analysis from "./ru/analysis";
import video from "./ru/video";
import misc from "./ru/misc";
import tutorial from "./ru/tutorial";
import projection from "./ru/projection";
import messages from "./ru/messages";
import settings2 from "./ru/settings2";
import ui1 from "./ru/ui1";
import ui2 from "./ru/ui2";

// Русская локализация. Ключи, которых здесь ещё нет, берутся из английской
// версии (fallbackLng: "en"), поэтому перевод можно наполнять по частям.
// Части лежат в папке ./ru и сливаются в один объект: `transport` есть в
// нескольких частях.
type Dict = { [key: string]: string | Dict };

function mergeDeep(...sources: Dict[]): Dict {
  const result: Dict = {};
  for (const source of sources) {
    for (const [key, value] of Object.entries(source)) {
      const current = result[key];
      if (
        typeof value === "object" &&
        value !== null &&
        typeof current === "object" &&
        current !== null
      ) {
        result[key] = mergeDeep(current, value);
      } else {
        result[key] = value;
      }
    }
  }
  return result;
}

const ru = mergeDeep(
  {
    eq: EQ_TEXTS.ru,
    chartSources: CHART_SOURCE_TEXTS.ru,
    transport: {
      settingsModal: {
        language: "Язык",
        languageSystemDefault: "Как в системе / System Default",
        languageEnglish: "English",
        languageSpanish: "Español",
        languageRussian: "Русский",
      },
      status: {
        settingsLanguageUpdated: "Язык изменён: {{name}}.",
        settingsLanguageSystem: "Язык интерфейса: как в системе.",
      },
    },
  } as Dict,
  core as Dict,
  menus as Dict,
  ui1 as Dict,
  ui2 as Dict,
  rhythm as Dict,
  live as Dict,
  setlist as Dict,
  projectTabs as Dict,
  settings1 as Dict,
  settings2 as Dict,
  messages as Dict,
  projection as Dict,
  tutorial as Dict,
  misc as Dict,
  video as Dict,
  analysis as Dict,
  automation as Dict,
  redundancy as Dict,
  network as Dict,
  lyrics1 as Dict,
  shortcuts as Dict,
  arrangement as Dict,
);

export default ru;
