<template>
    <ext-panel fullscreen="true" layout='{"deferRender":false,"type":"card"}' scrollable="true" @ready="_ready">
        <router-view v-if="ready"/>
    </ext-panel>
</template>

<script>
import Viewport from "@corejslib/vue/viewport";
import AuthorizationDialog from "#src/components/authorization.dialog";

export default {
    "extends": Viewport,

    "methods": {
        async _ready ( e ) {
            const cmp = e?.detail?.cmp;
            if ( !cmp ) return;

            this.ext = cmp;

            return Viewport.methods._ready.call( this );
        },

        mask () {
            Ext.Viewport.mask();
        },

        unmask () {
            Ext.Viewport.unmask();
        },

        // XXX -----------------
        async routeConfirmEmail () {

            // parse toke
            var token = this.$router.searchParams.get( "token" );

            if ( !token ) {
                this.$toast( l10n( "Email confirmation token is invalid" ) );
            }
            else {
                const res = await this.$api.call( "session/confirm-email-by-token", token );

                if ( res.ok ) {
                    this.$toast( l10n( "Email confirmed successfully" ) );
                }
                else {
                    this.$toast( res );
                }
            }

            this.$router.reload( "/", { "replace": true } );
        },

        async routeChangeEmail () {

            // parse toke
            var token = this.$router.searchParams.get( "token" );

            if ( token ) {
                const cmp = await this.$openDialog( AuthorizationDialog, {
                    "props": {
                        "emailHint": false,
                        "authorize": async options => {
                            const res = await this.$api.call( "account/set-email-by-token", token, options );

                            if ( res.ok ) {
                                this.$router.reload( "/", { "replace": true } );

                                this.$toast( l10n( "Email address changed" ) );
                            }

                            return res;
                        },
                    },
                } );

                this.$app.unmask();

                await cmp.show();
            }

            this.$router.reload( "/", { "replace": true } );
        },

        async routeTelegramWebApp () {
            if ( !this.$app.telegram ) {
                this.$utils.alert( l10n( "Telegram web application initialized incorrectly" ) );

                return;
            }

            // load telegram components
            await import( "@/telegram-components" );

            const components = ( await import( "#src/components/telegram/components" ) ).default;

            const botComponent = components.get( this.$app.telegram.bot.type );

            if ( !botComponent ) return this.$app.telegram.close();

            await botComponent.runWebApp( this );
        },
    },
};
</script>
