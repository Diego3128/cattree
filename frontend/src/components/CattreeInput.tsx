import { Switch } from "@headlessui/react";
import type { CattreeLink } from "../interfaces";
import { useState, type ChangeEvent } from "react";
import { validateURL } from "../helpers";
import FormErrorLabel from "../views/shared/components/FormErrorLabel";

type CattreeInputProps = {
  link: CattreeLink;
  onUrlChange: (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => void;
  onEnableChange: (name: string) => void;
};

export default function CattreeInput({
  link,
  onUrlChange,
  onEnableChange,
}: CattreeInputProps) {
  const imgUrl = `/assets/social/icon_${link.name}.svg`;

  const [isValidUrl, setIsValidUrl] = useState(true);

  return (
    <div className="flex gap-4 justify-between items-center border border-gray-200 rounded-lg p-2 md:px-4">
      <div className="flex flex-col justify-center items-center">
        <div
          className="size-9"
          style={{ backgroundImage: `url(${imgUrl})` }}
        ></div>
        <div>
          <Switch
            checked={link.enabled}
            onChange={() => {
              setIsValidUrl(validateURL(link.url));
              onEnableChange(link.name);
            }}
            className="group inline-flex h-4 w-8 items-center rounded-full bg-gray-200 transition data-checked:bg-purple-400"
          >
            <span className="size-3 translate-x-1 rounded-full bg-white transition group-data-checked:translate-x-4" />
          </Switch>
        </div>
      </div>
      <div className="w-full space-y-1">
        <input
          value={link.url}
          onChange={(e) => onUrlChange(e)}
          name={link.name}
          className={`w-full text-gray-600 border-0  border-b-2 border-purple-400  bg-transparent ring-0 p-0 focus:bg-purple-100`}
          type="text"
        />

        {!isValidUrl && (
          <FormErrorLabel>
            <span className="text-[12px] capitalize">Invalid {link.name} URL</span>
          </FormErrorLabel>
        )}
      </div>
    </div>
  );
}
