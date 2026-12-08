"use client";
import { fetchWithAutoRefresh } from "@/lib/auth-token";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { cancelBooking, getMyBookings } from "@/lib/api";
import { getAuthToken } from "@/lib/auth-token";
import { useSession } from "@/lib/auth-client";

export default function MyBookedSessionsPage() {
    const { data: session, isPending } = useSession();
    const [bookings, setBookings] = useState([]);
    const [fetched, setFetched] = useState(false);
    const [target, setTarget] = useState(null);

    const email = session?.user?.email;

    useEffect(() => {
        if (isPending || !email) return;

        let active = true;

      (async () => {
    try {
        const data = await fetchWithAutoRefresh((token) =>
            getMyBookings(email, token)
        );

        if (active) setBookings(data);
    } catch (err) {
        if (active) toast.error(err.message || "Failed to load sessions");
    } finally {
        if (active) setFetched(true);
    }
})();

        return () => {
            active = false;
        };
    }, [email, isPending]);

    const handleCancel = async () => {
        if (!target) return;
        try {
            const token = await getAuthToken();
            await cancelBooking(target._id, token);
            setBookings((prev) =>
                prev.map((item) =>
                    item._id === target._id ? { ...item, status: "cancelled" } : item
                )
            );
            toast.success("Session cancelled");
            setTarget(null);
        } catch (err) {
            toast.error(err.message || "Failed to cancel");
        }
    };

    if (isPending) return <p className="text-center py-10">Loading...</p>;
    if (!email) return <p className="text-center py-10">Please login first.</p>;
    if (!fetched) return <p className="text-center py-10">Loading...</p>;

    return (
        <div className="max-w-5xl mx-auto px-4 py-10 space-y-6">
            <h1 className="text-2xl font-bold">My Booked Sessions</h1>

            {bookings.length === 0 ? (
                <div className="border rounded-xl p-8 text-center text-muted-foreground">
                    No booked sessions yet.
                </div>
            ) : (
                <div className="border rounded-xl">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Tutor</TableHead>
                                <TableHead>Student</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {bookings.map((b) => (
                                <TableRow key={b._id}>
                                    <TableCell className="font-medium">{b.tutorName}</TableCell>
                                    <TableCell>{b.studentName}</TableCell>
                                    <TableCell>{b.studentEmail}</TableCell>
                                    <TableCell className="capitalize">{b.status}</TableCell>
                                    <TableCell className="text-right">
                                        <Button
                                            size="sm"
                                            variant="destructive"
                                            disabled={b.status === "cancelled"}
                                            onClick={() => setTarget(b)}
                                        >
                                            {b.status === "cancelled" ? "Cancelled" : "Cancel"}
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}

            <Dialog open={!!target} onOpenChange={(open) => !open && setTarget(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Cancel Session</DialogTitle>
                        <DialogDescription>
                            Cancel session with {target?.tutorName}?
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setTarget(null)}>
                            No
                        </Button>
                        <Button variant="destructive" onClick={handleCancel}>
                            Yes, Cancel
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}