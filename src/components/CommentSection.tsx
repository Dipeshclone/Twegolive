import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { COLORS, FONTS, SIZES } from '../constants';

interface Comment {
  id: string;
  text: string;
  author: {
    username: string;
    avatar?: string;
  };
  createdAt: string;
  likes: number;
}

interface CommentSectionProps {
  comments: Comment[];
  onAddComment: (text: string) => void;
  onLikeComment: (commentId: string) => void;
}

const CommentSection: React.FC<CommentSectionProps> = ({
  comments,
  onAddComment,
  onLikeComment,
}) => {
  const [newComment, setNewComment] = useState('');

  const handleSubmitComment = () => {
    if (newComment.trim()) {
      onAddComment(newComment.trim());
      setNewComment('');
    }
  };

  const renderComment = ({ item }: { item: Comment }) => (
    <View style={styles.commentItem}>
      <View style={styles.commentHeader}>
        <Text style={styles.authorAvatar}>{item.author.avatar || ''}</Text>
        <View style={styles.commentInfo}>
          <Text style={styles.authorName}>{item.author.username}</Text>
          <Text style={styles.commentText}>{item.text}</Text>
          <View style={styles.commentActions}>
            <Text style={styles.commentDate}>
              {new Date(item.createdAt).toLocaleDateString()}
            </Text>
            <TouchableOpacity onPress={() => onLikeComment(item.id)}>
              <Text style={styles.likeButton}> {item.likes}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Comments ({comments.length})</Text>
      </View>
      
      <FlatList
        data={comments}
        renderItem={renderComment}
        keyExtractor={(item) => item.id}
        style={styles.commentsList}
        showsVerticalScrollIndicator={false}
      />
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.commentInput}
          value={newComment}
          onChangeText={setNewComment}
          placeholder="Add a comment..."
          placeholderTextColor={COLORS.textSecondary}
          multiline
          maxLength={500}
        />
        <TouchableOpacity
          style={[styles.submitButton, !newComment.trim() && styles.submitButtonDisabled]}
          onPress={handleSubmitComment}
          disabled={!newComment.trim()}
        >
          <Text style={styles.submitButtonText}>Post</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: SIZES.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    fontFamily: FONTS.bold,
  },
  commentsList: {
    flex: 1,
    padding: SIZES.lg,
  },
  commentItem: {
    marginBottom: SIZES.lg,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  authorAvatar: {
    fontSize: 20,
    marginRight: SIZES.md,
  },
  commentInfo: {
    flex: 1,
  },
  authorName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
    fontFamily: FONTS.bold,
    marginBottom: SIZES.xs,
  },
  commentText: {
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 22,
    fontFamily: FONTS.regular,
    marginBottom: SIZES.xs,
  },
  commentActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.md,
  },
  commentDate: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontFamily: FONTS.regular,
  },
  likeButton: {
    fontSize: 12,
    color: COLORS.primary,
    fontFamily: FONTS.medium,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: SIZES.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    alignItems: 'flex-end',
    gap: SIZES.md,
  },
  commentInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: SIZES.md,
    padding: SIZES.md,
    fontSize: 16,
    color: COLORS.text,
    backgroundColor: COLORS.surface,
    fontFamily: FONTS.regular,
    maxHeight: 100,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.md,
    paddingHorizontal: SIZES.lg,
    paddingVertical: SIZES.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    color: COLORS.background,
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: FONTS.bold,
  },
});

export default CommentSection;
