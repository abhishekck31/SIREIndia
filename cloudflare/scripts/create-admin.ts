/** npm run admin -- owner "Owner": makes an office login, or sets a new password for one. */

import { createInterface } from "node:readline";
import { Writable } from "node:stream";
import { checkNewPassword, hashPassword } from "../../lib/portal/server/passwords";
import { endOtherSessions } from "../../lib/portal/server/sessions";
import { first, run } from "../../lib/portal/server/store";

/** Asks each question without showing what is typed. */
async function askHidden(...questions: string[]): Promise<string[]> {
    const silent = new Writable({ write: (_, __, done) => done() });
    const input = createInterface({ input: process.stdin, output: silent, terminal: process.stdin.isTTY });
    const lines = input[Symbol.asyncIterator]();
    const answers: string[] = [];
    for (const question of questions) {
        process.stdout.write(question);
        answers.push((await lines.next()).value ?? "");
        process.stdout.write("\n");
    }
    input.close();
    return answers;
}

async function main() {
    const [typedId = "", name = ""] = process.argv.slice(2);
    const id = typedId.trim().toLowerCase();
    if (!/^[a-z0-9._-]{2,40}$/.test(id) || !name.trim()) throw new Error('Use it like this: npm run admin -- owner "Owner"');
    const [password, again] = await askHidden("Password: ", "Password again: ");
    checkNewPassword(password, id);
    if (password !== again) throw new Error("The two passwords are different. Nothing was saved.");

    const hash = await hashPassword(password);
    const existing = await first<{ id: number }>("SELECT id FROM accounts WHERE login_id = ? AND role = 'admin'", id);
    if (existing) {
        await run(["UPDATE accounts SET name = ?, password = ? WHERE id = ?", name.trim(), hash, existing.id], endOtherSessions(existing.id));
    } else {
        await run([
            "INSERT INTO accounts (login_id, role, name, password, created_at) VALUES (?, 'admin', ?, ?, ?)",
            id, name.trim(), hash, new Date().toISOString(),
        ]);
    }
    console.log(`Admin ${id} can log in now.`);
}

main().catch((problem: Error) => {
    console.error(problem.message);
    process.exitCode = 1;
});
