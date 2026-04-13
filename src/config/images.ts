
export const images = {
    logos: {
        logo: "/images/logos/logo-cat.svg",

    },
    avatars: {
        user: "/images/avatars/user.png",
    },
    icons: {},

} as const;

export type ImageKey = typeof images;