import { defineDatabaseDriver } from "@osmoramails/plugin-sdk";

export default defineDatabaseDriver({
	driver: "planetscale",
	load: () => import("@planetscale/database"),
});
