import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, TouchableOpacity, Alert } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { RootState, AppDispatch } from '../../../redux/store';
import { fetchReels, likeReel, setCurrentIndex, uploadReel } from '../../../redux/reelsSlice';
import { Reel } from '../../../redux/reelsSlice';
import VideoReel from '../../../components/VideoReel';
import ReelActions from '../../../components/ReelActions';
import { COLORS, FONTS, SIZES } from '../../../constants';
import { isRTL } from '../../../locales/i18n';

const { width, height } = Dimensions.get('window');

const ReelsScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();
  const { reels, currentIndex, loading, error } = useSelector((state: RootState) => state.reels);
  const { user } = useSelector((state: RootState) => state.auth);
  
  const flatListRef = useRef<FlatList>(null);
  const [viewableItems, setViewableItems] = useState<Reel[]>([]);

  useEffect(() => {
    // Load initial reels
    if (reels.length === 0) {
      dispatch(fetchReels(1));
    }
  }, [dispatch, reels.length]);

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      const currentItem = viewableItems[0];
      dispatch(setCurrentIndex(currentItem.index));
      setViewableItems(viewableItems.map((item: any) => item.item));
    }
  }).current;

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 50,
  };

  const handleLike = async (reelId: string) => {
    if (!user) {
      Alert.alert(t('common.error'), t('reels.loginToLike'));
      return;
    }
    dispatch(likeReel(reelId));
  };

  const handleComment = (reelId: string) => {
    Alert.alert(t('reels.comments'), t('reels.commentsComingSoon'));
  };

  const handleShare = (reelId: string) => {
    Alert.alert(t('reels.share'), t('reels.shareComingSoon'));
  };

  const handleUpload = () => {
    Alert.alert(t('reels.upload'), t('reels.uploadComingSoon'));
  };

  const loadMoreReels = () => {
    if (!loading && reels.length > 0) {
      dispatch(fetchReels(Math.floor(reels.length / 10) + 1));
    }
  };

  const renderReel = ({ item, index }: { item: Reel; index: number }) => (
    <View style={styles.reelContainer}>
      <VideoReel
        videoUrl={item.videoUrl}
        thumbnailUrl={item.thumbnailUrl}
        isPlaying={index === currentIndex}
        onLike={() => handleLike(item.id)}
        onComment={() => handleComment(item.id)}
        onShare={() => handleShare(item.id)}
        reel={item}
      />
      
      <View style={styles.reelInfo}>
        <Text style={styles.reelTitle}>{item.title}</Text>
        <Text style={styles.reelDescription}>{item.description}</Text>
        <Text style={styles.authorName}>@{item.author.username}</Text>
      </View>
      
      <ReelActions
        reel={item}
        onLike={() => handleLike(item.id)}
        onComment={() => handleComment(item.id)}
        onShare={() => handleShare(item.id)}
      />
    </View>
  );

  if (loading && reels.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>{t('reels.loading')}</Text>
      </View>
    );
  }

  if (reels.length === 0 && !loading) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>{t('reels.empty')}</Text>
        <TouchableOpacity style={styles.uploadButton} onPress={handleUpload}>
          <Text style={styles.uploadButtonText}>{t('reels.uploadFirst')}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[styles.container, isRTL() && styles.rtlContainer]}>
      <FlatList
        ref={flatListRef}
        data={reels}
        renderItem={renderReel}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={height}
        snapToAlignment="start"
        decelerationRate="fast"
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        onEndReached={loadMoreReels}
        onEndReachedThreshold={0.5}
        getItemLayout={(data, index) => ({
          length: height,
          offset: height * index,
          index,
        })}
      />
      
      {/* Upload FAB */}
      <TouchableOpacity style={styles.uploadFab} onPress={handleUpload}>
        <Text style={styles.uploadFabIcon}></Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.text,
  },
  rtlContainer: {
    // RTL specific styles can be added here
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  loadingText: {
    fontSize: 18,
    color: COLORS.textSecondary,
    fontFamily: FONTS.regular,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: SIZES.lg,
  },
  emptyText: {
    fontSize: 18,
    color: COLORS.textSecondary,
    fontFamily: FONTS.regular,
    marginBottom: SIZES.lg,
    textAlign: 'center',
  },
  uploadButton: {
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.md,
    padding: SIZES.md,
    alignItems: 'center',
  },
  uploadButtonText: {
    color: COLORS.background,
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: FONTS.bold,
  },
  reelContainer: {
    width: width,
    height: height,
    position: 'relative',
  },
  reelInfo: {
    position: 'absolute',
    bottom: 100,
    left: SIZES.lg,
    right: 80,
    zIndex: 1,
  },
  reelTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.background,
    marginBottom: SIZES.xs,
    fontFamily: FONTS.bold,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  reelDescription: {
    fontSize: 14,
    color: COLORS.background,
    marginBottom: SIZES.xs,
    fontFamily: FONTS.regular,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  authorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.background,
    fontFamily: FONTS.bold,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  uploadFab: {
    position: 'absolute',
    bottom: 100,
    right: SIZES.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  uploadFabIcon: {
    fontSize: 24,
  },
});

export default ReelsScreen;
