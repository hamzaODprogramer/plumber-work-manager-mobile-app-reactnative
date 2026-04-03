import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { Colors, Spacing, Typography } from '../../constants/design';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Link } from 'expo-router';
import { Button } from '../../components/ui/Button';

export default function WorksScreen() {
  const [activeTab, setActiveTab] = useState('Today');
  const tabs = ['Today', 'Upcoming', 'Completed'];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleSection}>
          <View style={styles.avatarPlaceholder}>
            <MaterialIcons name="person" size={24} color={Colors.surface} />
          </View>
          <Text style={styles.headerTitle}>Works</Text>
        </View>
        <View style={styles.headerActions}>
          <MaterialIcons name="search" size={28} color={Colors.textMuted} />
          <MaterialIcons name="tune" size={28} color={Colors.textMuted} />
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity 
            key={tab} 
            onPress={() => setActiveTab(tab)}
            style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Job Card 1 */}
        <Card style={styles.jobCard}>
          <View style={styles.jobHeader}>
            <Text style={styles.jobTitle}>Eleanor Fitzroy</Text>
            <Badge label="Pending" variant="warning" icon={<MaterialIcons name="circle" size={8} color="#b45309" />} />
          </View>
          <View style={styles.jobTime}>
            <MaterialIcons name="schedule" size={16} color={Colors.textMuted} />
            <Text style={styles.jobTimeText}>09:30 AM - 11:00 AM</Text>
          </View>
          <Text style={styles.jobDesc}>
            Emergency leak repair under the kitchen sink. Requires replacement of PVC trap an...
          </Text>
          
          <View style={styles.jobFooter}>
            <View style={styles.toolIconRow}>
              <View style={styles.miniIconBg}><MaterialIcons name="build" size={14} color={Colors.primary} /></View>
              <View style={styles.miniIconBg}><MaterialIcons name="highlight" size={14} color={Colors.primary} /></View>
              <View style={styles.miniIconBg}><MaterialIcons name="receipt" size={14} color={Colors.primary} /></View>
            </View>
            <Link href="/job/1" style={styles.startJobText}>
              Start Job <MaterialIcons name="arrow-forward" size={16} />
            </Link>
          </View>
        </Card>

        {/* Job Card 2 */}
        <Card style={styles.jobCard}>
          <View style={styles.jobHeader}>
            <Text style={styles.jobTitle}>Marcus Thorne</Text>
            <Badge label="Done" variant="success" icon={<MaterialIcons name="check-circle" size={8} color={Colors.success} />} />
          </View>
          <View style={styles.jobTime}>
            <MaterialIcons name="event" size={16} color={Colors.textMuted} />
            <Text style={styles.jobTimeText}>12:45 PM - 02:15 PM</Text>
          </View>
          <Text style={styles.jobDesc}>
            Routine water heater maintenance and pressure valve testing. Customer requested digital invoice.
          </Text>
          
          <View style={styles.jobFooter}>
            <View style={styles.toolIconRow}>
              <View style={styles.miniIconBg}><MaterialIcons name="build" size={14} color={Colors.primary} /></View>
              <View style={styles.miniIconBg}><MaterialIcons name="format-paint" size={14} color={Colors.primary} /></View>
            </View>
            <Text style={styles.invoicedText}>Invoiced</Text>
          </View>
        </Card>

        {/* Empty State */}
        <View style={styles.emptyState}>
          <View style={styles.illustrationPlaceholder}>
            <FontAwesome5 name="user-astronaut" size={64} color={Colors.textMuted} />
          </View>
          <Text style={styles.emptyTitle}>No more jobs today!</Text>
          <Text style={styles.emptyDesc}>You've cleared the queue. Time to relax or check your tools.</Text>
          <Button title="View Schedule" variant="primary" style={styles.viewScheduleBtn} textStyle={{ color: Colors.primary }} />
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    marginBottom: Spacing.md,
  },
  titleSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#374151',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    ...Typography.header,
    color: Colors.primary,
  },
  headerActions: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  tabBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#e5e7eb', // gray-200
  },
  tabBtnActive: {
    backgroundColor: Colors.primary,
  },
  tabText: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontWeight: '600',
  },
  tabTextActive: {
    color: Colors.surface,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  jobCard: {
    borderRadius: 20,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  jobTitle: {
    ...Typography.title,
    color: '#111827', // darker gray
  },
  jobTime: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: Spacing.sm,
  },
  jobTimeText: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  jobDesc: {
    ...Typography.body,
    color: Colors.textMuted,
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  jobFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  toolIconRow: {
    flexDirection: 'row',
    gap: 8,
  },
  miniIconBg: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startJobText: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.primary,
  },
  invoicedText: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: Spacing.xl,
    padding: Spacing.xl,
  },
  illustrationPlaceholder: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  emptyTitle: {
    ...Typography.header,
    color: '#111827',
    marginBottom: Spacing.sm,
  },
  emptyDesc: {
    ...Typography.body,
    color: Colors.textMuted,
    textAlign: 'center',
    marginBottom: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  viewScheduleBtn: {
    backgroundColor: Colors.primaryLight,
  }
});
