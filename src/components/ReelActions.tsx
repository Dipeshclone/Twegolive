













































import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Reel } from '../redux/reelsSlice';
import { COLORS, FONTS, SIZES } from '../constants';

interface ReelActionsProps {
  reel: Reel;
  onLike: () => void;
  onComment: () => void;
  onShare: () => void;
}

const ReelActions: React.FC<ReelActionsProps> = ({
  reel,
  onLike,
  onComment,
  onShare,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.actionButton} onPress={onLike}>
        <View style={styles.actionIcon}>
          <Text style={styles.iconText}>{reel.isLiked ? '' : ''}</Text>
        </View>
        <Text style={styles.actionText}>{reel.likes}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.actionButton} onPress={onComment}>
        <View style={styles.actionIcon}>
          <Text style={styles.iconText}></Text>
        </View>
        <Text style={styles.actionText}>{reel.comments}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.actionButton} onPress={onShare}>
        <View style={styles.actionIcon}>
          <Text style={styles.iconText}></Text>
        </View>
        <Text style={styles.actionText}>{reel.shares}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: SIZES.lg,
    bottom: 120,
    alignItems: 'center',
    gap: SIZES.lg,
  },
  actionButton: {
    alignItems: 'center',
    gap: SIZES.xs,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 20,
  },
  actionText: {
    color: COLORS.background,
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: FONTS.bold,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});

export default ReelActions;
