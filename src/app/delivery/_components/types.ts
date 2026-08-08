export type PartnerVM = {
  id: string;
  fullName: string;
  phone: string | null;
  vehicleType: string;
  isOnline: boolean;
};

export type DeliveryOrderVM = {
  id: string;
  orderNumber: string;
  total: number;
  createdAt: string;
  deliveryStatus: string | null;
  isMine: boolean;
  shopName: string;
  shopAddress: string | null;
  customerName: string;
  customerPhone: string | null;
  customerAddress: string | null;
  itemCount: number;
};
