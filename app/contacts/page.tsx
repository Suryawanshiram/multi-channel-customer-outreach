"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MainLayout } from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Plus, Search, Trash2 } from "lucide-react";
import AddContact from "@/components/addContact/AddContact";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface User {
  id: string;
  email: string;
  name: string;
  teamId: string;
}

interface Contact {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  lastMessageAt?: Date;
}

export default function ContactsPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // --- Check user authentication ---
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/auth/me");
        if (!res.ok) {
          router.push("/auth/signin");
          return;
        }
        const data = await res.json();
        if (data.success) {
          setUser(data.user);
        } else {
          router.push("/auth/signin");
        }
      } catch {
        router.push("/auth/signin");
      }
    };

    checkAuth();
  }, [router]);

  // --- Fetch contacts once authenticated ---
  useEffect(() => {
    if (!user) return;

    const fetchContacts = async () => {
      try {
        const response = await fetch("/api/contacts");
        const data = await response.json();
        setContacts(data);
      } catch (error) {
        console.error("Error fetching contacts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, [user]);

  const filtered = contacts.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const formatDate = (date?: Date) => {
    if (!date) return "No messages";
    const d = new Date(date);
    return d.toLocaleDateString();
  };

  if (!user || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading...
      </div>
    );
  }

  return (
    <MainLayout user={user}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Contacts</h1>
            <p className="text-muted-foreground mt-1 py-4">
              Manage your conversation contacts
            </p>
          </div>

          {/* ✅ Open AddContact modal */}
          <Dialog>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" /> Add Contact
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md bg-white rounded-xl shadow-lg p-6 space-y-6">
              <DialogHeader>
                <DialogTitle className="text-lg font-semibold">
                  Verify Contact Number
                </DialogTitle>
              </DialogHeader>
              <AddContact />
            </DialogContent>
          </Dialog>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search contacts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Contacts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.length === 0 ? (
            <p className="text-muted-foreground">No contacts found</p>
          ) : (
            filtered.map((contact) => (
              <Card
                key={contact.id}
                className="p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <Avatar className="w-10 h-10 flex-shrink-0">
                      <AvatarFallback>
                        {contact.name[0]?.toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground truncate">
                        {contact.name}
                      </h3>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 flex-shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                <div className="space-y-2 text-sm text-muted-foreground">
                  {contact.email && (
                    <p className="truncate">
                      <span className="font-medium">Email:</span>{" "}
                      {contact.email}
                    </p>
                  )}
                  {contact.phone && (
                    <p className="truncate">
                      <span className="font-medium">Phone:</span>{" "}
                      {contact.phone}
                    </p>
                  )}
                  <p>
                    <span className="font-medium">Last message:</span>{" "}
                    {formatDate(contact.lastMessageAt)}
                  </p>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </MainLayout>
  );
}

// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { MainLayout } from "@/components/layout/main-layout";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card } from "@/components/ui/card";
// import { Avatar, AvatarFallback } from "@/components/ui/avatar";
// import { Plus, Search, Trash2 } from "lucide-react";
// import AddContact from "@/components/addContact/AddContact";

// interface User {
//   id: string;
//   email: string;
//   name: string;
//   teamId: string;
// }

// interface Contact {
//   id: string;
//   name: string;
//   email?: string;
//   phone?: string;
//   lastMessageAt?: Date;
// }

// export default function ContactsPage() {
//   const router = useRouter();
//   const [user, setUser] = useState<User | null>(null);
//   const [contacts, setContacts] = useState<Contact[]>([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const checkAuth = async () => {
//       try {
//         const res = await fetch("/api/auth/me");
//         if (!res.ok) {
//           router.push("/auth/signin");
//           return;
//         }
//         const data = await res.json();
//         if (data.success) {
//           setUser(data.user);
//         } else {
//           router.push("/auth/signin");
//         }
//       } catch (error) {
//         router.push("/auth/signin");
//       }
//     };

//     checkAuth();
//   }, [router]);

//   useEffect(() => {
//     if (!user) return;

//     const fetchContacts = async () => {
//       try {
//         const response = await fetch("/api/contacts");
//         const data = await response.json();
//         setContacts(data);
//       } catch (error) {
//         console.error("Error fetching contacts:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchContacts();
//   }, [user]);

//   const filtered = contacts.filter((c) =>
//     c.name.toLowerCase().includes(search.toLowerCase())
//   );

//   const formatDate = (date?: Date) => {
//     if (!date) return "No messages";
//     const d = new Date(date);
//     return d.toLocaleDateString();
//   };

//   if (!user || loading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen">
//         Loading...
//       </div>
//     );
//   }

//   return (
//     <MainLayout user={user}>
//       <div className="space-y-6">
//         {/* Header */}
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-3xl font-bold text-foreground">Contacts</h1>
//             <p className="text-muted-foreground mt-1 py-4">
//               Manage your conversation contacts
//             </p>
//           </div>
//           <Button className="gap-2">
//             <AddContact />
//           </Button>
//         </div>

//         {/* Search */}
//         <div className="relative max-w-md">
//           <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//           <Input
//             placeholder="Search contacts..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="pl-10"
//           />
//         </div>

//         {/* Contacts Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {filtered.length === 0 ? (
//             <p className="text-muted-foreground">No contacts found</p>
//           ) : (
//             filtered.map((contact) => (
//               <Card
//                 key={contact.id}
//                 className="p-6 hover:shadow-md transition-shadow"
//               >
//                 <div className="flex items-start justify-between gap-4 mb-4">
//                   <div className="flex items-center gap-3 flex-1 min-w-0">
//                     <Avatar className="w-10 h-10 flex-shrink-0">
//                       <AvatarFallback>
//                         {contact.name[0]?.toUpperCase()}
//                       </AvatarFallback>
//                     </Avatar>
//                     <div className="flex-1 min-w-0">
//                       <h3 className="font-semibold text-foreground truncate">
//                         {contact.name}
//                       </h3>
//                     </div>
//                   </div>
//                   <Button
//                     variant="ghost"
//                     size="icon"
//                     className="h-8 w-8 flex-shrink-0"
//                   >
//                     <Trash2 className="w-4 h-4" />
//                   </Button>
//                 </div>

//                 <div className="space-y-2 text-sm text-muted-foreground">
//                   {contact.email && (
//                     <p className="truncate">
//                       <span className="font-medium">Email:</span>{" "}
//                       {contact.email}
//                     </p>
//                   )}
//                   {contact.phone && (
//                     <p className="truncate">
//                       <span className="font-medium">Phone:</span>{" "}
//                       {contact.phone}
//                     </p>
//                   )}
//                   <p>
//                     <span className="font-medium">Last message:</span>{" "}
//                     {formatDate(contact.lastMessageAt)}
//                   </p>
//                 </div>
//               </Card>
//             ))
//           )}
//         </div>
//       </div>
//     </MainLayout>
//   );
// }
