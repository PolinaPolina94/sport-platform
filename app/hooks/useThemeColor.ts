/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { useColorScheme } from "@/app/hooks/useColorScheme";
import { COLORS } from "@/app/constants/colors";

export function useThemeColor(props: { light?: string; dark?: string }, colorName: keyof typeof COLORS) {
  const theme = useColorScheme() ?? "light";
  const colorFromProps = props[theme];

  if (colorFromProps) {
    return colorFromProps;
  } else {
    return COLORS[colorName];
  }
}
