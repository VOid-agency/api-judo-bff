import { db } from "../../db";
import { users } from "../../db/schema";
import { JwtPayload } from "../../utils/decode-auth-token.util";
import { ListUsersResponseDto } from "./dtos/list-users.dto";

export async function listUsers(
  user: JwtPayload,
): Promise<ListUsersResponseDto[]> {
  if (!user.realm.includes("admin")) {
    throw new Error("FORBIDDEN");
  }

  const data = await db.select().from(users);

  return data.map((element) => ({
    name: element.name,
    email: element.email,
    realm: element.realmId,
  }));
}
