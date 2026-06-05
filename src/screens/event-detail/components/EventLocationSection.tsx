import { LocationSection, TextButton } from '@/components';
import { copy } from '@/constants/copy';

import { eventDetailStyles } from './eventDetailStyles';

type EventLocationSectionProps = {
  locationName: string;
  city: string;
  address: string;
  addressHidden: boolean;
  onOpenInMaps: () => void;
};

export function EventLocationSection({
  locationName,
  city,
  address,
  addressHidden,
  onOpenInMaps,
}: EventLocationSectionProps) {
  return (
    <>
      <LocationSection
        locationName={locationName}
        city={city}
        address={address}
        addressHidden={addressHidden}
        style={eventDetailStyles.block}
      />
      {!addressHidden ? (
        <TextButton label={copy.eventDetail.openInMaps} onPress={onOpenInMaps} />
      ) : null}
    </>
  );
}
