import { StyleSheet, View } from 'react-native';
import Svg, { Defs, G, Pattern, Path, Rect } from 'react-native-svg';

import { colors } from '../../theme';

type PatternBackgroundProps = {
  opacity?: number;
};

export function PatternBackground({ opacity = 1 }: PatternBackgroundProps) {
  return (
    <View style={styles.container} pointerEvents="none">
      <Svg height="100%" width="100%" style={styles.svg}>
        <Defs>
          <Pattern id="helpmePattern" x="0" y="0" width="44" height="44" patternUnits="userSpaceOnUse">
            <G transform="translate(22 22) rotate(18)">
              <Path
                d="M -9 -4 C -9 -10, 9 -10, 9 -4 C 9 1, -9 1, -9 6 C -9 12, 9 12, 9 6"
                fill="none"
                stroke={colors.pattern}
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </G>
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#helpmePattern)" opacity={opacity} />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
  },
  svg: {
    ...StyleSheet.absoluteFillObject,
  },
});

