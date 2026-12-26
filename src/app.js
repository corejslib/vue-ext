import VueApp from "@corejslib/vue/app";
import Telegram from "#src/app/telegram";
import AuthenticationDialog from "#src/components/authentication/dialog";
import AuthorizationDialog from "#src/components/authorization.dialog";
import routes from "#src/routes";

export default class VueExtApp extends VueApp {
    #telegram;

    // properties
    get telegram () {
        return this.#telegram;
    }

    // public
    async init () {
        await super.init();

        this._addRoutes( routes );

        // init telegram
        this.#telegram = await Telegram.new( this );
    }

    async reload () {
        this.mask();

        return super.reload();
    }

    async signOut () {

        // mask viewport immidiately, this is required, when api is not connected
        this.mask();

        return super.signOut();
    }

    // protected
    async _onConnectionError ( res ) {
        if ( res ) this.utils.toast( res );

        this.unmask();

        await this.utils.alert( l10n( "Unable to connect to the API server. Check that you have an internet connection." ), {
            "title": l10n( "Connection error" ),
        } );

        this.mask();
    }

    async _onSignout ( res ) {
        if ( res ) this.utils.toast( res );

        this.unmask();

        await this.utils.alert( l10n( "Your session was terminated on the API server." ), {
            "title": l10n( "Session closed" ),
        } );

        this.mask();
    }

    // XXX
    async _onAuthentication () {
        const cmp = await this.viewport.vue.$openDialog( AuthenticationDialog );

        cmp.ext.show();

        this.unmask();

        return new Promise( resolve => {} );
    }

    async _onAuthorization () {
        const cmp = await this.viewport.vue.$openDialog( AuthorizationDialog );

        return cmp.show();
    }

    async _onAccessDenied () {
        const res = await this.utils.confirm( l10n( "Your access permissions were changed on API server. Please, reload application to apply updates." ), {
            "title": l10n( "Access denied" ),
            "iconCls": "fa-solid fa-triangle-exclamation",
            "okText": l10n( "Reload" ),
        } );

        if ( res ) {
            this.mask();

            await this.reload();
        }
    }
}
