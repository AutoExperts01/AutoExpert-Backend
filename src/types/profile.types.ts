import { RegisterType } from "./auth.types";

export type Profile = RegisterType & {
  name: string;
};
