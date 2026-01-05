import { cn } from "@utils/utils";
import { Image } from "@components/ui";
import { useNavigate } from "react-router-dom";
import { Container } from "@components/ui/container";
import { IoIosArrowForward } from "react-icons/io";
import { Loading } from "@components/ui/Loading";
import img from "@assets/img/auth/form.jpg";
import { IconsContainer } from "@components/icons-container";
import { useTranslation } from "react-i18next";

export const AuthCard = ({
  loading,
  children,
  className,
}: React.HTMLAttributes<HTMLDivElement> & { loading?: boolean }) => {
  return (
    <>
      {/* start fixed icons */}
      <IconsContainer className="top-[60vh]" />

      {/* start auth container */}
      <Container className="my-16 max-sm:mb-48 mb-36 relative z-20 !max-w-[1100px]">
        <div
          className={cn(
            "grid sm:grid-cols-2 max-sm:max-w-[400px] mx-auto shadow-[0px_4px_35px_-30px_#000] bg-white rounded-md overflow-hidden",
            className
          )}
        >
          <div className="w-full h-full min-h-[450px] lg:min-h-[550px] relative max-sm:hidden">
            <Image
              src={img}
              alt="auth image"
              className="w-full h-full object-cover object-right-top absolute inset-0"
            />
          </div>
          <div className="p-8 flex flex-col relative">
            {loading && <Loading />}
            <AuthCard.BackButton />
            <div className="flex-1 flex flex-col justify-center">
              {children}
            </div>
          </div>
        </div>
      </Container>
    </>
  );
};

export const AuthCardTitleGroup = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn(
        "mb-5 max-w-[350px] mx-auto flex flex-col gap-2",
        className
      )}
      {...props}
    />
  );
};
AuthCard.TitleGroup = AuthCardTitleGroup;

export const AuthCardTitle = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) => {
  return (
    <h3
      className={cn("text-2xl font-bold text-center capitalize", className)}
      {...props}
    />
  );
};
AuthCard.Title = AuthCardTitle;

export const AuthCardDescription = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) => {
  return (
    <p
      className={cn("text-sm text-gray-600 text-center", className)}
      {...props}
    />
  );
};
AuthCard.Description = AuthCardDescription;

export const AuthCardBackButton = ({
  className,
}: {
  className?: ClassName;
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  return (
    <button
      className={cn(
        "text-gray-400 hover:text-primary text-sm rounded-full flex items-center gap-1 font-medium duration-300 mb-3",
        className
      )}
      onClick={() => navigate(-1)}
    >
      <IoIosArrowForward className="rotate-180 w-4 h-4" />
      {t("back")}
    </button>
  );
};
AuthCard.BackButton = AuthCardBackButton;
