import { FiZoomIn } from "react-icons/fi";
import { QRCode } from "@components/ui/qrcode";
import { Modal } from "@components/ui/modal";
import { useMemo } from "react";

type QRCodeViewerProps = {
  item: TSubscribe["card_data"];
};

export const QRCodeViewer = ({ item }: QRCodeViewerProps) => {
  if (!item) return null;



  const qrValue = useMemo(() => {
    const services =
      item.services
        ?.map((s) => `  - Name: ${s.name}\n    Address: ${s.address}`)
        .join("\n") || "";

    const family =
      item.family
        ?.map((f) => `  - ID: ${f.id}\n    Name: ${f.name}`)
        .join("\n") || "";

    return (
      `Card:\n` +
      `  Name: ${item.card_name}\n` +
      `  Category: ${item.card_category}\n` +
      `  Expire: ${item.card_expire_at}\n` +
      `  Serial: ${item.card_serial_number}\n\n` +
      `Services:\n${services}\n\n` +
      `Family:\n${family}`
    );
  }, [item]);

  return (
    <Modal
      classNameContent="max-h-max"
      classNameHead="hidden"
      closeOnClickOut
      button={({ isOpen, setIsOpen }) => (
        <div className="relative flex flex-col items-center justify-center group">
          <QRCode value={JSON.stringify(item?.user_card_id)} size={70} level="L" />
          <button
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-700 bg-white p-1 rounded opacity-0 group-hover:opacity-100 duration-200"
            onClick={() => setIsOpen(!isOpen)}
            title="Zoom"
          >
            <FiZoomIn size={13} />
          </button>
        </div>
      )}
      body={() => (
        <QRCode
          level="L"
          size={350}
          value={JSON.stringify(item?.user_card_id)}
          style={{ maxWidth: "90vw", maxHeight: "90vw", aspectRatio: "1/1" }}
        />
      )}
    />
  );
};
