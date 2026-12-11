import { wedding } from "../config";

/* =====================================
   TYPES
===================================== */

export type Attendance =
    | "Hadir"
    | "Tidak Hadir";

export type RsvpPayload = {
    name: string;
    attendance: Attendance;
    guests: number;
    message: string;
};

export type Wish = {
    id?: string;
    timestamp: string;
    name: string;
    attendance: Attendance;
    guests: number;
    message: string;
};

type ApiWish = {
    id?: string | number;
    timestamp?: string;
    createdAt?: string;
    name?: string;
    attendance?: Attendance;
    count?: number | string;
    guests?: number | string;
    guestCount?: number | string;
    message?: string;
};

type RsvpResponse = {
    success: boolean;
    message?: string;
    data?: ApiWish[] | null;
    wishes?: ApiWish[];
};

/* =====================================
   API CONFIGURATION
===================================== */

function getApiUrl(): string {
    const url = wedding.rsvp.apiUrl.trim();

    if (!url) {
        throw new Error(
            "Google Apps Script belum dikonfigurasi."
        );
    }

    return url;
}

/* =====================================
   REQUEST HELPER
===================================== */

async function request(
    url: string,
    options?: RequestInit
): Promise<RsvpResponse> {
    const controller =
        new AbortController();

    const timeout =
        window.setTimeout(() => {
            controller.abort();
        }, 20000);

    try {
        const response = await fetch(url, {
            ...options,

            signal: controller.signal,

            redirect: "follow",

            cache: "no-store",
        });

        if (!response.ok) {
            throw new Error(
                `HTTP Error ${response.status}`
            );
        }

        const text = await response.text();

        let result: RsvpResponse;

        try {
            result = JSON.parse(text) as RsvpResponse;
        } catch {
            throw new Error(
                "Respons server tidak valid. Periksa deployment Google Apps Script."
            );
        }

        if (!result || result.success !== true) {
            throw new Error(
                result?.message ||
                "Permintaan RSVP tidak berhasil."
            );
        }

        return result;

    } catch (error) {
        if (
            error instanceof Error &&
            error.name === "AbortError"
        ) {
            throw new Error(
                "Waktu tunggu habis. Periksa apakah konfirmasi sudah tersimpan sebelum mencoba kembali."
            );
        }

        throw error;

    } finally {
        window.clearTimeout(timeout);
    }
}

/* =====================================
   GET WEDDING WISHES
===================================== */

export async function getWishes(): Promise<Wish[]> {
    const url = new URL(getApiUrl());

    url.searchParams.set(
        "action",
        "list"
    );

    url.searchParams.set(
        "_t",
        String(Date.now())
    );

    const response =
        await request(url.toString(), {
            method: "GET",
        });

    const items =
        Array.isArray(response.data)
            ? response.data
            : Array.isArray(response.wishes)
                ? response.wishes
                : [];

    return items
        .filter(
            (item) =>
                item &&
                (
                    item.attendance === "Hadir" ||
                    item.attendance === "Tidak Hadir"
                )
        )
        .map<Wish>((item) => {
            const attendance: Attendance =
                item.attendance === "Tidak Hadir"
                    ? "Tidak Hadir"
                    : "Hadir";

            const rawCount = Number(
                item.count ??
                item.guests ??
                item.guestCount ??
                0
            );

            return {
                ...(
                    item.id !== undefined &&
                    item.id !== null
                        ? {
                            id: String(item.id),
                        }
                        : {}
                ),

                timestamp: String(
                    item.timestamp ??
                    item.createdAt ??
                    ""
                ),

                name: String(item.name ?? ""),

                attendance,

                guests:
                    attendance === "Tidak Hadir"
                        ? 0
                        : Number.isInteger(rawCount) &&
                          rawCount >= 0
                            ? rawCount
                            : 0,

                message: String(item.message ?? ""),
            };
        })
        .filter(
            (item) =>
                Boolean(
                    item.name.trim() &&
                    item.message.trim()
                )
        );
}

/* =====================================
   SUBMIT RSVP
===================================== */

export async function submitRsvp(
    payload: RsvpPayload
): Promise<RsvpResponse> {
    const name =
        payload.name.trim();

    const attendance =
        payload.attendance;

    const message =
        payload.message.trim();

    const maxGuests =
        wedding.rsvp.maxGuests;

    if (!name) {
        throw new Error(
            "Nama tamu wajib diisi."
        );
    }

    if (
        attendance !== "Hadir" &&
        attendance !== "Tidak Hadir"
    ) {
        throw new Error(
            "Status kehadiran tidak valid."
        );
    }

    const count =
        attendance === "Tidak Hadir"
            ? 0
            : Number(payload.guests);

    if (
        attendance === "Hadir" &&
        (
            !Number.isInteger(count) ||
            count < 1 ||
            count > maxGuests
        )
    ) {
        throw new Error(
            `Jumlah tamu harus antara 1 sampai ${maxGuests} orang.`
        );
    }

    const requestBody = {
        action: "submit",

        name,

        attendance,

        count,

        guests: count,

        message,
    };

    return await request(
        getApiUrl(),
        {
            method: "POST",

            headers: {
                "Content-Type":
                    "text/plain;charset=UTF-8",
            },

            body: JSON.stringify(requestBody),
        }
    );
}