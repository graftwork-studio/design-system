import * as a11yAddonAnnotations from "@storybook/addon-a11y/preview";
import { setProjectAnnotations } from "@storybook/react-vite";
import * as projectAnnotations from "./preview.js";

// Contrast is checked in every theme by tests/stories.spec.ts, which knows about the
// accepted exceptions. axe can't filter by token here, so this run leaves it out.
const contrastCheckedElsewhere = {
  parameters: { a11y: { config: { rules: [{ id: "color-contrast", enabled: false }] } } },
};

setProjectAnnotations([a11yAddonAnnotations, projectAnnotations, contrastCheckedElsewhere]);
