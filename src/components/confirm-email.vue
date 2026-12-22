<template>
    <ext-panel @ready="_ready"/>
</template>

<script>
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

            this.$router.replace( "/" );
        },
    },
};
</script>
