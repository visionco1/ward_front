import { QRCodeSVG, QRProps } from "qrcode.react";

export const QRCode = ({ ...props }: TQRCode) => {
  return <QRCodeSVG {...props} />;
};

type TQRCode = QRProps & React.SVGAttributes<SVGSVGElement>;
