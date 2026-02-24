import Svg, { Circle, Path } from 'react-native-svg';

import { colors } from '../../theme';

type BrandMarkProps = {
  color?: string;
  size?: number;
};

export function BrandMark({ color = colors.brandGreen, size = 84 }: BrandMarkProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <Circle cx="32" cy="10" r="2.5" fill={color} />
      <Path d="M32 12V18" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <Path
        d="M20 26C20 20.5 24.5 16 30 16H34C39.5 16 44 20.5 44 26V30"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <Circle cx="26" cy="26" r="2" fill={color} />
      <Circle cx="38" cy="26" r="2" fill={color} />
      <Path
        d="M4 44C4 37.4 9.4 32 16 32C22.6 32 28 37.4 28 44C28 50.6 22.6 56 16 56C9.4 56 4 50.6 4 44Z"
        stroke={color}
        strokeWidth="3.5"
      />
      <Path
        d="M36 44C36 37.4 41.4 32 48 32C54.6 32 60 37.4 60 44C60 50.6 54.6 56 48 56C41.4 56 36 50.6 36 44Z"
        stroke={color}
        strokeWidth="3.5"
      />
      <Path d="M16 44L32 32L48 44" stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M16 44L32 56L48 44" stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

