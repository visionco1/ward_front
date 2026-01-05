import { Image } from "@components/ui";
import { Button } from "@components/ui/button";
import { Modal } from "@components/ui/modal";
import { cn } from "@utils/utils";
import { FaWhatsapp } from "react-icons/fa";
import { HiLocationMarker } from "react-icons/hi";
import { Link, LinkProps } from "react-router-dom";

export const CardServiceProviders = ({
  item,
}: {
  item: TServiceProviders["service"][number];
}) => {
  return (
    <div className="p-7 rounded-xl grid gap-5 shadow-[0px_0px_5px_0px_#45A14D33]">
      {/* start image */}
      <div className="relative rounded-lg overflow-hidden">
        <Image src={item?.image} className="w-full aspect-video object-cover" />
      </div>

      {/* start content text */}

      <div className="flex flex-col gap-3">
        <h4 className="text-xl font-bold text-center">{item?.name}</h4>
        <div
          className="text-gray-600 flex-1"
          dangerouslySetInnerHTML={{ __html: item?.description }}
        />
        <LocationModal item={item} />
        <LinkCardServiceProviders
          to={"https://wa.me/" + item?.phone}
          className="bg-primary text-white"
        >
          <FaWhatsapp />
          {item?.phone}
        </LinkCardServiceProviders>
      </div>
    </div>
  );
};

const LinkCardServiceProviders = ({ className, ...props }: LinkProps) => {
  return (
    <Link
      target="_blank"
      className={cn(
        "rounded-3xl bg-[#2EB0D43D] px-3 py-1.5 text-sm font-medium flex gap-2 items-center",
        className
      )}
      {...props}
    />
  );
};

const LocationModal = ({
  item,
}: {
  item: TServiceProviders["service"][number];
}) => {
  return (
    <Modal
      classNameContent="lg:min-w-[400px]"
      button={({ isOpen, setIsOpen }) => (
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="font-bold text-primary flex items-center gap-1"
        >
          <HiLocationMarker /> Show Location
        </button>
      )}
      body={() => (
        <div>
          <div className="flex flex-col items-center mb-5">
            <HiLocationMarker size={50} className="text-primary mb-2" />
            <h3 className="font-bold text-lg">Location</h3>
            <p className="text-gray-500">See our locations</p>
          </div>
          <div className="space-y-4">
            {item?.branches?.map((e) => (
              <div className="flex flex-col">
                <span>{e?.name}:</span>
                <Link
                  target="_blank"
                  className="hover:text-primary ps-4"
                  to={`https://www.google.com/maps/search/?api=1&query=${e?.lat},${e?.long}`}
                >
                  ■ {e?.address}
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}
      footer={({ isOpen, setIsOpen }) => (
        <Button className="w-full h-10" onClick={() => setIsOpen(!isOpen)}>
          Done
        </Button>
      )}
    />
  );
};
