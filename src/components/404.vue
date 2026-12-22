<template>
    <ext-panel ref="errorPanel" layout="fit">
        <slot name="errorPanel">
            <ext-container layout='{"align":"center","pack":"center","type":"vbox"}' style="text-align: center">
                <ext-container :html="l10n(`404 Page not found`)"/>
                <ext-container ref="errorMessage"/>
                <ext-container height="10"/>
                <ext-button iconCls="fa-solid fa-home" :text="l10n(`Homepage`)" ui="action" @tap="gotoHomepage"/>
            </ext-container>
        </slot>
    </ext-panel>
</template>

<script>
export default {
    "methods": {
        gotoHomepage () {
            this.$router.push( "/" );
        },
    },
};
</script>
