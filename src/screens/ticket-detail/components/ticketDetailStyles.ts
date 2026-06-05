import { StyleSheet } from 'react-native';

import { premiumColors, premiumLayout, premiumShadow, premiumTypography } from '@/constants/premiumTheme';
import { layout, spacing } from '@/constants/theme';

export const ticketDetailStyles = StyleSheet.create({
  scroll: {
    paddingBottom: layout.screenBottomPaddingWithTab,
    paddingTop: spacing.sm,
  },
  ticketCard: {
    borderRadius: premiumLayout.cardRadius,
    overflow: 'hidden',
    backgroundColor: premiumColors.surfaceElevated,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: premiumColors.borderGlass,
    ...premiumShadow.card,
  },
  cover: {
    width: '100%',
    height: premiumLayout.ticketCoverHeight,
  },
  cardBody: {
    padding: premiumLayout.screenPadding,
    gap: premiumLayout.sectionGap,
  },
  title: {
    ...premiumTypography.cardTitle,
  },
  meta: {
    ...premiumTypography.ticketCardSubtitle,
  },
  metaStack: {
    gap: 2,
  },
  qrSection: {
    alignItems: 'center',
    gap: spacing.md,
    padding: premiumLayout.screenPadding,
    borderRadius: premiumLayout.cardRadius,
    backgroundColor: premiumColors.surfaceGraphite,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: premiumColors.borderAccent,
    ...premiumShadow.glow,
  },
  qrInstruction: {
    ...premiumTypography.caption,
    color: premiumColors.accentSoft,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  scanStatus: {
    ...premiumTypography.body,
    fontSize: 14,
    textAlign: 'center',
  },
  audit: {
    ...premiumTypography.caption,
    textAlign: 'center',
  },
  qrDisabled: {
    padding: premiumLayout.screenPadding,
    borderRadius: premiumLayout.cardRadius,
    backgroundColor: premiumColors.ticketCardBg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: premiumColors.border,
    alignItems: 'center',
  },
  qrDisabledText: {
    ...premiumTypography.body,
    fontSize: 14,
    textAlign: 'center',
  },
  actions: {
    gap: spacing.sm,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionHalf: {
    flex: 1,
  },
  infoGrid: {
    gap: spacing.sm,
    padding: premiumLayout.screenPadding,
    borderRadius: premiumLayout.cardRadius,
    backgroundColor: premiumColors.ticketCardBg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: premiumColors.border,
  },
  infoRow: {
    gap: spacing.xs,
  },
  infoLabel: {
    ...premiumTypography.caption,
  },
  infoValue: {
    ...premiumTypography.ticketCardTitle,
    fontSize: 15,
  },
  securityLine: {
    ...premiumTypography.caption,
    fontWeight: '400',
    letterSpacing: 0,
    lineHeight: 18,
  },
  detailsToggle: {
    alignSelf: 'flex-start',
  },
});
