import { createSerializationAdapter } from "@tanstack/react-router";
import { createMiddleware, createStart } from "@tanstack/react-start";
import { getCookie, setCookie } from "@tanstack/react-start/server";
import { Decimal } from "decimal.js";
import { SIDEBAR_COOKIE_MAX_AGE, SIDEBAR_COOKIE_NAME } from "./components/ui";
import z from "zod";
import { themeValidator } from "./components/theme-provider";

export const decimalAdapter = createSerializationAdapter({
	key: "decimal",
	test: (value: unknown): value is Decimal => Decimal.isDecimal(value),
	toSerializable: (decimal) => decimal.toNumber(),
	fromSerializable: (value) => new Decimal(value),
});

export const themeMiddleware = createMiddleware().server(async ({ next }) => {
	const theme = themeValidator.parse(getCookie("theme"));
	setCookie("theme", theme, {
		path: "/",
		maxAge: Number.MAX_SAFE_INTEGER,
		httpOnly: false,
	});

	return next({ context: { theme } });
});

export const sidebarMiddleware = createMiddleware().server(async ({ next }) => {
	const state = z
		.boolean()
		.parse(JSON.parse(getCookie(SIDEBAR_COOKIE_NAME) ?? "true"));
	setCookie(SIDEBAR_COOKIE_NAME, JSON.stringify(state), {
		path: "/",
		maxAge: SIDEBAR_COOKIE_MAX_AGE,
		httpOnly: false,
	});

	return next({ context: { sidebarState: state } });
});

export const startInstance = createStart(() => {
	return {
		serializationAdapters: [decimalAdapter],
		middlewares: [sidebarMiddleware, themeMiddleware],
	};
});
