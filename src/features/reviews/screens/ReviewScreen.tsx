import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { colors, radius, spacing, typography } from '@shared/theme';
import { TopBar, Button, Toast } from '@shared/components';
import { reviewService } from '../services/reviewService';

export interface ReviewScreenProps {
  restaurantName?: string;
  orderId?: string;
  restaurantId?: number;
  onBack?: () => void;
  onSubmitSuccess?: () => void;
}

export const ReviewScreen = ({
  restaurantName = 'Spice Garden',
  orderId = 'FG-28471',
  restaurantId = 1,
  onBack,
  onSubmitSuccess = () => {},
}: ReviewScreenProps) => {
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string>('');

  const getRatingLabel = (stars: number): string => {
    switch (stars) {
      case 1:
        return 'Terrible 😠';
      case 2:
        return 'Bad 🙁';
      case 3:
        return 'Okay 😐';
      case 4:
        return 'Great 🙂';
      case 5:
      default:
        return 'Excellent 🎉';
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const res = await reviewService.submitReview({
        restaurantId,
        orderId,
        rating,
        comment,
      });

      if (res.success) {
        setToastMsg(res.message);
        setTimeout(() => {
          onSubmitSuccess();
        }, 1200);
      }
    } catch (err: any) {
      setToastMsg(err?.message || 'Submission failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <TopBar title="Write a Review" onBackPress={onBack} />

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
        {/* Restaurant & Order Header */}
        <View style={styles.headerCard}>
          <Text style={styles.restName}>{restaurantName}</Text>
          <Text style={styles.orderId}>Order #{orderId}</Text>
        </View>

        {/* Star Rating Selector */}
        <View style={styles.ratingSection}>
          <Text style={styles.sectionTitle}>How was your food?</Text>
          <View style={styles.starRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Pressable
                key={star}
                onPress={() => setRating(star)}
                style={styles.starBtn}
                accessibilityRole="button"
                accessibilityLabel={`${star} star rating`}>
                <Text
                  style={[
                    styles.starIcon,
                    star <= rating ? styles.starFilled : styles.starEmpty,
                  ]}>
                  ★
                </Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.ratingLabel}>{getRatingLabel(rating)}</Text>
        </View>

        {/* Review Text Input */}
        <View style={styles.inputSection}>
          <Text style={styles.sectionTitle}>Write your review</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Share details of your experience — taste, packaging, delivery..."
            placeholderTextColor={colors.textTertiary}
            multiline
            numberOfLines={5}
            value={comment}
            onChangeText={setComment}
            accessibilityLabel="Review comment input"
          />
        </View>

        {/* Photos Attachment Section */}
        <View style={styles.photoSection}>
          <Text style={styles.sectionTitle}>Add Photos (Optional)</Text>
          <View style={styles.photoRow}>
            <View style={styles.addPhotoBox}>
              <Text style={styles.photoIcon}>📷</Text>
              <Text style={styles.photoText}>Add Photo</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Submit Button */}
      <View style={styles.footer}>
        <Button
          title="Submit Review"
          onPress={handleSubmit}
          loading={isSubmitting}
          variant="primary"
          style={styles.submitBtn}
        />
      </View>

      <Toast message={toastMsg} visible={!!toastMsg} type="success" />
    </View>
  );
};

export default ReviewScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scroll: {
    flex: 1,
  },
  headerCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  restName: {
    ...typography.heading2,
    color: colors.textPrimary,
  },
  orderId: {
    ...typography.bodySm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  ratingSection: {
    alignItems: 'center',
    marginTop: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  sectionTitle: {
    ...typography.heading3,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  starRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  starBtn: {
    padding: spacing.xs,
  },
  starIcon: {
    fontSize: 42,
  },
  starFilled: {
    color: colors.accent,
  },
  starEmpty: {
    color: colors.border,
  },
  ratingLabel: {
    ...typography.titleLg,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  inputSection: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.xl,
  },
  textArea: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    ...typography.bodyLg,
    color: colors.textPrimary,
    minHeight: 120,
    textAlignVertical: 'top',
  },
  photoSection: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    marginBottom: 100,
  },
  photoRow: {
    flexDirection: 'row',
    marginTop: spacing.xs,
  },
  addPhotoBox: {
    width: 90,
    height: 90,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoIcon: {
    fontSize: 24,
  },
  photoText: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  submitBtn: {
    width: '100%',
  },
});
