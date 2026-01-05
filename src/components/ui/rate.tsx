import "@smastrom/react-rating/style.css";
import { Rating, RatingProps, RoundedStar } from "@smastrom/react-rating";

export const Rate = ({
  ...props
}: Omit<RatingProps, "onChange"> & {
  onChange?: (selectedValue: number) => void;
}) => {
  const myStyles = {
    itemShapes: RoundedStar,
    activeFillColor: "#FFC62A",
    inactiveFillColor: "#D6D6D6",
  };
  return <Rating {...props} itemStyles={myStyles} />;
};
