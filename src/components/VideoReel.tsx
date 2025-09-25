import React, { useRef, useEffect, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Video, ResizeMode, AVPlaybackStatus } from 'expo-av';
import { Reel } from '../redux/reelsSlice';
import { COLORS, SIZES } from '../constants';

const { width, height } = Dimensions.get('window');

interface VideoReelProps {
  videoUrl: string;
  thumbnailUrl?: string;
  isPlaying: boolean;
  onLike: () => void;
  onComment: () => void;
  onShare: () => void;
  reel: Reel;
}

const VideoReel: React.FC<VideoReelProps> = ({
  videoUrl,
  thumbnailUrl,
  isPlaying,
  onLike,
  onComment,
  onShare,
  reel,
}) => {
  const videoRef = useRef<Video>(null);
  const [status, setStatus] = useState<AVPlaybackStatus>({} as AVPlaybackStatus);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    if (isPlaying && videoRef.current) {
      videoRef.current.playAsync();
    } else if (!isPlaying && videoRef.current) {
      videoRef.current.pauseAsync();
    }
  }, [isPlaying]);

  const handlePlaybackStatusUpdate = (playbackStatus: AVPlaybackStatus) => {
    setStatus(playbackStatus);
    if (playbackStatus.isLoaded && !isVideoLoaded) {
      setIsVideoLoaded(true);
    }
  };

  const handleVideoPress = async () => {
    if (videoRef.current) {
      if (status.isLoaded && status.isPlaying) {
        await videoRef.current.pauseAsync();
      } else {
        await videoRef.current.playAsync();
      }
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.videoContainer} onPress={handleVideoPress}>
        <Video
          ref={videoRef}
          style={styles.video}
          source={{ uri: videoUrl }}
          resizeMode={ResizeMode.COVER}
          shouldPlay={isPlaying}
          isLooping
          onPlaybackStatusUpdate={handlePlaybackStatusUpdate}
          onLoad={() => setIsVideoLoaded(true)}
          onError={(error) => console.error('Video error:', error)}
        />
        
        {/* Play/Pause overlay */}
        {!isVideoLoaded && (
          <View style={styles.loadingOverlay}>
            <View style={styles.loadingSpinner} />
          </View>
        )}
        
        {status.isLoaded && !status.isPlaying && (
          <View style={styles.playOverlay}>
            <View style={styles.playButton}>
              <View style={styles.playIcon} />
            </View>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  videoContainer: {
    width: width,
    height: height,
    position: 'relative',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.text,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingSpinner: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: COLORS.background,
    borderTopColor: COLORS.primary,
    // Add rotation animation here
  },
  playOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    width: 0,
    height: 0,
    borderLeftWidth: 20,
    borderRightWidth: 0,
    borderTopWidth: 12,
    borderBottomWidth: 12,
    borderLeftColor: COLORS.primary,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    marginLeft: 4,
  },
});

export default VideoReel;
