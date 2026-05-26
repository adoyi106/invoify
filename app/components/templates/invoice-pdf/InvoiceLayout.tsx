import { ReactNode } from "react";

// Types
import { InvoiceType } from "@/types";

type InvoiceLayoutProps = {
    data: InvoiceType;
    children: ReactNode;
};

export default function InvoiceLayout({ data, children }: InvoiceLayoutProps) {
    const { sender, receiver, details } = data;

    // Instead of fetching all signature fonts, get the specific one user selected.
    const fontHref = details.signature?.fontFamily
        ? `https://fonts.googleapis.com/css2?family=${details?.signature?.fontFamily}&display=swap`
        : "";

    const head = (
        <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link
                rel="preconnect"
                href="https://fonts.gstatic.com"
                crossOrigin="anonymous"
            />
            <link
                href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap"
                rel="stylesheet"
            ></link>
            {details.signature?.fontFamily && (
                <>
                    <link href={fontHref} rel="stylesheet" />
                </>
            )}
        </>
    );

    return (
        <>
            {head}
            <section style={{ fontFamily: "Outfit, sans-serif" }}>
                <div
                    className="flex flex-col p-4 sm:p-10 bg-white rounded-xl min-h-[60rem]"
                    style={{ position: "relative" }}
                >
                    {details.invoiceLogo && (
                        <div
                            style={{
                                position: "absolute",
                                top: 0,
                                right: 0,
                                bottom: 0,
                                left: 0,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                opacity: 0.1,
                                zIndex: 0,
                                pointerEvents: "none",
                                overflow: "hidden",
                            }}
                        >
                            <img
                                src={details.invoiceLogo}
                                style={{ width: "auto", height: "60%" }}
                                alt=""
                            />
                        </div>
                    )}
                    <div style={{ position: "relative", zIndex: 1 }}>
                        {children}
                    </div>
                </div>
            </section>
        </>
    );
}
