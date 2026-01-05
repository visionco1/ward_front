type TSubscribe = {
  id: number;
  status: string;
  total: number;
  card: TCard;
  card_data: {
    card_name: string;
    user_card_id: number | string;
    card_img: string;
    phone: string | null;
    tel: string | null;
    email: string | null;
    card_category: string;
    card_expire_at: string;
    card_serial_number: 13010;
    status: string;
    user_name: string;
    user_id: 142;
    user_phone: string;
    user_email: string | null;
    services: {
      name: string;
      address: string;
    }[];
    family: {
      id: string;
      name: string;
    }[];
  };
};
