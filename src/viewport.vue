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
    },
};
</script>
