export interface ApplePkPassField {
  key: string;
  label: string;
  value: string;
}

export interface ApplePkPassPayload {
  formatVersion: 1;
  passTypeIdentifier: string;
  serialNumber: string;
  teamIdentifier: string;
  organizationName: 'Cao';
  description: string;
  eventTicket: {
    primaryFields: ApplePkPassField[];
    secondaryFields: ApplePkPassField[];
    auxiliaryFields: ApplePkPassField[];
    backFields: ApplePkPassField[];
  };
  barcode: {
    message: string;
    format: 'PKBarcodeFormatQR';
  };
}

export interface GoogleWalletPassPayload {
  classId: string;
  objectId: string;
  state: 'ACTIVE' | 'COMPLETED' | 'EXPIRED';
  barcode: {
    type: 'QR_CODE';
    value: string;
  };
  textModulesData: {
    header: string;
    body: string;
  }[];
}

export interface WalletNotificationPayload {
  ticketId: string;
  type: 'event_reminder' | 'address_unlocked' | 'status_update';
  title: string;
  body: string;
}
