import { Image } from "@components/ui";
import { AddMembers } from "./add-members";

export const Card = ({
  item,
  isDash,
  qrcode,
}: {
  isDash?: boolean;
  qrcode?: React.ReactNode;
  item: TSubscribe["card"];
}) => {
  return (
    <div className="relative text-[8px] text-white [&_*]:font-['card'] w-[250px] mx-auto max-w-full max-h-max">
      <Image src={item?.image} className="w-full object-contain" />
      <div className="absolute inset-0 p-2 pe-3 flex gap-2">
        <div
          className="self-end space-y-[2px] w-full grid gap-3 grid-cols-2"
          dir="ltr"
        >
          <div className="self-end">
            {isDash && item?.name && <p>Name:{item?.name}</p>}
            {isDash && item.expire_at && <p>Exp.Date:{item.expire_at}</p>}
            {isDash && item?.tel && <p>Tel:{item?.tel}</p>}
            {isDash && item?.phone && <p>Mobile:{item?.phone}</p>}
            {isDash && item?.email && <p>Email:{item?.email}</p>}
          </div>
          <div className="justify-self-end pr-3">
            {qrcode}
            {isDash && item?.category && <p>category:{item?.category}</p>}
            {isDash && item?.serial_number && (
              <p>Serial:{item?.serial_number}</p>
            )}
          </div>
        </div>
      </div>
      {isDash && item?.number_of_family && (
        <AddMembers
          familyNumber={item?.number_of_family}
          washer_id={item?.id}
        />
      )}
    </div>
  );
};

const CardQRCood = ({ src }: { src?: string }) => {
  if (!src) return;
  return <Image src={src} className="w-12 h-w-12 min-w-full object-contain" />;
};
