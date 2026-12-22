import WebpackComponent from "@corejslib/vue/webpack-components/firebase-messaging-worker";

export default class extends WebpackComponent {

    // static
    static get location () {
        return import.meta.dirname;
    }

    // properties
    get webpackResolveAlias () {
        return {
            ...super.webpackResolveAlias,
            "#vue": "@corejslib/vue-ext",
        };
    }
}
