type TCardsStyle = {
  [key: string]: { color: string; img: string };
};
export const CardsStyle: TCardsStyle = {
  bronze: {
    color: "#E29A1E",
    img: "",
  },
  sliver: {
    color: "#E29A1E",
    img: "",
  },
  gold: {
    color: "#E29A1E",
    img: "",
  },
};

// start card data
import cardImg1 from "@assets/img/cards/1.png";
import cardImg2 from "@assets/img/cards/2.png";
import cardImg3 from "@assets/img/cards/3.png";
import cardImg4 from "@assets/img/cards/4.png";

export const cardImages = [cardImg1, cardImg2, cardImg3, cardImg4];

export const cardData = [
  {
    id: 1,
    photo: cardImg1,
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    id: 2,
    photo: cardImg2,
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    id: 3,
    photo: cardImg3,
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    id: 4,
    photo: cardImg4,
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
];
