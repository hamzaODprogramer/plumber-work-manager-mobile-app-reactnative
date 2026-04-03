import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { Colors, Spacing, Typography } from '../../constants/design';
import { Card } from '../../components/ui/Card';

export default function ToolsScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Tools</Text>
        <View style={styles.headerActions}>
          <MaterialIcons name="search" size={28} color={Colors.textMuted} />
          <View style={styles.addBtnContainer}>
            <MaterialIcons name="add" size={24} color={Colors.surface} />
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Inventory Summary */}
        <View style={styles.inventoryHeader}>
          <Text style={styles.inventorySub}>ACTIVE INVENTORY</Text>
          <View style={styles.inventoryCountRow}>
            <Text style={styles.inventoryNumber}>42</Text>
            <Text style={styles.inventoryText}>Tools in Truck</Text>
          </View>
        </View>

        {/* Tools Grid */}
        <View style={styles.toolsGrid}>
          {/* Tool Card 1 */}
          <Card style={styles.toolCard}>
            <View style={[styles.imagePlaceholder, { backgroundColor: '#4b5563' }]}>
              <FontAwesome5 name="wrench" size={40} color="#9ca3af" />
            </View>
            <View style={styles.toolTitleRow}>
              <Text style={styles.toolTitle} numberOfLines={2}>Pipe Wrench 18"</Text>
              <MaterialIcons name="edit" size={16} color={Colors.textMuted} />
            </View>
            <Text style={styles.qtyText}>Qty: 2</Text>
            <View style={[styles.statusBadge, { backgroundColor: Colors.primaryLight }]}>
              <MaterialIcons name="info" size={14} color={Colors.textMuted} />
              <Text style={[styles.statusText, { color: Colors.text }]}>Needs cleaning</Text>
            </View>
          </Card>

          {/* Tool Card 2 */}
          <Card style={styles.toolCard}>
            <View style={[styles.imagePlaceholder, { backgroundColor: '#fcd34d' }]}>
              <FontAwesome5 name="cut" size={40} color="#d97706" />
            </View>
            <View style={styles.toolTitleRow}>
              <Text style={styles.toolTitle} numberOfLines={2}>Pro Cutter</Text>
              <MaterialIcons name="edit" size={16} color={Colors.textMuted} />
            </View>
            <Text style={styles.qtyText}>Qty: 1</Text>
            <View style={[styles.statusBadge, { backgroundColor: Colors.secondaryLight }]}>
              <MaterialIcons name="warning" size={14} color="#b45309" />
              <Text style={[styles.statusText, { color: '#b45309' }]}>Blade dull</Text>
            </View>
          </Card>

          {/* Tool Card 3 */}
          <Card style={styles.toolCard}>
            <View style={[styles.imagePlaceholder, { backgroundColor: '#1f2937' }]}>
              <MaterialIcons name="build-circle" size={48} color="#f59e0b" />
            </View>
            <View style={styles.toolTitleRow}>
              <Text style={styles.toolTitle} numberOfLines={2}>Water Pump Pliers</Text>
              <MaterialIcons name="edit" size={16} color={Colors.textMuted} />
            </View>
            <Text style={styles.qtyText}>Qty: 3</Text>
            <View style={[styles.statusBadge, { backgroundColor: '#f3f4f6' }]}>
              <MaterialIcons name="check-circle" size={14} color={Colors.textMuted} />
              <Text style={[styles.statusText, { color: Colors.textMuted }]}>Ready</Text>
            </View>
          </Card>

          {/* Tool Card 4 */}
          <Card style={styles.toolCard}>
            <View style={[styles.imagePlaceholder, { backgroundColor: '#111827' }]}>
              <MaterialIcons name="whatshot" size={48} color="#ef4444" />
            </View>
            <View style={styles.toolTitleRow}>
              <Text style={styles.toolTitle} numberOfLines={2}>MAPP Gas Torch</Text>
              <MaterialIcons name="edit" size={16} color={Colors.textMuted} />
            </View>
            <Text style={styles.qtyText}>Qty: 1</Text>
            <View style={[styles.statusBadge, { backgroundColor: Colors.secondaryLight }]}>
              <MaterialIcons name="local-gas-station" size={14} color="#b45309" />
              <Text style={[styles.statusText, { color: '#b45309' }]}>Refill needed soon</Text>
            </View>
          </Card>
        </View>

        <View style={{ height: 180 }} />
      </ScrollView>

      {/* Floating Logs Container */}
      <View style={styles.logsContainer}>
        <View style={styles.logsContent}>
          <Text style={styles.logsTitle}>Inventory Logs</Text>
          <Text style={styles.logsSub}>Last updated 4 hours ago</Text>
        </View>
        <TouchableOpacity style={styles.reviewBtn}>
          <Text style={styles.reviewBtnText}>Review</Text>
        </TouchableOpacity>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    marginBottom: Spacing.md,
  },
  headerTitle: {
    ...Typography.header,
    color: Colors.primary,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  addBtnContainer: {
    backgroundColor: Colors.primary,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
  },
  inventoryHeader: {
    marginBottom: Spacing.lg,
    marginTop: Spacing.sm,
  },
  inventorySub: {
    ...Typography.caption,
    color: Colors.textMuted,
    letterSpacing: 1,
    marginBottom: 4,
  },
  inventoryCountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Spacing.sm,
  },
  inventoryNumber: {
    ...Typography.header,
    fontSize: 48,
    color: '#111827',
  },
  inventoryText: {
    ...Typography.title,
    color: '#374151',
  },
  toolsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  toolCard: {
    width: '47%',
    borderRadius: 20,
    padding: Spacing.sm,
  },
  imagePlaceholder: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  toolTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  toolTitle: {
    ...Typography.title,
    fontSize: 15,
    color: '#111827',
    flex: 1,
    paddingRight: 4,
  },
  qtyText: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '600',
    marginBottom: Spacing.md,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 8,
    borderRadius: 12,
    gap: 4,
  },
  statusText: {
    ...Typography.caption,
    flex: 1,
    lineHeight: 14,
  },
  logsContainer: {
    position: 'absolute',
    bottom: 90,
    left: Spacing.lg,
    right: Spacing.lg,
    backgroundColor: Colors.primary,
    borderRadius: 24,
    padding: Spacing.md,
    paddingHorizontal: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  logsContent: {
    flex: 1,
  },
  logsTitle: {
    ...Typography.title,
    color: Colors.surface,
    marginBottom: 4,
  },
  logsSub: {
    ...Typography.caption,
    color: Colors.primaryLight,
  },
  reviewBtn: {
    backgroundColor: Colors.surface,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  reviewBtnText: {
    ...Typography.title,
    fontSize: 15,
    color: Colors.primary,
  }
});
