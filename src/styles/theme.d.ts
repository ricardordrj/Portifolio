import "styled-components";
import type { StyleClosetTheme } from "./theme";

declare module "styled-components" {
  export interface DefaultTheme extends StyleClosetTheme {}
}
