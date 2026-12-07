"use client";

import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { cancelBooking, getMyBookings } from "@/lib/api";
import { getAuthToken } from "@/lib/auth-token";
import { useSession } from "@/lib/auth-client";

export default function MyBookedSessionsPage() {
  const { data: session, isPending } = useSession();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [target, setTarget] = useState(null);

  const email = session?.user?.email;

  useEffect(() => {
    if (isPending) return;
    if (!email) return setLoading(false);

    (async () => {
      try {
        const token = await getAuthToken();
        const data = await getMyBookings(email, token);
        setBookings(data);
      } catch (err) {
        toast.error(err.message || "Failed to load sessions");
      } finally {
        setLoading(false);
      }
    })();
  }, [email, isPending]);

  const handleCancel = async () => {
    if (!target) return;
    try {
      const token = await getAuthToken();
      await cancelBooking(target._id, token);
      setBookings((prev) =>
        prev.map((item) => (item._id === target._id ? { ...item, status: "cancelled" } : item))
      );
      toast.success("Session cancelled");
      setTarget(null);
    } catch (err) {
      toast.error(err.message || "Failed to cancel");
    }
  };

  if (isPending || loading) return <p className="text-center py-10">Loading...</p>;
  if (!email) return <p className="text-center py-10">Please login first.</p>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-6">
      <h1 className="text-2xl font-bold">My Booked Sessions</h1>

      {bookings.length === 0 ? (
        <p className="text-gray-500 border rounded-xl p-8 text-center">No booked sessions yet.</p>
      ) : (
        <div className="overflow-x-auto border rounded-xl">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b text-sm">
              <tr>
                <th className="p-3">Tutor</th>
                <th className="p-3">Student</th>
                <th className="p-3">Email</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y text-sm">
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td className="p-3">{b.tutorName}</td>
                  <td className="p-3">{b.studentName}</td>
                  <td className="p-3">{b.studentEmail}</td>
                  <td className="p-3 capitalize">{b.status}</td>
                  <td className="p-3 text-right">
                    <Button
                      size="sm"
                      variant="destructive"
                      disabled={b.status === "cancelled"}
                      onClick={() => setTarget(b)}
                    >
                      {b.status === "cancelled" ? "Cancelled" : "Cancel"}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {target && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-5 max-w-sm w-full space-y-4">
            <p className="font-medium">Cancel session with {target.tutorName}?</p>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setTarget(null)}>No</Button>
              <Button variant="destructive" onClick={handleCancel}>Yes, Cancel</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}