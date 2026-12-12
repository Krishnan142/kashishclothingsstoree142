export type CustomerAccountMoney = {
  amount: string;
  currencyCode: string;
};

export type CustomerAccountImage = {
  url: string;
  altText: string | null;
  width: number | null;
  height: number | null;
};

export type CustomerAccountLineItem = {
  id: string;
  name: string;
  title: string;
  variantTitle: string | null;
  quantity: number;
  image: CustomerAccountImage | null;
  price: CustomerAccountMoney | null;
  totalPrice: CustomerAccountMoney | null;
};

export type CustomerAccountAddress = {
  formatted: string[];
  name: string | null;
  phoneNumber: string | null;
  address1: string | null;
  address2: string | null;
  city: string | null;
  province: string | null;
  country: string | null;
  zip: string | null;
};

export type CustomerAccountOrder = {
  id: string;
  name: string;
  number: number;
  processedAt: string;
  financialStatus: string | null;
  fulfillmentStatus: string | null;
  statusPageUrl: string | null;
  currencyCode: string;
  cancelledAt: string | null;
  cancelReason: string | null;
  email: string | null;
  totalPrice: CustomerAccountMoney;
  subtotal: CustomerAccountMoney | null;
  totalShipping: CustomerAccountMoney;
  totalTax: CustomerAccountMoney | null;
  shippingAddress: CustomerAccountAddress | null;
  lineItems: {
    edges: { node: CustomerAccountLineItem }[];
  };
};

export type CustomerAccountCustomer = {
  id: string;
  displayName: string;
  firstName: string | null;
  lastName: string | null;
  emailAddress: {
    emailAddress: string | null;
  } | null;
  orders: {
    edges: { node: CustomerAccountOrder }[];
  };
};
