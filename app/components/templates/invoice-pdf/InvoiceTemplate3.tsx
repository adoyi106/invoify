import React from "react";

// Components
import { InvoiceLayout } from "@/app/components";

// Helpers
import { formatNumberWithCommas, isDataUrl } from "@/lib/helpers";

// Variables
import { DATE_OPTIONS } from "@/lib/variables";

// Types
import { InvoiceType } from "@/types";

const InvoiceTemplate3 = (data: InvoiceType) => {
    const { sender, receiver, details } = data;

    return (
        <InvoiceLayout data={data}>
            {/* Sender breadcrumb */}
            <div
                className="pb-2 mb-6 text-xs text-gray-500"
                style={{ borderBottom: "1px solid #d1d5db" }}
            >
                {[sender.name, sender.address, `${sender.zipCode} ${sender.city}`, sender.country]
                    .filter(Boolean)
                    .join("  ·  ")}
            </div>

            {/* Recipient block (left) + Logo & invoice meta (right) */}
            <div className="flex justify-between items-start">
                <div>
                    <p
                        className="text-xs text-gray-400 uppercase mb-1"
                        style={{ letterSpacing: "0.1em" }}
                    >
                        Bill To
                    </p>
                    <p className="font-bold text-gray-900">{receiver.name}</p>
                    <address className="not-italic text-sm text-gray-600 mt-1" style={{ lineHeight: "1.6" }}>
                        {receiver.address && <>{receiver.address}<br /></>}
                        {receiver.zipCode} {receiver.city}<br />
                        {receiver.country}
                    </address>
                </div>

                <div className="text-right">
                    {details.invoiceLogo && (
                        <img
                            src={details.invoiceLogo}
                            width={140}
                            height={80}
                            alt={`Logo of ${sender.name}`}
                            style={{ marginLeft: "auto", marginBottom: "12px" }}
                        />
                    )}
                    <table
                        className="text-sm"
                        style={{
                            borderCollapse: "separate",
                            borderSpacing: "0 4px",
                            marginLeft: "auto",
                        }}
                    >
                        <tbody>
                            <tr>
                                <td className="text-gray-500 pr-6 text-right">Invoice Date:</td>
                                <td className="font-bold text-gray-900">
                                    {new Date(details.invoiceDate).toLocaleDateString("en-US", DATE_OPTIONS)}
                                </td>
                            </tr>
                            <tr>
                                <td className="text-gray-500 pr-6 text-right">Due Date:</td>
                                <td className="font-bold text-gray-900">
                                    {new Date(details.dueDate).toLocaleDateString("en-US", DATE_OPTIONS)}
                                </td>
                            </tr>
                            <tr>
                                <td className="text-gray-500 pr-6 text-right">Invoice #:</td>
                                <td className="font-bold text-gray-900">{details.invoiceNumber}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* "Invoice" section heading */}
            <div className="mt-10 text-center">
                <p
                    className="text-sm text-gray-600 uppercase"
                    style={{ letterSpacing: "0.15em" }}
                >
                    Invoice
                </p>
            </div>
            <div className="mt-2" style={{ borderBottom: "2px solid #1f2937" }}></div>

            {/* Letter-style greeting */}
            <div className="mt-6 text-sm text-gray-800">
                <p>Dear Sir/Madam,</p>
                <p className="mt-3 text-gray-600" style={{ lineHeight: "1.6" }}>
                    {details.additionalNotes ||
                        "We hereby invoice you for the following positions and kindly request settlement of the amount by the due date."}
                </p>
            </div>

            {/* Items table */}
            <table
                className="w-full mt-6 text-sm"
                style={{ borderCollapse: "collapse" }}
            >
                <thead>
                    <tr>
                        <th
                            className="border border-gray-400 px-4 py-2 text-center font-bold text-gray-800"
                            style={{ width: "75%", backgroundColor: "#f9fafb" }}
                        >
                            Description
                        </th>
                        <th
                            className="border border-gray-400 px-4 py-2 text-center font-bold text-gray-800"
                            style={{ backgroundColor: "#f9fafb" }}
                        >
                            Total
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {details.items.map((item, index) => (
                        <tr key={index}>
                            <td className="border border-gray-300 px-4 py-3 text-gray-800 align-top">
                                <p className="font-medium">{item.name}</p>
                                {item.description && (
                                    <p className="text-xs text-gray-500 mt-1 whitespace-pre-line">
                                        {item.description}
                                    </p>
                                )}
                            </td>
                            <td className="border border-gray-300 px-4 py-3 text-right text-gray-800 align-top">
                                {formatNumberWithCommas(Number(item.total))} {details.currency}
                            </td>
                        </tr>
                    ))}

                    {/* Sub Total */}
                    <tr>
                        <td className="border border-gray-300 px-4 py-2 text-right font-semibold text-gray-700">
                            Sub Total
                        </td>
                        <td className="border border-gray-300 px-4 py-2 text-right text-gray-700">
                            {formatNumberWithCommas(Number(details.subTotal))} {details.currency}
                        </td>
                    </tr>

                    {/* Discount */}
                    {details.discountDetails?.amount != undefined &&
                        details.discountDetails.amount > 0 && (
                            <tr>
                                <td className="border border-gray-300 px-4 py-2 text-right font-semibold text-gray-700">
                                    Discount
                                </td>
                                <td className="border border-gray-300 px-4 py-2 text-right text-gray-700">
                                    {details.discountDetails.amountType === "amount"
                                        ? `- ${details.discountDetails.amount} ${details.currency}`
                                        : `- ${details.discountDetails.amount}%`}
                                </td>
                            </tr>
                        )}

                    {/* Tax */}
                    {details.taxDetails?.amount != undefined &&
                        details.taxDetails.amount > 0 && (
                            <tr>
                                <td className="border border-gray-300 px-4 py-2 text-right font-semibold text-gray-700">
                                    Tax
                                    {details.taxDetails.amountType === "percentage"
                                        ? ` (${details.taxDetails.amount}%)`
                                        : ""}
                                </td>
                                <td className="border border-gray-300 px-4 py-2 text-right text-gray-700">
                                    {details.taxDetails.amountType === "amount"
                                        ? `+ ${details.taxDetails.amount} ${details.currency}`
                                        : `+ ${details.taxDetails.amount}%`}
                                </td>
                            </tr>
                        )}

                    {/* Shipping */}
                    {details.shippingDetails?.cost != undefined &&
                        details.shippingDetails.cost > 0 && (
                            <tr>
                                <td className="border border-gray-300 px-4 py-2 text-right font-semibold text-gray-700">
                                    Shipping
                                </td>
                                <td className="border border-gray-300 px-4 py-2 text-right text-gray-700">
                                    {details.shippingDetails.costType === "amount"
                                        ? `+ ${details.shippingDetails.cost} ${details.currency}`
                                        : `+ ${details.shippingDetails.cost}%`}
                                </td>
                            </tr>
                        )}

                    {/* Total */}
                    <tr>
                        <td
                            className="border border-gray-400 px-4 py-2 text-right font-bold text-gray-900"
                            style={{ backgroundColor: "#f9fafb" }}
                        >
                            Total
                        </td>
                        <td
                            className="border border-gray-400 px-4 py-2 text-right font-bold text-gray-900"
                            style={{ backgroundColor: "#f9fafb" }}
                        >
                            {formatNumberWithCommas(Number(details.totalAmount))} {details.currency}
                        </td>
                    </tr>
                </tbody>
            </table>

            {/* Payment terms */}
            {details.paymentTerms && (
                <p className="mt-3 text-xs text-gray-600">
                    <span className="font-semibold">Payment terms:</span> {details.paymentTerms}
                </p>
            )}

            {/* Total in words */}
            {details.totalAmountInWords && (
                <p className="mt-1 text-xs text-gray-600">
                    <span className="font-semibold">Amount in words:</span>{" "}
                    <em>
                        {details.totalAmountInWords} {details.currency}
                    </em>
                </p>
            )}

            {/* Signature */}
            {details?.signature?.data && isDataUrl(details?.signature?.data) ? (
                <div className="mt-6">
                    <p className="text-sm font-semibold text-gray-800">Signature:</p>
                    <img
                        src={details.signature.data}
                        width={120}
                        height={60}
                        alt={`Signature of ${sender.name}`}
                    />
                </div>
            ) : details.signature?.data ? (
                <div className="mt-6">
                    <p className="text-sm text-gray-800">Signature:</p>
                    <p
                        style={{
                            fontSize: 30,
                            fontWeight: 400,
                            fontFamily: `${details.signature.fontFamily}, cursive`,
                            color: "black",
                        }}
                    >
                        {details.signature.data}
                    </p>
                </div>
            ) : null}

            {/* Push footer to bottom */}
            <div style={{ flex: 1 }}></div>

            {/* Three-column footer */}
            <div
                className="mt-10 pt-4 grid grid-cols-3 gap-6 text-xs text-gray-700"
                style={{ borderTop: "2px solid #1f2937" }}
            >
                <div>
                    <p className="font-bold text-gray-900 mb-1">Company</p>
                    <p>{sender.name}</p>
                    <p>{sender.address}</p>
                    <p>
                        {sender.zipCode} {sender.city}
                    </p>
                    <p>{sender.country}</p>
                </div>
                <div>
                    <p className="font-bold text-gray-900 mb-1">Bank details</p>
                    {details.paymentInformation?.bankName && (
                        <p>Bank: {details.paymentInformation.bankName}</p>
                    )}
                    {details.paymentInformation?.accountName && (
                        <p>Account: {details.paymentInformation.accountName}</p>
                    )}
                    {details.paymentInformation?.accountNumber && (
                        <p>No: {details.paymentInformation.accountNumber}</p>
                    )}
                </div>
                <div>
                    <p className="font-bold text-gray-900 mb-1">Contact</p>
                    {sender.phone && <p>Tel: {sender.phone}</p>}
                    {sender.email && <p>Email: {sender.email}</p>}
                </div>
            </div>
            <p className="mt-2 text-right text-xs text-gray-400">
                Invoice {details.invoiceNumber}
            </p>
        </InvoiceLayout>
    );
};

export default InvoiceTemplate3;
