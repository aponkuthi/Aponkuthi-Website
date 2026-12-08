import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface OrderItemPayload {
  id: string;
  name: string;
  weight: string;
  price: number;
  quantity: number;
}

interface OrderRequestPayload {
  fullName: string;
  phone: string;
  address: string;
  deliveryZone: "inside_dhaka" | "outside_dhaka";
  notes?: string;
  items: OrderItemPayload[];
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidBdPhone(phone: string): boolean {
  const cleaned = phone.trim().replace(/[-\s]/g, "");
  return /^01[3-9]\d{8}$/.test(cleaned);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<OrderRequestPayload>;

    const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
    const phone =
      typeof body.phone === "string"
        ? body.phone.trim().replace(/[-\s]/g, "")
        : "";
    const address = typeof body.address === "string" ? body.address.trim() : "";
    const notes = typeof body.notes === "string" ? body.notes.trim() : "";
    const deliveryZone =
      body.deliveryZone === "inside_dhaka" || body.deliveryZone === "outside_dhaka"
        ? body.deliveryZone
        : null;
    const rawItems = Array.isArray(body.items) ? body.items : [];

    if (fullName.length < 2) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid full name." },
        { status: 400 }
      );
    }

    if (!isValidBdPhone(phone)) {
      return NextResponse.json(
        {
          success: false,
          error: "Please provide a valid 11-digit Bangladeshi phone number.",
        },
        { status: 400 }
      );
    }

    if (!deliveryZone) {
      return NextResponse.json(
        { success: false, error: "Please select a valid delivery zone." },
        { status: 400 }
      );
    }

    if (address.length < 6) {
      return NextResponse.json(
        { success: false, error: "Please provide a complete delivery address." },
        { status: 400 }
      );
    }

    if (rawItems.length === 0) {
      return NextResponse.json(
        { success: false, error: "Your cart is empty." },
        { status: 400 }
      );
    }

    const items: OrderItemPayload[] = [];
    for (const item of rawItems) {
      if (
        !item ||
        typeof item.name !== "string" ||
        typeof item.weight !== "string" ||
        typeof item.price !== "number" ||
        typeof item.quantity !== "number" ||
        !Number.isFinite(item.price) ||
        !Number.isInteger(item.quantity) ||
        item.price <= 0 ||
        item.quantity <= 0
      ) {
        return NextResponse.json(
          { success: false, error: "Invalid product item in order." },
          { status: 400 }
        );
      }
      items.push({
        id: typeof item.id === "string" ? item.id : `${item.name}-${item.weight}`,
        name: item.name.trim(),
        weight: item.weight.trim(),
        price: item.price,
        quantity: item.quantity,
      });
    }

    const gmailUser = process.env.GMAIL_USER?.trim();
    const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
    const receiverEmail = process.env.ORDER_RECEIVER_EMAIL?.trim() || gmailUser;

    if (!gmailUser || !gmailPass || !receiverEmail) {
      console.error("Missing Gmail SMTP configuration in .env");
      return NextResponse.json(
        {
          success: false,
          error: "Email service is not configured on the server.",
        },
        { status: 500 }
      );
    }

    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const totalItemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const deliveryFee = deliveryZone === "inside_dhaka" ? 70 : 120;
    const grandTotal = subtotal + deliveryFee;

    const now = new Date();
    const orderId = `AK-${now.getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const orderTimeBD = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      dateStyle: "medium",
      timeStyle: "short",
    }).format(now);

    const deliveryZoneShort =
      deliveryZone === "inside_dhaka" ? "Inside Dhaka" : "Outside Dhaka";

    const deliveryZoneLabel =
      deliveryZone === "inside_dhaka"
        ? "Inside Dhaka (৳70 • 24–48 hrs)"
        : "Outside Dhaka (৳120 • 48–72 hrs)";

    const itemRowsHtml = items
      .map(
        (item, index) => `
        <tr style="border-bottom: 1px solid #E6DCCD;">
          <td style="padding: 10px 8px; color: #57534E; font-size: 13px;">${index + 1}</td>
          <td style="padding: 10px 8px; color: #1C1917; font-size: 13px; font-weight: 600;">
            ${escapeHtml(item.name)}
            <div style="font-size: 11px; color: #B45309; font-weight: 500;">Weight: ${escapeHtml(item.weight)}</div>
          </td>
          <td style="padding: 10px 8px; text-align: center; color: #1C1917; font-size: 13px;">${item.quantity}</td>
          <td style="padding: 10px 8px; text-align: right; color: #57534E; font-size: 13px;">৳${item.price.toLocaleString()}</td>
          <td style="padding: 10px 8px; text-align: right; color: #135D18; font-size: 13px; font-weight: 700;">৳${(item.price * item.quantity).toLocaleString()}</td>
        </tr>`
      )
      .join("");

    const plainTextItems = items
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name} [${item.weight}] x ${item.quantity} = ৳${(
            item.price * item.quantity
          ).toLocaleString()}`
      )
      .join("\n");

    const previewSummary = `Phone: ${phone} • ${deliveryZoneShort} • ${items
      .map((i) => `${i.quantity}x ${i.name} (${i.weight})`)
      .join(", ")}`;

    const htmlBody = `
      <div style="display: none; max-height: 0; overflow: hidden; opacity: 0; mso-hide: all;">
        ${escapeHtml(previewSummary)}
      </div>
      <div style="font-family: 'Segoe UI', Arial, sans-serif; background-color: #FAF8F5; padding: 24px; color: #1C1917;">
        <div style="max-width: 620px; margin: 0 auto; background-color: #FFFFFF; border: 1px solid #E6DCCD; border-radius: 16px; overflow: hidden;">
          <div style="background-color: #135D18; padding: 22px 24px; color: #FFFFFF;">
            <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: #FDE68A; font-weight: 700;">
              New Cash-on-Delivery Order
            </div>
            <h1 style="margin: 6px 0 0; font-size: 22px; font-weight: 700;">
              APONKUTHI • New Customer Order
            </h1>
            <div style="margin-top: 6px; font-size: 12px; color: #E7E5E4;">
              Placed on: ${escapeHtml(orderTimeBD)} (Bangladesh Time)
            </div>
          </div>

          <div style="padding: 24px;">
            <h2 style="margin: 0 0 12px; font-size: 15px; color: #135D18; border-bottom: 1px solid #E6DCCD; padding-bottom: 8px;">
              Customer &amp; Delivery Details
            </h2>
            <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 20px;">
              <tr>
                <td style="padding: 6px 0; color: #57534E; width: 140px;">Full Name:</td>
                <td style="padding: 6px 0; color: #1C1917; font-weight: 600;">${escapeHtml(fullName)}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #57534E;">Phone Number:</td>
                <td style="padding: 6px 0;">
                  <a href="tel:+88${escapeHtml(phone)}" style="color: #135D18; font-weight: 700; text-decoration: none;">${escapeHtml(phone)}</a>
                  &nbsp;|&nbsp;
                  <a href="https://wa.me/88${escapeHtml(phone)}" style="color: #16A34A; font-weight: 600; text-decoration: none;">WhatsApp Customer</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #57534E;">Delivery Zone:</td>
                <td style="padding: 6px 0; color: #1C1917; font-weight: 600;">${escapeHtml(deliveryZoneLabel)}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; color: #57534E; vertical-align: top;">Full Address:</td>
                <td style="padding: 6px 0; color: #1C1917;">${escapeHtml(address)}</td>
              </tr>
              ${
                notes
                  ? `<tr>
                      <td style="padding: 6px 0; color: #57534E; vertical-align: top;">Order Notes:</td>
                      <td style="padding: 6px 0; color: #B45309; font-style: italic;">${escapeHtml(notes)}</td>
                    </tr>`
                  : ""
              }
            </table>

            <h2 style="margin: 0 0 12px; font-size: 15px; color: #135D18; border-bottom: 1px solid #E6DCCD; padding-bottom: 8px;">
              Ordered Items
            </h2>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
              <thead>
                <tr style="background-color: #FAF8F5; border-bottom: 2px solid #E6DCCD;">
                  <th style="padding: 8px; text-align: left; font-size: 11px; color: #57534E;">#</th>
                  <th style="padding: 8px; text-align: left; font-size: 11px; color: #57534E;">Product</th>
                  <th style="padding: 8px; text-align: center; font-size: 11px; color: #57534E;">Qty</th>
                  <th style="padding: 8px; text-align: right; font-size: 11px; color: #57534E;">Unit</th>
                  <th style="padding: 8px; text-align: right; font-size: 11px; color: #57534E;">Total</th>
                </tr>
              </thead>
              <tbody>
                ${itemRowsHtml}
              </tbody>
            </table>

            <div style="background-color: #FAF8F5; border: 1px solid #E6DCCD; border-radius: 12px; padding: 14px 16px;">
              <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
                <tr>
                  <td style="padding: 4px 0; color: #57534E;">Items Subtotal</td>
                  <td style="padding: 4px 0; text-align: right; font-weight: 600;">৳${subtotal.toLocaleString()}</td>
                </tr>
                <tr>
                  <td style="padding: 4px 0; color: #57534E;">Delivery Charge</td>
                  <td style="padding: 4px 0; text-align: right; font-weight: 600; color: #135D18;">৳${deliveryFee.toLocaleString()}</td>
                </tr>
                <tr style="border-top: 1px solid #E6DCCD;">
                  <td style="padding: 10px 0 0; font-size: 15px; font-weight: 700; color: #1C1917;">Total Payable (COD)</td>
                  <td style="padding: 10px 0 0; text-align: right; font-size: 18px; font-weight: 800; color: #B45309;">৳${grandTotal.toLocaleString()}</td>
                </tr>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;

    const textBody = `NEW ORDER - APONKUTHI
Time: ${orderTimeBD} (BD)
Payment: Cash on Delivery

CUSTOMER DETAILS
Name: ${fullName}
Phone: ${phone}
Zone: ${deliveryZoneLabel}
Address: ${address}
${notes ? `Notes: ${notes}\n` : ""}
ORDERED ITEMS
${plainTextItems}

SUMMARY
Subtotal: ৳${subtotal.toLocaleString()}
Delivery Charge: ৳${deliveryFee.toLocaleString()}
Total Payable (COD): ৳${grandTotal.toLocaleString()}
`;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    await transporter.sendMail({
      from: `"APONKUTHI Orders" <${gmailUser}>`,
      to: receiverEmail,
      subject: `🛍️ New Order Received! — ${fullName} • ৳${grandTotal.toLocaleString()} (${totalItemCount} ${totalItemCount === 1 ? "Item" : "Items"})`,
      text: textBody,
      html: htmlBody,
    });

    return NextResponse.json({
      success: true,
      orderId,
      subtotal,
      deliveryFee,
      grandTotal,
    });
  } catch (error) {
    console.error("Failed to process order email:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          "Could not send your order right now. Please try again or order via WhatsApp.",
      },
      { status: 500 }
    );
  }
}
