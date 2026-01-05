type TCard = {
  id: number;
  name: string;
  image: string;
  description: string;
  start_at: string;
  expire_at: string;
  price: number;
  old_price: number;
  phone: string;
  tel: string;
  category: string;
  email: string;
  serial_number: string;
  number_of_family: number | null;
};

type TCardProps = React.HTMLAttributes<HTMLDivElement> & {
  item: TCard;
};

type TSubscribeRequest = {
  washer_id?: number;
  payment_id?: string;
  coupon_code?: string;
};
type TSubscribeResponse = { payment_url: string };

type TTeamMember = { member_id?: string; nameofmember?: string; key: string };
type TFormikTeamMember = { washer_id?: number | string } & Omit<
  TTeamMember,
  "key"
>;

type TTeamMemberState = {
  familyNumber?: TCard["number_of_family"];
  washer_id: number | null;
  members: TTeamMember[];
  isOpen?: boolean;
};
