export type PartnerVM = {
  id: string;
  fullName: string;
  phone: string | null;
  vehicleType: string;
  isOnline: boolean;
};

export type DeliveryOrderItemVM = {
  productName: string;
  quantity: number;
  unitPrice: number;
};

export type DeliveryOrderVM = {
  id: string;
  orderNumber: string;
  total: number;
  createdAt: string;
  deliveryStatus: string | null;
  paymentMethod: string;
  isMine: boolean;
  shopName: string;
  shopAddress: string | null;
  customerName: string;
  customerPhone: string | null;
  customerAddress: string | null;
  items: DeliveryOrderItemVM[];
};

export type DeliveryScreen = "home" | "available" | "mine" | "profile";
