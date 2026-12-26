export default {
    "public": [
        {
            "path": "/:pathMatch(.*)*",
            "component": () => import( "#src/components/404" ),
        },
        {
            "path": "/reset-password",
            "component": () => import( "#src/components/reset-password.dialog" ),
        },
        {
            "path": "/confirm-email",
            "component": () => import( "#src/components/confirm-email" ),
        },
        {
            "path": "/change-email",
            "component": () => import( "#src/components/confirm-change-email" ),
        },
        {
            "path": "/telegram-webapp",
            "component": () => import( "#src/components/telegram-webapp" ),
        },
    ],
};
