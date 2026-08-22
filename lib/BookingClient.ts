import { APIRequestContext, APIResponse } from "@playwright/test";

/**
 * A tiny API client for Restful-Booker, so tests read like sentences instead of
 * carrying raw URLs and headers. Note update()/delete() attach the token as a
 * `Cookie: token=...` header — the quirk this API requires (NOT Bearer).
 */
export class BookingClient {
  private token = "";
  constructor(
    private request: APIRequestContext,
    private base = "https://restful-booker.herokuapp.com",
  ) {}

  async auth(username = "admin", password = "password123"): Promise<string> {
    const res = await this.request.post(`${this.base}/auth`, { data: { username, password } });
    this.token = (await res.json()).token;
    return this.token;
  }

  ping(): Promise<APIResponse> {
    return this.request.get(`${this.base}/ping`);
  }

  create(booking: object): Promise<APIResponse> {
    return this.request.post(`${this.base}/booking`, { data: booking });
  }

  get(id: number | string): Promise<APIResponse> {
    return this.request.get(`${this.base}/booking/${id}`);
  }

  delete(id: number | string): Promise<APIResponse> {
    return this.request.delete(`${this.base}/booking/${id}`, {
      headers: { Cookie: `token=${this.token}` },
    });
  }
}

export const sampleBooking = {
  firstname: "Ada",
  lastname: "Lovelace",
  totalprice: 123,
  depositpaid: true,
  bookingdates: { checkin: "2026-01-01", checkout: "2026-01-05" },
  additionalneeds: "Breakfast",
};
