import "#ext";
import "#ewc";
import VueViewport from "@corejslib/vue/app/viewport";
import mount from "#src/app/viewport/mount";
import openDialog from "#src/app/viewport/open-dialog";

// must be imported after ExtJS
await Promise.all( [

    //
    import( /* webpackPreload: true */ "@fortawesome/fontawesome-free/css/all.min.css" ),
    import( /* webpackPreload: true */ "./viewport/ext.override.masks.js" ),
] );

export default class VueExtViewport extends VueViewport {

    // public
    async init () {

        // set theme listeners
        this.app.theme.on( "darkModeChange", this.#applyTheme.bind( this ) );
        this.app.theme.on( "themeChange", this.#applyTheme.bind( this ) );

        // apply theme
        this.#applyTheme();

        await super.init();

        return new Promise( resolve => {
            Ext.application( {
                "name": "-",
                "quickTips": true,
                "launch": resolve,
            } );
        } );
    }

    async mount ( selector ) {

        // mount to the Ext.Viewport
        return super.mount( Ext.Viewport.el.dom );
    }

    // protected
    async _createVauApp () {
        const vue = await super._createVauApp();

        // components requires .toString() method,
        // because ext is trying to convert component to string when component is passed as scope to .on() call
        vue.config.globalProperties.toString = function toString () {
            return null;
        };

        vue.use( openDialog );
        vue.use( mount );

        return vue;
    }

    // private
    #applyTheme () {
        Ext.theme.Material.setColors( {
            ...this.app.theme.theme,
            "darkMode": this.app.theme.darkMode,
        } );
    }
}
