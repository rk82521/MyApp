import * as RNLocalize from "react-native-localize";
import I18n from "i18n-js";
import en from "./locales/en";
import hi from "./locales/hi";

I18n.fallbacks = true;
I18n.translations = { en, hi };

// helper to set locale from a code
export function setLocale(locale) {
  I18n.locale = locale;
}

export function getLocale() {
  return I18n.locale;
}

export default I18n;
