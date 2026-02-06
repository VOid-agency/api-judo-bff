import { db } from "../../db";
import { authentication } from "../../db/schema";
import { eq } from "drizzle-orm";
import { JwtPayload } from "../../utils/decode-auth-token.util";

export async function logout(user: JwtPayload): Promise<void> {
  await db.delete(authentication).where(eq(authentication.userId, user.id));
}
