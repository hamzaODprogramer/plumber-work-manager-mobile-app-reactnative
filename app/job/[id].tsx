import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { Colors, Spacing, Typography } from '../../constants/design';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export default function JobDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Custom Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={Colors.textMuted} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Job Details</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.doneBtn}>
          <Text style={styles.doneBtnText}>Done</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Main Job Card */}
        <Card style={styles.mainCard}>
          <View style={styles.activeBadge}>
            <Text style={styles.activeBadgeText}>ACTIVE JOB</Text>
          </View>
          
          <Text style={styles.jobTitle}>Mr. Smith - Sink Repair</Text>
          
          <View style={styles.infoRow}>
            <MaterialIcons name="location-on" size={20} color={Colors.textMuted} />
            <Text style={styles.infoText}>1245 Maplewood Avenue, Suite 4B</Text>
          </View>
          <View style={styles.infoRow}>
            <MaterialIcons name="phone" size={20} color={Colors.textMuted} />
            <Text style={styles.infoText}>(555) 012-3456</Text>
          </View>

          <View style={styles.actionsRow}>
            <TouchableOpacity style={styles.quickAction}>
              <MaterialIcons name="call" size={24} color={Colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <MaterialIcons name="navigation" size={24} color={Colors.primary} />
            </TouchableOpacity>
          </View>
        </Card>

        {/* Work Description */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Work Description</Text>
        </View>
        <View style={styles.descBox}>
          <Text style={styles.descText}>
            Leaking pipe under the kitchen sink, needs replacement. Customer reported water pooling in the cabinet since yesterday. Bring standard PVC replacement kit and sealant.
          </Text>
        </View>

        {/* Assigned Tools */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Assigned Tools</Text>
          <Text style={styles.itemCount}>4 Items</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.toolsScroll} contentContainerStyle={styles.toolsScrollContent}>
          
          {/* Tool Card 1 */}
          <Card style={styles.assignedToolCard}>
            <View style={styles.toolIconWrap}>
              <FontAwesome5 name="wrench" size={24} color="#b45309" />
            </View>
            <Text style={styles.assignedToolTitle}>Pipe Wrench</Text>
            <Text style={styles.assignedToolSub}>Heavy Duty 14"</Text>
          </Card>

          {/* Tool Card 2 */}
          <Card style={styles.assignedToolCard}>
            <View style={styles.toolIconWrap}>
              <FontAwesome5 name="hammer" size={24} color="#b45309" />
            </View>
            <Text style={styles.assignedToolTitle}>Plunger</Text>
            <Text style={styles.assignedToolSub}>Suction Force</Text>
          </Card>
          
          {/* Invisible Spacer */}
          <View style={{ width: Spacing.lg }} />
        </ScrollView>

        {/* Timer UI */}
        <View style={styles.timerContainer}>
          <View style={styles.timerCircle}>
            <Text style={styles.elapsedLabel}>ELAPSED TIME</Text>
            <Text style={styles.timerValue}>01:24:05</Text>
            <View style={styles.liveIndicator}>
              <MaterialIcons name="circle" size={10} color="#ea580c" />
              <Text style={styles.liveText}>Live</Text>
            </View>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Complete Button */}
      <View style={styles.footerContainer}>
        <Button 
          title="Complete Work" 
          icon={<MaterialIcons name="check-circle" size={24} color={Colors.surface} />}
          onPress={() => {}} 
          style={styles.completeBtn}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  backBtn: {
    padding: Spacing.sm,
  },
  headerTitle: {
    ...Typography.title,
    color: Colors.primary,
  },
  doneBtn: {
    backgroundColor: Colors.primaryLight,
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 16,
  },
  doneBtnText: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.primary,
  },
  scrollContent: {
    paddingTop: Spacing.md,
  },
  mainCard: {
    marginHorizontal: Spacing.lg,
    padding: Spacing.lg,
    borderRadius: 24,
    marginBottom: Spacing.xl,
  },
  activeBadge: {
    backgroundColor: Colors.primaryLight,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: Spacing.sm,
  },
  activeBadgeText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '700',
  },
  jobTitle: {
    ...Typography.header,
    color: '#111827',
    marginBottom: Spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  infoText: {
    ...Typography.body,
    color: '#374151',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.md,
  },
  quickAction: {
    flex: 1,
    backgroundColor: Colors.primaryLight,
    paddingVertical: Spacing.md,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    ...Typography.title,
    color: '#111827',
  },
  itemCount: {
    ...Typography.body,
    color: Colors.primary,
  },
  descBox: {
    marginHorizontal: Spacing.lg,
    backgroundColor: Colors.primaryLight,
    opacity: 0.8,
    padding: Spacing.lg,
    borderRadius: 20,
    marginBottom: Spacing.xl,
  },
  descText: {
    ...Typography.body,
    color: '#374151',
    lineHeight: 22,
  },
  toolsScroll: {
    marginBottom: Spacing.xl,
  },
  toolsScrollContent: {
    paddingLeft: Spacing.lg,
    gap: Spacing.md,
  },
  assignedToolCard: {
    width: 140,
    padding: Spacing.md,
    borderRadius: 20,
  },
  toolIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: Colors.secondaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  assignedToolTitle: {
    ...Typography.body,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  assignedToolSub: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  timerContainer: {
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  timerCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: Colors.primary,
    borderLeftColor: 'transparent',
    borderBottomColor: 'transparent',
    transform: [{ rotate: '45deg' }],
  },
  elapsedLabel: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '700',
    letterSpacing: 1,
    transform: [{ rotate: '-45deg' }],
    marginBottom: 4,
  },
  timerValue: {
    ...Typography.header,
    fontSize: 40,
    color: '#111827',
    transform: [{ rotate: '-45deg' }],
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    transform: [{ rotate: '-45deg' }],
    marginTop: 8,
  },
  liveText: {
    ...Typography.body,
    color: '#ea580c', // Dark orange
    fontWeight: '600',
  },
  footerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
    paddingBottom: Spacing.xl, // Safe area for phones without notches
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  completeBtn: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  }
});
