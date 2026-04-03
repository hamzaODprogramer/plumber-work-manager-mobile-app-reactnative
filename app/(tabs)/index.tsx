import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors, Spacing, Typography } from '../../constants/design';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Link } from 'expo-router';

export default function DashboardScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.profileSection}>
            <View style={styles.avatarPlaceholder}>
              <MaterialIcons name="person" size={24} color={Colors.surface} />
            </View>
            <Text style={styles.brandName}>PlumbFlow</Text>
          </View>
          <MaterialIcons name="notifications-none" size={28} color={Colors.textMuted} />
        </View>

        {/* Overview Cards */}
        <View style={styles.overviewRow}>
          <Card style={styles.overviewCard}>
            <Text style={styles.overviewLabel}>Today's Jobs</Text>
            <View style={styles.overviewData}>
              <Text style={styles.overviewValue}>3</Text>
              <MaterialIcons name="calendar-today" size={24} color={Colors.primary} />
            </View>
          </Card>
          <Card style={styles.overviewCard}>
             <Text style={styles.overviewLabel}>Tools Used</Text>
             <View style={styles.overviewData}>
               <Text style={styles.overviewValue}>8</Text>
               <MaterialIcons name="build" size={24} color={Colors.secondary} />
             </View>
          </Card>
        </View>

        {/* Today's Works List */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today's Works</Text>
          <Link href="/works" style={styles.viewAllText}>View all</Link>
        </View>

        <View style={styles.workList}>
          {/* Work Item 1 */}
          <Link href="/job/1" asChild>
            <Card style={styles.workItem}>
              <View style={styles.workIconContainer}>
                <MaterialIcons name="water-damage" size={24} color={Colors.primary} />
              </View>
              <View style={styles.workDetails}>
                <Text style={styles.workTitle}>Sink Repair</Text>
                <Text style={styles.workSubtitle}>Mr. Smith • 09:00 AM</Text>
              </View>
              <Badge label="Pending" variant="warning" />
            </Card>
          </Link>

          {/* Work Item 2 */}
          <Link href="/job/2" asChild>
            <Card style={styles.workItem}>
              <View style={[styles.workIconContainer, { backgroundColor: '#f3f4f6' }]}>
                <MaterialIcons name="home-repair-service" size={24} color={Colors.primary} />
              </View>
              <View style={styles.workDetails}>
                <Text style={styles.workTitle}>Pipe Leak</Text>
                <Text style={styles.workSubtitle}>City Mall • 11:30 AM</Text>
              </View>
              <Badge label="Done" variant="primary" />
            </Card>
          </Link>
        </View>

        {/* Spacer for bottom floating elements */}
        <View style={{ height: 160 }} />
      </ScrollView>

      {/* Floating Action Buttons */}
      <View style={styles.fabContainer}>
        <Button 
          title="Add New Work" 
          icon={<MaterialIcons name="add-circle" size={24} color={Colors.surface} />}
          onPress={() => {}}
          style={styles.actionBtn}
        />
        <Button 
          title="Add New Tool" 
          variant="secondary"
          icon={<MaterialIcons name="build" size={24} color={Colors.surface} />}
          onPress={() => {}}
          style={styles.actionBtn}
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
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    ...Typography.header,
    color: Colors.primary,
  },
  overviewRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  overviewCard: {
    flex: 1,
    padding: Spacing.lg,
    borderRadius: 20, // More rounded as per mockups
  },
  overviewLabel: {
    ...Typography.body,
    color: Colors.textMuted,
    marginBottom: Spacing.sm,
  },
  overviewData: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  overviewValue: {
    ...Typography.header,
    fontSize: 32,
    color: Colors.text,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.title,
    color: Colors.text,
  },
  viewAllText: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.primary,
  },
  workList: {
    gap: Spacing.md,
  },
  workItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: 20,
  },
  workIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  workDetails: {
    flex: 1,
  },
  workTitle: {
    ...Typography.title,
    color: Colors.text,
    marginBottom: 4,
  },
  workSubtitle: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  fabContainer: {
    position: 'absolute',
    bottom: 90, // Above the tab bar
    left: Spacing.lg,
    right: Spacing.lg,
    gap: Spacing.md,
  },
  actionBtn: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  }
});
