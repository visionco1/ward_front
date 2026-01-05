import {
  useNavigate,
  useRouteError,
  isRouteErrorResponse,
} from "react-router-dom";
import { Button } from "@components/ui/button";
import { useTranslation } from "react-i18next";

const ErrorPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const error = useRouteError() as Error;

  if (isRouteErrorResponse(error)) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center p-4 [&_*]:first-letter:uppercase">
        <h1 className="text-4xl font-bold text-red-600 mb-2">
          {t("error")} {error.status}
        </h1>
        <p className="text-xl text-gray-700 mb-4">
          {error.statusText || "Something went wrong!"}
        </p>
        {error.data && (
          <pre className="bg-red-100 text-red-700 p-3 rounded">
            {JSON.stringify(error.data, null, 2)}
          </pre>
        )}
        <Button
          size="lg"
          outline={true}
          className="mt-5"
          onClick={() => navigate(-1)}
        >
          {t("go back")}
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center p-4 [&_*]:first-letter:uppercase">
      <h1 className="text-4xl font-bold text-red-600 mb-2">
        {t("unexpected error")}
      </h1>
      <p className="text-gray-700 mb-4">
        {error?.message || "An unknown error occurred."}
      </p>
    </div>
  );
};

export default ErrorPage;
