import { User$User, User$User$age, User$User$name, greet } from "./build/dev/javascript/gleam_js_ts/index.mjs";
import type { User$ } from "./build/dev/javascript/gleam_js_ts/index.d.mts";

// Create Gleam custom type value via generated constructor function.
const user: User$ = User$User("ricky", 10);

const name = User$User$name(user);
const age = User$User$age(user);

console.log({ name, age });
console.log(greet(user));

