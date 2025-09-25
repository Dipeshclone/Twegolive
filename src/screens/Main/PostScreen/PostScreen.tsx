import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl, SafeAreaView, BackHandler } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { RootState, AppDispatch } from '../../../redux/store';
import { COLORS, FONTS, SIZES } from '../../../constants';
import { useNavigation } from '@react-navigation/native';
import { isRTL } from '../../../locales/i18n';

interface Post {
  id: string;
  title: string;
  content: string;
  author: {
    username: string;
    avatar?: string;
  };
  likes: number;
  comments: number;
  createdAt: string;
  imageUrl?: string;
}

const PostScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useTranslation();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    const onBackPress = () => {
      if (navigation.canGoBack()) {
        navigation.goBack();
        return true; // Prevent default back action
      }
      return false;
    };

    const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => subscription.remove();
  }, [navigation]);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      // Simulate API call
      const mockPosts: Post[] = [
        {
          id: '1',
          title: t('posts.welcomePost.title'),
          content: t('posts.welcomePost.content'),
          author: { username: 'admin', avatar: '' },
          likes: 42,
          comments: 8,
          createdAt: new Date().toISOString(),
        },
        {
          id: '2',
          title: t('posts.sunsetPost.title'),
          content: t('posts.sunsetPost.content'),
          author: { username: 'nature_lover', avatar: '' },
          likes: 128,
          comments: 23,
          createdAt: new Date(Date.now() - 3600000).toISOString(),
        },
      ];
      setPosts(mockPosts);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchPosts();
    setRefreshing(false);
  };

  useEffect(() => {
    fetchPosts();
  }, [t]);

  const renderPost = ({ item }: { item: Post }) => (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <Text style={styles.authorAvatar}>{item.author.avatar}</Text>
        <View style={styles.authorInfo}>
          <Text style={styles.authorName}>{item.author.username}</Text>
          <Text style={styles.postDate}>
            {new Date(item.createdAt).toLocaleDateString()}
          </Text>
        </View>
      </View>
      
      <Text style={styles.postTitle}>{item.title}</Text>
      <Text style={styles.postContent}>{item.content}</Text>
      
      <View style={styles.postActions}>
        <View style={styles.actionItem}>
          <Text style={styles.actionIcon}></Text>
          <Text style={styles.actionText}>{item.likes}</Text>
        </View>
        <View style={styles.actionItem}>
          <Text style={styles.actionIcon}></Text>
          <Text style={styles.actionText}>{item.comments}</Text>
        </View>
        <View style={styles.actionItem}>
          <Text style={styles.actionIcon}></Text>
          <Text style={styles.actionText}>{t('posts.actions.share')}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, isRTL() && styles.rtlContainer]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{t('posts.title')}</Text>
      </View>
      
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.postsList}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  rtlContainer: {
    // RTL specific styles can be added here
  },
  header: {
    padding: SIZES.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    fontFamily: FONTS.bold,
  },
  postsList: {
    padding: SIZES.lg,
  },
  postCard: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.md,
    padding: SIZES.lg,
    marginBottom: SIZES.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.md,
  },
  authorAvatar: {
    fontSize: 24,
    marginRight: SIZES.md,
  },
  authorInfo: {
    flex: 1,
  },
  authorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    fontFamily: FONTS.bold,
  },
  postDate: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontFamily: FONTS.regular,
  },
  postTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.sm,
    fontFamily: FONTS.bold,
  },
  postContent: {
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 24,
    marginBottom: SIZES.md,
    fontFamily: FONTS.regular,
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: SIZES.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 16,
    marginRight: SIZES.xs,
  },
  actionText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: FONTS.medium,
  },
});

export default PostScreen;
