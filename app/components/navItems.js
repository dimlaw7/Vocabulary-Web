import {
  HomeIcon,
  PlusIcon,
  StudyIcon,
  WordsIcon,
  ChartIcon,
  SettingsIcon,
} from "./Icons";

const HOME = { href: "/dashboard", label: "Home", Icon: HomeIcon };
const LEARN = { href: "/study", label: "Learn", Icon: StudyIcon };
const WORDS = {
  href: "/words",
  label: "My words",
  tabLabel: "Words",
  Icon: WordsIcon,
  matches: ["/words", "/edit-word"],
};
const ADD = { href: "/add-word", label: "Add words", Icon: PlusIcon };
const PROGRESS = { href: "/progress", label: "Progress", Icon: ChartIcon };

export const SIDEBAR_ITEMS = [HOME, LEARN, WORDS, ADD, PROGRESS];

export const SETTINGS_ITEM = {
  href: "/settings",
  label: "Settings",
  Icon: SettingsIcon,
};

// Mobile tab bar: Add is the raised centre button
export const TAB_ITEMS = [
  HOME,
  LEARN,
  { ...ADD, center: true },
  WORDS,
  PROGRESS,
];

export function isActive(pathname, item) {
  return (item.matches || [item.href]).some((prefix) =>
    pathname.startsWith(prefix),
  );
}
