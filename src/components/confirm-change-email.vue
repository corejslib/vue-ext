<template>
    <ext-panel @ready="_ready"/>
</template>

<script>
import AuthorizationDialog from "#src/components/authorization.dialog";

export default {
    "computed": {
        token () {
            return this.$route.query.token;
        },
    },

    "methods": {
        async _ready ( e ) {
            this.ext = e.detail.cmp;

            const token = this.token;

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

            this.$router.replace( "/" );
        },
    },
};
</script>
