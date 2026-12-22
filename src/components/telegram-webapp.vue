<template>
    <ext-panel @ready="_ready"/>
</template>

<script>
export default {
    "methods": {
        async _ready ( e ) {
            this.ext = e.detail.cmp;

            if ( !this.$app.telegram ) {
                this.$utils.alert( l10n( "Telegram web application initialized incorrectly" ) );

                return;
            }

            // load telegram components
            await import( "@/telegram-components" );

            const { "default": components } = await import( "#src/components/telegram/components" ),
                botComponent = components.get( this.$app.telegram.bot.type );

            if ( !botComponent ) return this.$app.telegram.close();

            await botComponent.runWebApp( this );
        },
    },
};
</script>
