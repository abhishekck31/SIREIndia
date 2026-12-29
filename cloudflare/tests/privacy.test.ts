import assert from "node:assert/strict";
import { test } from "node:test";
import sharp from "sharp";
import { admin, change, count, customer, emptyDatabase, first, freshDatabase, picture, SETUP_CODE, TEST_ADDRESS, Visitor } from "./setup";

freshDatabase();

test("customers see only their own records", async () => {
    const { visitor: ramesh } = await customer();
    const { visitor: lakshmi } = await customer("Lakshmi S.", "card", 5000, "9999999998");
    const [month] = await ramesh.months();
    await lakshmi.get(`pay/${month.id}`, 404);
    await lakshmi.pay(month.id, undefined, 404);
    const proof = await ramesh.pay(month.id);
    assert.equal((await lakshmi.get("dashboard")).customer.name, "Lakshmi S.");
    const image = `proofs/${proof}/image`;
    assert.equal((await lakshmi.request("GET", image)).status, 404);
    assert.equal((await new Visitor().request("GET", image)).status, 401);
    for (const allowed of [ramesh, admin]) {
        const response = await allowed.request("GET", image);
        assert.deepEqual([response.status, response.headers.get("content-type")], [200, "image/avif"]);
        assert.match(response.headers.get("cache-control")!, /no-store/);
        assert.equal((await sharp(Buffer.from(await response.arrayBuffer())).metadata()).width, 300);
    }
});

test("every admin address refuses customers and visitors", async () => {
    const { visitor, loginId } = await customer();
    const proof = await visitor.pay((await visitor.months())[0].id);
    const gets = ["requests", "payments", `payments/${proof}`, "customers", `customers/${loginId}`, "payouts", "partners", "partners/1"];
    const posts = [
        "requests/1/approve", "requests/1/reject", `payments/${proof}/accept`, `payments/${proof}/reject`, `payments/${proof}/undo`,
        `customers/${loginId}/bank`, `customers/${loginId}/password`, `customers/${loginId}/referrer`, "partners", "partners/1", "payouts/1/paid", "payouts/1/undo", "pay/1",
    ];
    for (const who of [visitor, new Visitor()]) {
        for (const path of gets) await who.get(`admin/${path}`, 401);
        for (const path of posts) await who.post(`admin/${path}`, { reason: "x", transactionId: "123456" }, 401);
    }
    assert.equal(await count("proofs", "status = 'pending'"), 1);
    await admin.get("dashboard", 401);
});

test("login keeps roles apart, and passwords and logins are stored only as hashes", async () => {
    const { visitor, loginId } = await customer();
    const { password } = (await first<{ password: string }>("SELECT password FROM accounts WHERE login_id = ?", loginId))!;
    assert.match(password, /^scrypt\$/);
    assert.ok(!password.includes("my-own-secret"));
    assert.equal(await count("sessions", `token_hash = '${visitor.cookies.get("sire_session")}'`), 0);
    await new Visitor().post("login", { role: "admin", id: loginId, password: "my-own-secret" }, 400);
    await new Visitor().post("login", { id: "owner", password: "first-secret-1" }, 400);
    await new Visitor().post("login", { id: loginId.toLowerCase(), password: "my-own-secret" });
});

test("password guessing is slowed down, also when the guesses come together", async () => {
    const { loginId } = await customer();
    const guesser = new Visitor();
    await guesser.get("me");
    const guess = (password: string) =>
        guesser.request("POST", "login", JSON.stringify({ id: loginId, password }), { "x-csrftoken": guesser.cookies.get("sire_csrf")! });
    const answers = await Promise.all(Array.from({ length: 12 }, () => guess("wrong").then((response) => response.status)));
    assert.deepEqual(answers.sort(), [...Array(5).fill(400), ...Array(7).fill(429)]);
    assert.equal((await guess("my-own-secret")).status, 429);
});

test("logging in often with the right password is never blocked", async () => {
    const { loginId } = await customer();
    for (let i = 0; i < 7; i++) await new Visitor().post("login", { id: loginId, password: "my-own-secret" });
    assert.equal(await count("attempts", "key LIKE 'login:%'"), 0);
});

test("the first login must choose a password", async () => {
    const visitor = new Visitor();
    await visitor.post("requests", { name: "Ramesh K.", mobile: "9999999999", plan: "card", amount: 5000 });
    const [request] = (await admin.get("admin/requests")).requests;
    const made = await admin.post(`admin/requests/${request.id}/approve`);
    await visitor.post("login", { id: made.customer.id, password: made.password });
    await visitor.get("dashboard", 403);
    for (const weak of ["12345678", "short", "Password123", "sire-1001", made.password]) {
        await visitor.post("password", { current: made.password, new: weak }, 400);
    }
    await visitor.post("password", { current: made.password, new: "my-own-secret" });
    await visitor.get("dashboard");
});

test("a reset logs the customer out, and so does logging out", async () => {
    const { visitor, loginId } = await customer();
    const made = await admin.post(`admin/customers/${loginId}/password`);
    await visitor.get("dashboard", 401);
    await new Visitor().post("login", { id: loginId, password: "my-own-secret" }, 400);
    const again = new Visitor();
    await again.post("login", { id: loginId, password: made.password });
    const session = again.cookies.get("sire_session")!;
    await again.post("logout");
    again.cookies.set("sire_session", session); // An old copy of the cookie is worth nothing.
    assert.equal((await again.get("me")).user, null);
});

test("only an admin can change a saved bank account", async () => {
    const { visitor, loginId } = await customer("Suma N.", "income", 100000);
    const bank = { holder: "Suma N.", bankName: "Sample Bank", number: "0000 0000 1234", ifsc: "smpl0000000" };
    await visitor.post("bank", { ...bank, ifsc: "WRONG" }, 400);
    await visitor.post("bank", bank);
    await visitor.post("bank", { ...bank, number: "999999999999" }, 403);
    assert.deepEqual((await visitor.get("dashboard")).bank, { holder: "Suma N.", bankName: "Sample Bank", number: "XXXX 1234", ifsc: "" });
    await admin.post(`admin/customers/${loginId}/bank`, { ...bank, number: "999999995678" });
    assert.equal((await admin.get(`admin/customers/${loginId}`)).bank.number, "999999995678");
});

test("changes need the site's own token and address", async () => {
    const visitor = new Visitor();
    const login = JSON.stringify({ role: "admin", id: "owner", password: "first-secret-1" });
    assert.equal((await visitor.request("POST", "login", login)).status, 403);
    await visitor.get("me");
    const token = { "x-csrftoken": visitor.cookies.get("sire_csrf")! };
    assert.equal((await visitor.request("POST", "login", login, { ...token, origin: "https://elsewhere.example" })).status, 403);
    assert.equal((await visitor.request("POST", "login", login, { ...token, origin: "http://sireindia.test" })).status, 200);
});

test("only real pictures are kept, small and without hidden data", async () => {
    const { visitor } = await customer();
    const [{ id }] = await visitor.months();
    await visitor.pay(id, undefined, 400, Buffer.from("<script>alert(1)</script>"));
    await visitor.pay(id, undefined, 400, Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"/>'));
    await visitor.pay(id, undefined, 400, await picture(9000, 5000));
    await visitor.pay(id, "<b>", 400);
    const upload = await picture(1080, 2400, "jpeg");
    assert.ok((await sharp(upload).metadata()).exif);
    const proof = await visitor.pay(id, undefined, 200, upload);
    const stored = Buffer.from(await (await visitor.request("GET", `proofs/${proof}/image`)).arrayBuffer());
    const { format, width, height, exif, icc } = await sharp(stored).metadata();
    assert.deepEqual([format, width, height, exif, icc], ["heif", 640, 1422, undefined, undefined]);
});

test("a photo taken sideways is turned upright, and a busy one still ends up small", async () => {
    const { visitor } = await customer();
    const [{ id }] = await visitor.months();
    const noise = { create: { width: 1200, height: 900, channels: 3 as const, background: "grey", noise: { type: "gaussian" as const, mean: 128, sigma: 40 } } };
    const sideways = await sharp(noise).withMetadata({ orientation: 6 }).jpeg({ quality: 60 }).toBuffer();
    const proof = await visitor.pay(id, undefined, 200, sideways);
    const stored = Buffer.from(await (await visitor.request("GET", `proofs/${proof}/image`)).arrayBuffer());
    const { width, height } = await sharp(stored).metadata();
    assert.deepEqual([width, height], [900, 1200]);
    assert.ok(stored.length < 250_000, `${stored.length} bytes`);
});

test("too big uploads are refused before reading", async () => {
    const visitor = new Visitor();
    await visitor.get("me");
    const headers = { "x-csrftoken": visitor.cookies.get("sire_csrf")! };
    assert.equal((await visitor.request("POST", "pay/1", "x".repeat(5 * 1024 * 1024), headers)).status, 413);
});

test("payment details come from settings", async () => {
    const { visitor: card } = await customer();
    const { visitor: income } = await customer("Suma N.", "income", 200000);
    const [cardPay, incomePay] = [`pay/${(await card.months())[0].id}`, `pay/${(await income.months())[0].id}`];
    assert.equal((await card.get(cardPay)).payTo, null);
    assert.equal((await income.get(incomePay)).payTo, null);
    change({ UPI_ID: "sample@upi", BANK_ACCOUNT_NAME: "Sample", BANK_NAME: "Sample Bank", BANK_ACCOUNT_NUMBER: "000000000000", BANK_IFSC: "SMPL0000000" });
    const { payTo } = await card.get(cardPay);
    assert.match(payTo.link, /pa=sample@upi&pn=SIRE%20India&am=5000\.00&cu=INR&tn=SIRE-1001%20Month%201$/);
    assert.match(payTo.qr, /^data:image\/svg\+xml/);
    assert.deepEqual((await income.get(incomePay)).payTo, { type: "bank", holder: "Sample", bankName: "Sample Bank", number: "000000000000", ifsc: "SMPL0000000" });
});

test("bad requests are refused politely", async () => {
    const visitor = new Visitor();
    for (const wrong of [{ plan: "card", amount: 7000 }, { plan: "gold", amount: 1000 }, { plan: "card", amount: true }]) {
        await visitor.post("requests", { name: "A", mobile: "9999999999", ...wrong }, 400);
    }
    await visitor.post("requests", { name: "A", mobile: "123", plan: "card", amount: 1000 }, 400);
    await visitor.post("requests", { name: "A", mobile: "9999999999", plan: "card", amount: 1000, website: "spam" });
    assert.deepEqual((await admin.get("admin/requests")).requests, []);
    for (const path of ["nothing", "admin/customers/SIRE-9999", "admin/payments/999", "admin/customers/__proto__"]) await admin.get(path, 404);
});

test("office logins are made only with the setup code, and never by a customer's ID", async () => {
    const stranger = new Visitor();
    const login = { id: "helper", name: "Helper", password: "helper-pass-1" };
    await stranger.post("admin/setup", { ...login, code: "wrong" }, 400);
    await stranger.post("admin/setup", { ...login, code: SETUP_CODE, password: "short" }, 400);
    change({ SETUP_CODE: "" });
    await stranger.post("admin/setup", { ...login, code: "" }, 403);
    change({});
    await admin.post("admin/setup", { code: SETUP_CODE, id: "owner", name: "Owner", password: "first-secret-2" });
    await admin.get("admin/requests", 401); // A new password logs that person out.
    await stranger.post("login", { role: "admin", id: "owner", password: "first-secret-1" }, 400);
    await stranger.post("login", { role: "admin", id: "owner", password: "first-secret-2" });
    assert.equal(await count("accounts"), 1);
});

test("made-up customers are only for the test address", async () => {
    const DEMO_NOW = "2027-02-11T10:30:00+05:30";
    const closed = async (visitor: Visitor) => {
        await visitor.get("demo", 404);
        await visitor.post("demo", {}, 404);
        await visitor.post("demo/open", { who: "office" }, 404);
    };
    await closed(new Visitor());
    await closed(new Visitor(TEST_ADDRESS)); // The right address, without the setting.
    change({ DEMO_NOW });
    await closed(new Visitor()); // The setting, at the real site's address.
    const visitor = new Visitor(TEST_ADDRESS);
    await visitor.post("demo", {}, 409); // The database isn't empty.
    await visitor.post("demo/open", { who: "office" }, 404); // Only the made-up people can be opened.
});

test("on the test address, anyone can open the made-up people without a password", async () => {
    await emptyDatabase();
    change({ DEMO_NOW: "2027-02-11T10:30:00+05:30" });
    const visitor = new Visitor(TEST_ADDRESS);
    const page = async () => (await visitor.request("GET", "demo")).text();
    assert.match(await page(), /Add the made-up customers/);
    await visitor.post("demo");
    assert.match(await page(), /Open as the office/);

    assert.deepEqual(await visitor.post("demo/open", { who: "card" }), { page: "/dashboard" });
    assert.equal((await visitor.get("dashboard")).plans[0].kind, "card");
    await visitor.post("demo/open", { who: "income" });
    assert.equal((await visitor.get("dashboard")).plans[0].kind, "income");
    await visitor.get("admin/payments", 401);
    await visitor.post("demo/open", { who: "office" });
    assert.equal((await visitor.get("admin/payments")).waiting.length, 1);
    await visitor.post("demo/open", { who: "constructor" }, 404);
});

test("customers can ask only for the plans that are open", async () => {
    const { visitor: ramesh } = await customer();
    const visitor = new Visitor();
    const card = { name: "Lakshmi S.", mobile: "9999999998", plan: "card", amount: 5000 };
    const income = { ...card, plan: "income", amount: 100000 };
    change({ OPEN_PLANS: "none" });
    await visitor.post("requests", card, 403);
    change({ OPEN_PLANS: "card" });
    await visitor.post("requests", card);
    await visitor.post("requests", income, 403);
    await ramesh.post("another-plan", income, 403);
    assert.equal(await count("requests", "status = 'new'"), 1);
});

test("the office sees where customers pay, and what is missing or can't be right", async () => {
    const { visitor: ramesh } = await customer();
    await ramesh.get("admin/pay-details", 401);
    const bank = ["BANK_ACCOUNT_NAME", "BANK_NAME", "BANK_ACCOUNT_NUMBER", "BANK_IFSC"];
    assert.deepEqual(await admin.get("admin/pay-details"), { upi: null, bank: null, problems: { upi: ["UPI_ID"], bank } });
    const right = { UPI_ID: "sample@upi", BANK_ACCOUNT_NAME: "Sample", BANK_NAME: "Sample Bank", BANK_ACCOUNT_NUMBER: "0000 0000 0000", BANK_IFSC: "smpl0000000" };
    change(right);
    const seen = await admin.get("admin/pay-details");
    assert.equal(seen.upi.link, "upi://pay?pa=sample@upi&pn=SIRE%20India");
    assert.deepEqual(seen.bank, { holder: "Sample", bankName: "Sample Bank", number: "000000000000", ifsc: "SMPL0000000" });
    change({ ...right, UPI_ID: "sample", BANK_IFSC: "SMPL123" });
    assert.deepEqual((await admin.get("admin/pay-details")).problems, { upi: ["UPI_ID"], bank: ["BANK_IFSC"] });
    const [month] = await ramesh.months();
    assert.equal((await ramesh.get(`pay/${month.id}`)).payTo, null);
});
