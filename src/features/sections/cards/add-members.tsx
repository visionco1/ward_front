import { useId } from "react";
import { cn } from "@utils/utils";
import { BsPlus } from "react-icons/bs";
import { GoTrash } from "react-icons/go";
import { Modal } from "@components/ui/modal";
import { useTranslation } from "react-i18next";
import { Loading } from "@components/ui/Loading";
import { useFormAddTeamMemberHook } from "./hook";
import { Input, InputGroup } from "@components/ui/input";
import { Button, ButtonProps } from "@components/ui/button";
import { createContextHook } from "@components/ui/provider";

export const { Provider, useContextState: useMembersState } =
  createContextHook<TTeamMemberState>("add-members", {
    familyNumber: null,
    washer_id: null,
    members: [],
    isOpen: false,
  });

export const AddMembers = ({
  washer_id,
  familyNumber,
}: {
  washer_id: TCard["id"];
  familyNumber: TCard["number_of_family"];
}) => {
  return (
    <Provider
      value={{ washer_id, familyNumber, members: [{ key: "first-row" }] }}
    >
      <AddMembersPopup />
    </Provider>
  );
};

const AddMembersPopup = () => {
  const { state, updateState } = useMembersState();

  return (
    <>
      <ButtonAddMembersPopup
        onClick={() => updateState((old) => ({ ...old, isOpen: true }))}
      />
      <Modal
        open={state.isOpen}
        onClose={() => updateState({ isOpen: false })}
        classNameHead="text-2xl [&_*]:text-gray-500 !pt-10 !pb-0"
        classNameContent="min-w-[90vw] md:min-w-[750px] text-gray-700 px-6"
        body={() => <AddMembersForm />}
        closeOnClickOut
      />
    </>
  );
};

const ButtonAddMembersPopup = ({ className, ...props }: ButtonProps) => {
  return (
    <Button
      type="button"
      className={cn(
        "w-9 h-9 !px-0 rounded-full hover:scale-105 !bg-primary absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2",
        className
      )}
      {...props}
    >
      <BsPlus className="text-2xl" />
    </Button>
  );
};

const AddMembersForm = () => {
  const { t } = useTranslation();
  const { state } = useMembersState();
  const { loading, handleSubmit } = useFormAddTeamMemberHook();

  const lastMembers = state.members[state.members?.length - 1];
  const lastHasValue = lastMembers?.member_id && lastMembers?.nameofmember;

  return (
    <form
      onSubmit={handleSubmit}
      className="text-gray-700 flex flex-col relative"
    >
      {loading && <Loading />}
      <div className="flex flex-col items-center">
        <BsPlus className="text-5xl text-primary" />
        <span className="text-2xl font-semibold">{t("add members")}</span>
        <p className="text-gray-400 !font-normal text-base flex items-start">
          <span className="text-red-400 text-sm">{" * "}</span>
          {t("limited")} {state?.familyNumber || ""}
          {!!(state?.members?.length - (lastHasValue ? 0 : 1)) && (
            <>
              {" "}
              {t("added")}{" "}
              {state?.members?.length - (lastHasValue ? 0 : 1) || ""}
            </>
          )}
        </p>
      </div>
      <AddMembersInputsGroups />
      <AddMembersButtons />
    </form>
  );
};

const AddMembersInputsGroups = () => {
  const { state } = useMembersState();

  return (
    <div className="flex-1 grid gap-3 my-6 w-full overflow-hidden">
      {state?.members?.map((item, i) => (
        <AddMembersInputsRow key={item.key} id={item.key} index={i + 1} />
      ))}
    </div>
  );
};

const AddMembersInputsRow = ({ id, index }: { id: string; index: number }) => {
  const { t } = useTranslation();
  const { state, updateState } = useMembersState();

  const lastMembers = state.members[state.members?.length - 1];
  const lastHasValue = lastMembers?.member_id && lastMembers?.nameofmember;

  return (
    <div className="grid gap-4 sm:grid-cols-[1fr_1fr_65px] max-sm:[&:not(:last-child)]:mb-8 items-end">
      <AddMembersInputs
        index={index}
        name="nameofmember[]"
        label={`${t("family member name")} ${index}:`}
        value={state?.members?.find((e) => e.key == id)?.nameofmember}
        onChange={(event) => {
          updateState((old) => ({
            ...old,
            members: [
              ...old?.members?.map((e) => {
                return e.key == id
                  ? { ...e, nameofmember: event?.target?.value }
                  : e;
              }),
            ],
          }));
        }}
      />

      <AddMembersInputs
        index={index}
        name="member_id[]"
        label={`${t("family member ID")} ${index}:`}
        value={state?.members?.find((e) => e.key == id)?.member_id}
        onChange={(event) => {
          updateState((old) => ({
            ...old,
            members: [
              ...old?.members?.map((e) => {
                return e.key == id
                  ? { ...e, member_id: event?.target?.value }
                  : e;
              }),
            ],
          }));
        }}
      />

      <div className="me-1 flex items-center gap-2">
        <Button
          className="hover:scale-105 mb-1 text-2xl text-red-400 !p-0 !h-auto !bg-transparent"
          disabled={state.members?.length <= 1}
          onClick={() =>
            updateState((e) => ({
              ...e,
              members: e?.members?.filter((member) => member.key != id),
            }))
          }
        >
          <GoTrash />
        </Button>

        {index == state.members?.length && (
          <ButtonAddMembersPopup
            disabled={
              !(
                state?.familyNumber &&
                lastHasValue &&
                state?.familyNumber > state.members?.length
              )
            }
            className="relative top-auto !translate-x-0 !translate-y-0 max-w-7 max-h-7"
            onClick={() => {
              updateState((old) => ({
                ...old,
                members: [
                  ...old.members,
                  {
                    key: Math.random().toString(36).substr(2, 9),
                  },
                ],
              }));
            }}
          />
        )}
      </div>
    </div>
  );
};

const AddMembersInputs = ({
  index,
  name,
  label,
  ...props
}: {
  index: number;
  name: string;
  label: string;
} & React.InputHTMLAttributes<HTMLInputElement>) => {
  const id = useId();

  return (
    <InputGroup className="mb-0">
      <label htmlFor={id}>{label}</label>
      <Input id={id} name={name} {...props} />
    </InputGroup>
  );
};

const AddMembersButtons = () => {
  const { t } = useTranslation();
  const { updateState } = useMembersState();

  return (
    <div className="w-full flex *:flex-1 gap-5 my-6 *:text-base font-semibold">
      <Button
        outline
        type="button"
        onClick={() => updateState((old) => ({ ...old, isOpen: false }))}
      >
        {t("cancel")}
      </Button>
      <Button>{t("add")}</Button>
    </div>
  );
};
