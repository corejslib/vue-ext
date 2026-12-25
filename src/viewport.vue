<template>
    <ext-panel fullscreen="true" layout='{"deferRender":false,"type":"card"}' scrollable="true" @ready="_ready">
        <router-view v-if="ready"/>
    </ext-panel>
</template>

<script>
import Viewport from "@corejslib/vue/viewport";

export default {
    "extends": Viewport,

    "methods": {

        // public
        mask () {
            Ext.Viewport.mask();
        },

        unmask () {
            Ext.Viewport.unmask();
        },

        // protected
        async _ready ( e ) {
            const cmp = e?.detail.cmp;
            if ( !cmp ) return;

            this.ext = cmp;

            return Viewport.methods._ready.call( this );
        },
    },
};
</script>
