"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Pencil, Trash2, Plus, Loader2 } from "lucide-react";
import { useAtom } from "jotai";
import { userDataAtom } from "@/utils/atom";
import { supabase } from "@/lib/supabase/supabaseClient";
import { onToast } from "@/components/Toast";
import { useRouter } from "next/navigation";

interface Recipient {
  id: number;
  name: string;
  email: string;
  phone: string;
  bankName: string;
  bankAccount: string;
  currency: string;
  country: string;
}

const initialRecipients: Recipient[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 555-1234",
    bankName: "Bank of America",
    bankAccount: "1234567890",
    currency: "USD",
    country: "USA",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+44 20 7946 0958",
    bankName: "HSBC",
    bankAccount: "9876543210",
    currency: "GBP",
    country: "UK",
  },
];

export default function RecipientNamePage() {
  const [userData, setUserData] = useAtom(userDataAtom);
  const router = useRouter();
  const notifiedRef = useRef(false);

  useEffect(() => {
    if (!userData && !notifiedRef.current) {
      onToast({ type: "info", message: "Please login to access this page." });
      notifiedRef.current = true;
      router.replace("/login");
    }
  }, [userData, router]);

  // Remove unnecessary console.log
  // console.log(userData?.id);

  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    bankName: "",
    bankAccount: "",
    currency: "",
    country: "",
  });
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  // Fetch recipients from Supabase on mount and when userData changes
  useEffect(() => {
    const fetchRecipients = async () => {
      if (!userData?.id) return;
      setLoading(true);
      const { data, error } = await supabase
        .from("recipients")
        .select("*")
        .eq("user_id", userData.id)
        .order("id", { ascending: true });
      if (error) {
        onToast({ type: "error", message: "Failed to fetch recipients" });
      } else if (data) {
        setRecipients(
          data.map((r: any) => ({
            id: r.id,
            name: r.name,
            email: r.email,
            phone: r.phone,
            bankName: r.bank_name,
            bankAccount: r.bank_account,
            currency: r.currency,
            country: r.country,
          })),
        );
      }
      setLoading(false);
    };
    fetchRecipients();
  }, [userData]);

  const handleOpenAdd = () => {
    setEditId(null);
    setForm({
      name: "",
      email: "",
      phone: "",
      bankName: "",
      bankAccount: "",
      currency: "",
      country: "",
    });
    setOpen(true);
  };

  const handleOpenEdit = (recipient: Recipient) => {
    setEditId(recipient.id);
    setForm({
      name: recipient.name,
      email: recipient.email,
      phone: recipient.phone,
      bankName: recipient.bankName,
      bankAccount: recipient.bankAccount,
      currency: recipient.currency,
      country: recipient.country,
    });
    setOpen(true);
  };

  const handleDelete = (id: number) => {
    setDeleteId(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (deleteId !== null) {
      const { error } = await supabase
        .from("recipients")
        .delete()
        .eq("id", deleteId);
      if (error) {
        onToast({ type: "error", message: "Delete recipient error" });
      } else {
        setRecipients((prev) => prev.filter((r) => r.id !== deleteId));
        onToast({
          type: "success",
          message: "Successfully deleted recipient!",
        });
      }
      setDeleteId(null);
      setDeleteDialogOpen(false);
    }
  };

  const handleSubmit = async () => {
    if (form.name && form.email && form.country) {
      if (editId) {
        // Update recipient in Supabase
        const { error } = await supabase
          .from("recipients")
          .update({
            name: form.name,
            email: form.email,
            phone: form.phone,
            bank_name: form.bankName,
            bank_account: form.bankAccount,
            currency: form.currency,
            country: form.country,
          })
          .eq("id", editId);
        if (error) {
          onToast({ type: "error", message: "Edit recipient error" });
        } else {
          setRecipients((prev) =>
            prev.map((r) =>
              r.id === editId
                ? {
                    ...r,
                    ...form,
                  }
                : r,
            ),
          );
          onToast({
            type: "success",
            message: "Successfully edited recipient!",
          });
        }
      } else {
        // Add new recipient to Supabase
        const newData = {
          user_id: userData.id,
          name: form.name,
          email: form.email,
          phone: form.phone,
          bank_name: form.bankName,
          bank_account: form.bankAccount,
          currency: form.currency,
          country: form.country,
        };
        const { data, error } = await supabase
          .from("recipients")
          .insert(newData)
          .select()
          .single();
        if (error) {
          onToast({ type: "error", message: "Add recipient error" });
        } else {
          setRecipients((prev) => [
            ...prev,
            {
              id: data.id,
              name: data.name,
              email: data.email,
              phone: data.phone,
              bankName: data.bank_name,
              bankAccount: data.bank_account,
              currency: data.currency,
              country: data.country,
            },
          ]);
          onToast({
            type: "success",
            message: "Successfully added recipient!",
          });
        }
      }
      setOpen(false);
    }
  };

  return (
    <div
      id="recipient-name"
      className="relative z-10 overflow-hidden flex justify-center pt-16 pb-10 sm:pt-24 sm:pb-16 md:pt-32 md:pb-20 lg:pt-40 lg:pb-24 bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-7xl px-4"
      >
        <Card className="shadow-xl border-0 bg-white/80 dark:bg-gray-800/80 rounded-2xl backdrop-blur-xl">
          <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-700">
            <div>
              <CardTitle className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400">
                Recipients
              </CardTitle>
              <p className="text-gray-600 dark:text-gray-300 text-lg mt-2 font-medium">
                Manage your money transfer recipients easily and securely.
              </p>
            </div>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button
                  size="lg"
                  className="gap-2 px-8 py-4 text-lg font-bold rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                  onClick={handleOpenAdd}
                >
                  <Plus className="w-5 h-5" /> Add Recipient
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                    {editId ? "Edit Recipient" : "Add Recipient"}
                  </DialogTitle>
                </DialogHeader>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit();
                  }}
                  className="space-y-4 mt-4"
                >
                  <div>
                    <label className="block mb-1 font-semibold text-gray-700 dark:text-gray-200">
                      Name
                    </label>
                    <Input
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      placeholder="Recipient Name"
                      required
                      className="rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 font-semibold text-gray-700 dark:text-gray-200">
                      Email
                    </label>
                    <Input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      placeholder="Recipient Email"
                      required
                      className="rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 font-semibold text-gray-700 dark:text-gray-200">
                      Phone
                    </label>
                    <Input
                      value={form.phone}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, phone: e.target.value }))
                      }
                      placeholder="Phone Number"
                      required
                      className="rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 font-semibold text-gray-700 dark:text-gray-200">
                      Bank Name
                    </label>
                    <Input
                      value={form.bankName}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, bankName: e.target.value }))
                      }
                      placeholder="Bank Name"
                      required
                      className="rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 font-semibold text-gray-700 dark:text-gray-200">
                      Bank Account
                    </label>
                    <Input
                      value={form.bankAccount}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, bankAccount: e.target.value }))
                      }
                      placeholder="Bank Account Number"
                      required
                      className="rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 font-semibold text-gray-700 dark:text-gray-200">
                      Currency
                    </label>
                    <Input
                      value={form.currency}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, currency: e.target.value }))
                      }
                      placeholder="Currency (e.g. USD, GBP)"
                      required
                      className="rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 font-semibold text-gray-700 dark:text-gray-200">
                      Country
                    </label>
                    <Input
                      value={form.country}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, country: e.target.value }))
                      }
                      placeholder="Country"
                      required
                      className="rounded-lg"
                    />
                  </div>
                  <DialogFooter className="pt-4">
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full px-8 py-4 text-lg font-bold rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      {editId ? "Save Changes" : "Add Recipient"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent className="overflow-x-auto p-0">
            <div className="p-6">
              <div className="rounded-xl overflow-hidden border border-gray-100 dark:border-gray-700 bg-white/70 dark:bg-gray-900/70 shadow-md">
                <table className="min-w-full divide-y divide-gray-100 dark:divide-gray-800">
                  <thead className="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">
                        Phone
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">
                        Bank Name
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">
                        Bank Account
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">
                        Currency
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">
                        Country
                      </th>
                      <th className="px-6 py-4 text-center text-xs font-bold text-emerald-700 dark:text-emerald-300 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {loading ? (
                      <tr>
                        <td colSpan={8} className="py-16 text-center">
                          <Loader2 className="mx-auto h-8 w-8 animate-spin text-emerald-500" />
                        </td>
                      </tr>
                    ) : recipients.length === 0 ? (
                      <tr>
                        <td
                          colSpan={8}
                          className="text-center py-10 text-gray-400 text-lg"
                        >
                          No recipients found.
                        </td>
                      </tr>
                    ) : (
                      recipients.map((recipient) => (
                        <tr
                          key={recipient.id}
                          className="hover:bg-emerald-50 dark:hover:bg-emerald-900/10 transition"
                        >
                          <td className="px-6 py-4 whitespace-nowrap font-semibold text-gray-900 dark:text-gray-100 text-lg">
                            {recipient.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-gray-700 dark:text-gray-300 text-lg">
                            {recipient.email}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-gray-700 dark:text-gray-300 text-lg">
                            {recipient.phone}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-gray-700 dark:text-gray-300 text-lg">
                            {recipient.bankName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-gray-700 dark:text-gray-300 text-lg">
                            {recipient.bankAccount}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-gray-700 dark:text-gray-300 text-lg">
                            {recipient.currency}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-gray-700 dark:text-gray-300 text-lg">
                            {recipient.country}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-center">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleOpenEdit(recipient)}
                              aria-label="Edit"
                              className="rounded-full hover:bg-emerald-100 dark:hover:bg-emerald-900/20"
                            >
                              <Pencil className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(recipient.id)}
                              aria-label="Delete"
                              className="rounded-full hover:bg-red-100 dark:hover:bg-red-900/20"
                            >
                              <Trash2 className="w-5 h-5 text-red-600 dark:text-red-400" />
                            </Button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
      {/* Delete Confirmation Dialog as Popover */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="max-w-xs p-6 text-center">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-red-600 dark:text-red-400">
              Delete Recipient?
            </DialogTitle>
          </DialogHeader>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Are you sure you want to delete this recipient?
          </p>
          <div className="flex justify-center gap-4 mt-2">
            <Button
              variant="ghost"
              className="px-6 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
              onClick={() => setDeleteDialogOpen(false)}
            >
              No
            </Button>
            <Button
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white font-bold shadow hover:from-red-600 hover:to-red-700"
              onClick={confirmDelete}
            >
              Yes
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
