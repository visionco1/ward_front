type TRateRequest = {
  value: number;
  comment: string;
  washer_id?: number;
};

type TRateResponse = {
  id: number;
  user: string;
  user_image: string;
  comment: string;
  date?: string;
  value: number;
  status?: string;
};
