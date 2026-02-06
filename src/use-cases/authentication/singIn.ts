import { db } from "../../db";
import { realms, users, authentication } from "../../db/schema";
import { eq } from "drizzle-orm";
import type { AuthenticationRequestDto } from "./dtos/req/authentication-req.dto";
import { checkingPassword } from "../../utils/encrypted-and-check-password.util";
import {
  createToken,
  type PayloadCreatedTokenDto,
} from "../../utils/create-token";
import dayjs from "dayjs";

interface AuthenticationResponseDto {
  access_token: string;
}

export async function signIn({
  email,
  password,
}: AuthenticationRequestDto): Promise<AuthenticationResponseDto> {
  const data = await db
    .select()
    .from(realms)
    .innerJoin(users, eq(realms.id, users.realmId))
    .where(eq(users.email, email));

  const isLoggedUser = await db
    .select()
    .from(authentication)
    .where(eq(authentication.userId, data[0].users.id));

  if (isLoggedUser.length > 0) throw new Error("USERS_IS_LOGGED");

  await checkingPassword(password, data[0].users.password);
  const payload: PayloadCreatedTokenDto = {
    id: data[0].users.id,
    name: data[0].users.name,
    email,
    realm: data[0].realms.type,
  };

  const access_token = await createToken(payload);

  const ttlHours = 2;
  const expiresAt = dayjs().add(ttlHours, "hour").toDate();

  await db.insert(authentication).values({
    accessToken: access_token,
    userId: data[0].users.id,
    realmId: data[0].users.realmId,
    expiresAt,
  });

  return {
    access_token,
  };
}
