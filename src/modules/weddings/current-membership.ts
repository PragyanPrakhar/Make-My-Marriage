import "server-only";
import { Types } from "mongoose";
import { connectDatabase } from "@/lib/db/mongoose";

type Membership = {
  userId: Types.ObjectId;
  weddingId: Types.ObjectId;
  status: "ACTIVE" | "REMOVED";
  role: "ADMIN" | "MANAGER";
};

export async function getCurrentWedding(userId: Types.ObjectId) {
  const mongoose = await connectDatabase();
  const membership = await mongoose.connection.collection<Membership>("memberships").findOne({
    userId,
    status: "ACTIVE",
  }, { projection: { weddingId: 1, role: 1 } });

  if (!membership) return null;
  return {
    id: membership.weddingId.toHexString(),
    membershipId: membership._id.toHexString(),
    role: membership.role,
  };
}
