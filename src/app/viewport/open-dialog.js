import { installOpenDialog } from "@corejslib/vue/app/viewport/open-dialog.js";

export { openDialog } from "@corejslib/vue/app/viewport/open-dialog.js";

function append ( nodes, appendTo, el ) {

    // mount floated ext dialogs to the Ext.Viewport by default
    if ( !appendTo && el.tagName === "EXT-DIALOG" && el.getAttribute( "floated" ) !== "false" ) {
        appendTo = Ext.Viewport;
    }

    appendTo ||= document.body;

    if ( appendTo instanceof Ext.Component ) appendTo = appendTo.el.dom;

    appendTo.append( ...nodes );
}

function connect ( el, instance ) {
    if ( !el.tagName?.startsWith( "EXT-" ) ) return;

    let ext, resolveReady;

    const ready = new Promise( resolve => ( resolveReady = resolve ) );

    el.addEventListener(
        "ready",
        e => {
            ext = e.detail.cmp;

            // ext is destroyed
            if ( ext.destroyed ) {
                instance.$close();
            }
            else {
                instance.ext = ext;

                // unmount after ext has finished destroying itself
                ext.on( "destroy", () => queueMicrotask( () => instance.$close() ), null, { "single": true } );
            }

            resolveReady();
        },
        { "once": true }
    );

    return {
        ready,
        destroy () {
            if ( ext && !ext.destroyed && !ext.destroying ) ext.destroy();

            resolveReady();
        },
    };
}

/*
 * same as open-dialog.js, additionally:
 * appendTo: can be an ext component, defaults to Ext.Viewport for floated EXT-DIALOG
 * instance.ext: the related ext component, only for EXT-* root elements
 * instance.$close( result ): also destroys the related ext component
 */
export default {
    install ( app ) {
        installOpenDialog( app, { append, connect } );
    },
};
