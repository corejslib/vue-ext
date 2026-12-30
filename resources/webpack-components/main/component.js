import WebpackComponent from "@corejslib/vue/webpack-components/main";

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

            "#ext$": "@corejslib/ext/ext-" + this.buildOptions.extVersion,
            "#ext": "@corejslib/ext/resources/ext-" + this.buildOptions.extVersion,
            "#ewc$": "@corejslib/ext/ewc-" + this.buildOptions.ewcVersion,
            "#ewc": "@corejslib/ext/resources/ewc-" + this.buildOptions.ewcVersion,
            "#ext-charts$": "@corejslib/ext/ext-charts-" + this.buildOptions.extVersion,
        };
    }

    // protected
    async _buildWebpackConfig () {
        const config = await super._buildWebpackConfig();

        // config.module.rules[1].exclude.push( /[\\/]resources[\\/]ext-[\d.]+[\\/]/, /[\\/]resources[\\/]ewc-[\d.]+[\\/]/ );

        // config.optimization.splitChunks.cacheGroups["ext-charts"] = {
        //     "name": "ext-charts",
        //     test ( module ) {
        //         if ( !module.resource ) return;

        //         const resource = module.resource.replaceAll( "\\", "/" );

        //         if ( resource.includes( "@corejslib/ext/src/ext-charts-" ) ) return true;

        //         if ( resource.includes( "@corejslib/ext/resources/ext-" + this.buildOptions.extVersion + "/charts.js" ) ) return true;
        //     },
        //     "priority": -9,
        //     "chunks": "all",
        // };

        // config.optimization.splitChunks.cacheGroups["ext"] = {
        //     "name": "ext",
        //     "test": /@corejslib[\\/]ext[\\/]/,
        //     "priority": -9,
        //     "chunks": "initial",
        // };

        return config;
    }

    _getVueLoaderOptions () {
        const options = {
            ...super._getVueLoaderOptions(),
        };

        if ( options.compilerOptions ) {
            options.compilerOptions = {
                ...options.compilerOptions,
            };
        }
        else {
            options.compilerOptions = {};
        }

        options.compilerOptions.isCustomElement = tag => tag.startsWith( "ext-" );

        return options;
    }
}
