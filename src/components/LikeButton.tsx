import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';
import { COLORS, FONTS, SIZES } from '../constants';

interface LikeButtonProps {
  isLiked: boolean;
  likesCount: number;
  onPress: () => void;
  size?: 'small' | 'medium' | 'large';
}

const LikeButton: React.FC<LikeButtonProps> = ({
  isLiked,
  likesCount,
  onPress,
  size = 'medium',
}) => {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    // Animate button press
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    onPress();
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          buttonSize: 32,
          iconSize: 16,
          textSize: 12,
        };
      case 'large':
        return {
          buttonSize: 56,
          iconSize: 24,
          textSize: 16,
        };
      default:
        return {
          buttonSize: 40,
          iconSize: 20,
          textSize: 14,
        };
    }
  };

  const { buttonSize, iconSize, textSize } = getSizeStyles();

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity style={styles.container} onPress={handlePress}>
        <View style={[styles.iconContainer, { width: buttonSize, height: buttonSize }]}>
          <Text style={[styles.icon, { fontSize: iconSize }]}>
            {isLiked ? '' : ''}
          </Text>
        </View>
        <Text style={[styles.count, { fontSize: textSize }]}>
          {likesCount}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: SIZES.xs,
  },
  iconContainer: {
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    // Icon styles are handled by fontSize
  },
  count: {
    color: COLORS.text,
    fontWeight: 'bold',
    fontFamily: FONTS.bold,
  },
});

export default LikeButton;
