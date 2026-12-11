window.__ModuleLoader__.load({
	id: "dsh-plugin-gemini-theme",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		//#region \0dsh-inline-css:C:\DeepSeekHarness\DSH_Stock\packages\client\ui-theme-gemini\src\styles\gemini-theme.css.mjs
		var gemini_theme_css_default = %GEMINI_THEME_CSS%;
		//#endregion
		//#region src/client/index.ts
		const PLUGIN_ID = "dsh-plugin-gemini-theme";
		/**
		* Mount the skin for the owning plugin's lifetime.
		* @param ctx - Browser context owning this plugin's effects.
		*/
		function apply(ctx) {
			if (typeof document === "undefined") return;
			ctx.effect(() => {
				const tag = document.createElement("style");
				tag.dataset.plugin = PLUGIN_ID;
				tag.dataset.pluginCss = `${PLUGIN_ID}/gemini-theme.css`;
				tag.textContent = gemini_theme_css_default;
				document.head.appendChild(tag);
				return () => {
					tag.remove();
				};
			}, "ui-theme-gemini: skin stylesheet");
		}
		//#endregion
		exports.apply = apply;
		return module.exports;
	}
});

