export default [
    {
        "path": "/reset-password",
        "name": "reset-password",
        "meta": {

            // "public": true,
        },
        "component": () => import( "#src/components/reset-password.dialog" ),
    },
    {
        "path": "/confirm-email",
        "name": "confirm-email",
        "meta": {

            // "public": true,
        },
        "component": () => import( "#src/components/confirm-email" ),
    },
    {
        "path": "/change-email",
        "name": "change-email",
        "meta": {

            // "public": true,
        },
        "component": () => import( "#src/components/confirm-change-email" ),
    },
    {
        "path": "/telegram-webapp",
        "name": "telegram-webapp",
        "meta": {
            "public": true,
        },
        "component": () => import( "#src/components/telegram-web-app" ),
    },
];
