import { Image } from "@components/ui";
import { Rate } from "@components/ui/rate";
import { Avatar } from "@components/ui/avatar";
import { RiDoubleQuotesL } from "react-icons/ri";

export const CardRate = ({ data }: { data: TRateResponse }) => {
  return (
    <div className="h-full border p-4 rounded">
      <div className="flex justify-between gap-3">
        <Rate value={data?.value} className="!w-20" />
        <RiDoubleQuotesL className="text-gray-400 text-3xl" />
      </div>
      <p className="text-gray-500 my-3 overflow-hidden">{data?.comment}</p>
      <div className="flex gap-3">
        <Avatar className="bg-transparent">
          <Image src={data?.user_image} />
        </Avatar>
        <div className="flex-1">
          <p className="text-lg font-semibold">{data?.user}</p>
          <p className="text-sm font-normal text-gray-500">{data?.date}</p>
        </div>
      </div>
    </div>
  );
};
