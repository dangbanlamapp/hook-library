import { hook } from "./documents/hook";
import { tagTypes } from "./documents/tags";
import { transition } from "./documents/transition";
import { shot } from "./objects/shot";

export const schemaTypes = [hook, transition, ...tagTypes, shot];
