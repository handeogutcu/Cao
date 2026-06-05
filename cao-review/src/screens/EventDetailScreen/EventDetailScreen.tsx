import { useCallback } from 'react';

import {

  Alert,

  Image,

  ScrollView,

  Share,

  StyleSheet,

  Text,

  View,

} from 'react-native';



import {

  ApprovalNotice,

  AvatarGroup,

  DetailActionBar,

  EventRulesSection,

  EventTypeBadge,

  HostCard,

  LoadingState,

  LocationSection,

  PriceSection,

  ScreenContainer,

  ScreenHeader,

  StickyEventCTA,

  TextButton,

} from '@/components';

import { getEventCategoryLabel } from '@/constants/eventCategories';

import { copy, formatCopy } from '@/constants/copy';

import {

  buyTicketAuthConfig,

  joinEventAuthConfig,

  requestAccessAuthConfig,

  viewTicketAuthConfig,

} from '@/constants/authActions';

import { ROUTES } from '@/constants/routes';

import { colors, spacing, textStyles, borderRadius, layout } from '@/constants/theme';

import { useAuthGuard } from '@/hooks/useAuthGuard';

import { useEventDetail } from '@/hooks/useEventDetail';

import { EventType } from '@/types/enums';

import type { EventDetailScreenProps } from '@/types/navigation';

import { formatDateTime, formatGoingCount } from '@/utils/formatEvent';



export function EventDetailScreen({ navigation, route }: EventDetailScreenProps) {

  const { eventId } = route.params;

  const {

    event,

    ctaState,

    isLoading,

    error,

    isSubmitting,

    isAuthenticated,

    requestAccess,

    completePayment,

  } = useEventDetail(eventId);

  const { requireAuth } = useAuthGuard();



  const shareEvent = useCallback(async () => {

    if (!event) {

      return;

    }



    await Share.share({

      message: formatCopy(copy.eventDetail.shareMessage, {
        eventTitle: event.title,
        brandName: copy.brand.name,
        url: `${copy.helpers.inviteUrl}/${event.id}`,
      }),

      title: event.title,

    });

  }, [event]);



  const handleRequestAccess = useCallback(async () => {

    const result = await requestAccess();

    if (!result.success) {

      Alert.alert(copy.brand.name, result.error);

      return;

    }



    navigation.navigate(ROUTES.RSVPConfirmation, {
      eventId: event?.id ?? eventId,
      mode: 'pending',
    });

  }, [event?.id, eventId, navigation, requestAccess]);



  const handleCompletePayment = useCallback(async () => {

    const result = await completePayment();

    if (!result.success) {

      Alert.alert(copy.brand.name, result.error);

      return;

    }



    navigation.navigate(ROUTES.RSVPConfirmation, {
      eventId: event?.id ?? eventId,
      mode: 'payment_confirmed',
    });

  }, [completePayment, event?.id, eventId, navigation]);



  const confirmMockPayment = useCallback(() => {

    Alert.alert(copy.brand.name, copy.navigation.eventPaymentPlaceholder, [
      { text: copy.common.cancel, style: 'cancel' },
      {
        text: copy.common.continue,
        onPress: () => {
          void handleCompletePayment();
        },
      },
    ]);

  }, [handleCompletePayment]);



  const handlePrimaryAction = useCallback(() => {

    if (!event || !ctaState || ctaState.disabled) {

      return;

    }



    if (ctaState.variant === 'view_ticket' && ctaState.ticketId) {

      if (!isAuthenticated) {

        requireAuth(viewTicketAuthConfig(event.title, ctaState.ticketId), () => {

          navigation.getParent()?.navigate(ROUTES.TicketsTab, {

            screen: ROUTES.TicketDetail,

            params: { ticketId: ctaState.ticketId! },

          });

        });

        return;

      }



      navigation.getParent()?.navigate(ROUTES.TicketsTab, {

        screen: ROUTES.TicketDetail,

        params: { ticketId: ctaState.ticketId },

      });

      return;

    }



    switch (ctaState.variant) {

      case 'join_waitlist':
        requireAuth(requestAccessAuthConfig(event.title, event.id), () => {
          Alert.alert(copy.brand.name, copy.navigation.joinWaitlistPlaceholder);
        });
        break;

      case 'complete_payment':

        requireAuth(buyTicketAuthConfig(event.title, event.id), confirmMockPayment);

        break;

      case 'request_access':

        requireAuth(requestAccessAuthConfig(event.title, event.id), () => {
          void handleRequestAccess();
        });

        break;

      default:

        break;

    }

  }, [
    ctaState,
    confirmMockPayment,
    event,
    handleRequestAccess,
    isAuthenticated,
    navigation,
    requireAuth,
  ]);



  if (isLoading) {

    return (

      <ScreenContainer padded={false}>

        <ScreenHeader onBack={() => navigation.goBack()} />

        <LoadingState message={copy.eventDetail.loading} />

      </ScreenContainer>

    );

  }



  if (!event || error) {

    return (

      <ScreenContainer>

        <ScreenHeader onBack={() => navigation.goBack()} />

        <Text style={textStyles.titleXL}>{copy.eventDetail.unavailable.title}</Text>

        <Text style={textStyles.body}>{error ?? copy.eventDetail.unavailable.description}</Text>

        <TextButton label={copy.common.goBack} onPress={() => navigation.goBack()} />

      </ScreenContainer>

    );

  }



  const addressHidden = event.addressHidden;



  return (

    <ScreenContainer padded={false}>

      <ScreenHeader onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <Image source={{ uri: event.coverImage }} style={styles.cover} />

        <View style={styles.content}>

          <View style={styles.titleRow}>

            <Text style={[textStyles.titleXL, styles.title]}>{event.title}</Text>

            <EventTypeBadge eventType={event.eventType} />

          </View>



          <Text style={styles.meta}>{getEventCategoryLabel(event.category)}</Text>

          <Text style={styles.meta}>{formatDateTime(event.date, event.startTime, event.endTime)}</Text>

          <Text style={styles.meta}>{formatGoingCount(event.goingCount, event.capacity)}</Text>



          <DetailActionBar
            eventId={event.id}
            eventTitle={event.title}
            onShare={() => void shareEvent()}
          />



          {event.approvalRequired ? <ApprovalNotice style={styles.block} /> : null}



          <Text style={styles.sectionLabel}>{copy.eventDetail.sections.about}</Text>

          <Text style={textStyles.body}>{event.description}</Text>



          <View style={styles.tagRow}>

            {event.tags.map((tag) => (

              <View key={tag} style={styles.tag}>

                <Text style={styles.tagText}>#{tag}</Text>

              </View>

            ))}

          </View>



          <Text style={styles.sectionLabel}>{copy.eventDetail.sections.host}</Text>

          <HostCard
            host={event.host}
            style={styles.block}
            onPress={() => {
              Alert.alert(copy.eventDetail.sections.host, copy.eventDetail.hostProfilePlaceholder);
            }}
          />



          <PriceSection

            eventType={event.eventType}

            price={event.price}

            currency={event.currency}

            style={styles.block}

          />



          <LocationSection

            locationName={event.locationName}

            city={event.city}

            address={event.address}

            addressHidden={addressHidden}

            style={styles.block}

          />

          {!addressHidden ? (
            <TextButton
              label={copy.eventDetail.openInMaps}
              onPress={() => {
                navigation.navigate(ROUTES.ExploreMap);
              }}
            />
          ) : null}

          <TextButton
            label={copy.eventDetail.reportEvent}
            onPress={() => {
              Alert.alert(copy.eventDetail.reportEvent, copy.navigation.reportEventPlaceholder);
            }}
          />



          <EventRulesSection

            dressCode={event.dressCode}

            ageLimit={event.ageLimit}

            reEntryAllowed={event.reEntryAllowed}

            style={styles.block}

          />



          <View style={styles.block}>

            <Text style={styles.sectionLabel}>{copy.eventDetail.sections.guestsGoing}</Text>

            <AvatarGroup avatars={event.guestAvatars} />

          </View>

        </View>

      </ScrollView>



      {ctaState &&
      !['pending_approval', 'request_rejected', 'expired'].includes(ctaState.variant) ? (

        <StickyEventCTA

          disabled={ctaState.disabled}

          label={ctaState.label}

          loading={isSubmitting}

          onPress={handlePrimaryAction}

        />

      ) : ctaState ? (

        <View style={styles.statusBanner}>

          <Text style={styles.statusText}>{ctaState.label}</Text>

        </View>

      ) : null}

    </ScreenContainer>

  );

}



const styles = StyleSheet.create({

  scroll: {

    paddingBottom: spacing['3xl'],

  },

  cover: {

    width: '100%',

    height: layout.coverImageHeight,

  },

  content: {

    padding: spacing.xl,

    gap: spacing.xl,

  },

  titleRow: {

    flexDirection: 'row',

    alignItems: 'flex-start',

    justifyContent: 'space-between',

    gap: spacing.md,

    marginBottom: spacing.xs,

  },

  title: {

    flex: 1,

  },

  meta: {

    ...textStyles.caption,

    color: colors.textSecondary,

  },

  sectionLabel: {

    ...textStyles.sectionHeader,

    marginTop: spacing.xl,

    marginBottom: spacing.xs,

  },

  tagRow: {

    flexDirection: 'row',

    flexWrap: 'wrap',

    gap: spacing.sm,

  },

  tag: {

    backgroundColor: colors.surfaceElevated,

    borderRadius: borderRadius.full,

    paddingHorizontal: spacing.md,

    paddingVertical: spacing.xs,

  },

  tagText: {

    ...textStyles.caption,

    color: colors.accentSoft,

  },

  block: {

    marginTop: spacing.lg,

  },

  statusBanner: {

    minHeight: layout.bottomCTAHeight,

    alignItems: 'center',

    justifyContent: 'center',

    backgroundColor: colors.surfaceGlass,

    borderTopWidth: StyleSheet.hairlineWidth,

    borderTopColor: colors.border,

    paddingHorizontal: spacing.lg,

  },

  statusText: {

    ...textStyles.bodyStrong,

    color: colors.pending,

  },

});

