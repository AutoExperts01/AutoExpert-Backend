import { Register } from "./auth.types";

export type Profile = Register & {
  name: string
}