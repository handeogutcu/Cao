import { ViewStyle } from 'react-native';

import type { MockGuestRsvp } from '@/types/models';

import { HostGuestRowCard } from './HostGuestRowCard';
import { ModerationActions } from './ModerationActions';

type PendingApprovalCardProps = {
  rsvp: MockGuestRsvp;
  eventTitle: string;
  eventDate: string;
  onPress?: () => void;
  onApprove?: () => void;
  onReject?: () => void;
  actionLoading?: boolean;
  style?: ViewStyle;
};

export function PendingApprovalCard({
  rsvp,
  eventTitle,
  eventDate,
  onPress,
  onApprove,
  onReject,
  actionLoading = false,
  style,
}: PendingApprovalCardProps) {
  return (
    <HostGuestRowCard
      eventDate={eventDate}
      eventTitle={eventTitle}
      rsvp={rsvp}
      style={style}
      onPress={onPress}
    >
      <ModerationActions
        approveLoading={actionLoading}
        rejectLoading={actionLoading}
        variant="compact"
        onApprove={onApprove}
        onReject={onReject}
      />
    </HostGuestRowCard>
  );
}
