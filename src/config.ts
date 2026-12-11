export type OverlayPosition = {
    x: number;
    y: number;
    width: number;
};

export type Section = {
    id: string;
    label: string;

    type:
        | "video"
        | "gallery"
        | "gift"
        | "rsvp";

    video?: string;
    background?: string;
    aspectRatio?: number;

    overlay?:
        | "countdown"
        | "maps";

    overlayPosition?: OverlayPosition;

    mapsUrl?: string;
    mapsButtonText?: string;
};

export type BankAccount = {
    bank: string;
    number: string;
    name: string;
};

export type NavigationIcon =
    | "home"
    | "couple"
    | "event"
    | "location"
    | "gallery"
    | "gift"
    | "rsvp";

export type NavigationItem = {
    id: string;
    label: string;
    icon: NavigationIcon;
};

/* =====================================
   SHARED INFORMATION
===================================== */

const mapsUrl =
    "https://www.google.com/maps?q=-7.670046806335449,112.60264587402344&z=17&hl=en";

const venue =
    "Kediaman Mempelai Wanita";

const address =
    "Dsn/Ds. Ketapanrame RT 14 RW 06, Trawas, Mojokerto";

const background =
    "/assets/images/background.jpeg";

/* =====================================
   WEDDING CONFIGURATION
===================================== */

export const wedding = {

    /* =====================================
       GENERAL INFORMATION
    ===================================== */

    couple: "Nirza & Udin",

    date: "Rabu, 30 Desember 2026",

    target: "2026-12-30T08:00:00+07:00",

    background,

    cover: "/assets/images/share-cover.jpeg",

    /* =====================================
       BRIDE
    ===================================== */

    bride: {
        nickname: "Nirza",

        name: "Nirza Balqisa Mabruroh, S.E.",

        parents:
            "Bapak Jono & Ibu Inayah",

        description: "Putri pertama",
    },

    /* =====================================
       GROOM
    ===================================== */

    groom: {
        nickname: "Udin",

        name: "Mochamad Udin",

        parents:
            "Bapak Ismail & Ibu Janah",

        description: "Putra ketiga",
    },

    /* =====================================
       THEME

       Dusty Blue - Soft Pink - Ivory
    ===================================== */

    theme: {
        primary: "#343E59",

        secondary: "#687A9E",

        background: "#F4EFEA",

        text: "#343E59",

        accent: "#687A9E",

        active: "#343E59",

        border: "#B4BFD0",

        inputBackground: "#FFFDFC",

        inputText: "#343E59",

        navigation: "#F4EFEA",

        navigationText: "#343E59",

        button: "#343E59",

        buttonText: "#FFFDFC",

        maxWidth: "480px",
    },

    /* =====================================
       OPENING
    ===================================== */

    opening: {
        enabled: true,

        video: "/assets/videos/IMG_01.mp4",

        aspectRatio: 9 / 16,

        guestPrefix:
            "Kepada Yth. Bapak/Ibu/Saudara/i",

        defaultGuest: "Tamu Undangan",

        buttonText: "Buka Undangan",

        position: {
            x: 50,

            y: 87,

            width: 90,
        },
    },

    /* =====================================
       BACKGROUND MUSIC
    ===================================== */

    music: {
        enabled: true,

        src: "/assets/audio/sabda-cinta.mp3",

        title: "Sabda Cinta - Budi Doremi",

        volume: 0.7,

        // startAt: 0:44,
        startAt: 44,

        loop: true,
    },

    /* =====================================
       WEDDING EVENTS
    ===================================== */

    event: {
        akad: {
            date: "Rabu, 30 Desember 2026",

            time: "08.00 WIB - Selesai",

            venue,

            address,

            mapsUrl,
        },

        reception: {
            date: "Selasa - Rabu, 29 - 30 Desember 2026",

            time: "Fleksibel",

            venue,

            address,

            mapsUrl,
        },
    },

    /* =====================================
       DYNAMIC SECTIONS
    ===================================== */

    sections: [
        {
            id: "home",

            label: "Home",

            type: "video",

            video: "/assets/videos/IMG_02.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "quote",

            label: "Wedding Quote",

            type: "video",

            video: "/assets/videos/IMG_03.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "couple",

            label: "Bride & Groom",

            type: "video",

            video: "/assets/videos/IMG_04.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "event",

            label: "Akad Nikah",

            type: "video",

            video: "/assets/videos/IMG_05.mp4",

            aspectRatio: 9 / 16,

            overlay: "countdown",

            overlayPosition: {
                x: 50,

                y: 72,

                width: 65,
            },
        },

        {
            id: "reception",

            label: "Resepsi Pernikahan",

            type: "video",

            video: "/assets/videos/IMG_06.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "location",

            label: "Lokasi Akad & Resepsi",

            type: "video",

            video: "/assets/videos/IMG_07.mp4",

            aspectRatio: 9 / 16,

            overlay: "maps",

            mapsUrl,

            mapsButtonText: "Lihat Lokasi",

            overlayPosition: {
                x: 50,

                y: 71,

                width: 48,
            },
        },

        {
            id: "gallery",

            label: "Our Moments",

            type: "gallery",

            background,
        },

        {
            id: "gift",

            label: "Wedding Gift",

            type: "gift",

            background,
        },

        {
            id: "rsvp",

            label: "RSVP & Wishes",

            type: "rsvp",

            background,
        },

        {
            id: "closing",

            label: "Closing",

            type: "video",

            video: "/assets/videos/IMG_08.mp4",

            aspectRatio: 9 / 16,
        },
    ] as Section[],

    /* =====================================
       PHOTO GALLERY
    ===================================== */

    gallery: [
        "/assets/images/gallery/gallery-01.jpeg",
    ] as string[],

    /* =====================================
       WEDDING GIFT
    ===================================== */

    accounts: [
        {
            bank: "BCA",

            number: "1991917727",

            name: "NIRZA BALQISA MABRUROH",
        },

        {
            bank: "BRI",

            number: "371601020454530",

            name: "NIRZA BALQISA MABRUROH",
        },
    ] as BankAccount[],

    gift: {
        title: "Wedding Gift",

        description:
            "Doa restu Anda merupakan hadiah terindah bagi kami. Namun, apabila Anda ingin memberikan tanda kasih, dapat melalui rekening berikut:",

        address: "",

        showAddress: false,

        defaultExpanded: false,
    },

    /* =====================================
       BOTTOM NAVIGATION
    ===================================== */

    navigation: {
        enabled: true,

        items: [
            {
                id: "home",

                label: "Home",

                icon: "home",
            },

            {
                id: "couple",

                label: "Couple",

                icon: "couple",
            },

            {
                id: "event",

                label: "Event",

                icon: "event",
            },

            {
                id: "location",

                label: "Map",

                icon: "location",
            },

            {
                id: "gallery",

                label: "Gallery",

                icon: "gallery",
            },

            {
                id: "gift",

                label: "Gift",

                icon: "gift",
            },

            {
                id: "rsvp",

                label: "RSVP",

                icon: "rsvp",
            },
        ] as NavigationItem[],

        aliases: {
            quote: "home",

            reception: "event",

            closing: "rsvp",
        } as Record<string, string>,
    },

    /* =====================================
       RSVP & GOOGLE SPREADSHEET
    ===================================== */

    rsvp: {
        enabled: true,

        // Masukkan URL deployment Apps Script
        // khusus Nirza & Udin.
        apiUrl: "https://script.google.com/macros/s/AKfycbzIA8jK1mimo_VKW4nVrxLghEOY14G16I8Mm-GFHbvlwKU2MbPpXbGkUnKwR85rLBVu8A/exec",

        title:
            "Konfirmasi Kehadiran dan Ucapan Doa",

        wishesTitle: "Ucapan Tamu",

        maxGuests: 5,

        submitText: "Kirim",
    },
};