import React, { useState, useEffect, useRef, useCallback } from "react";
import MainLayout from "@/components/layout/Mainlayout";
import { LoadingState } from "@/components/ui/LoadingState";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import * as Icons from "lucide-react";
import { UserServices, type User } from "@/services/UserServices";
import { InvitationService, type UserInvitation } from "@/services/InvitationService";
import { notify } from "@/util/notify";
import { format } from "date-fns";

const ManageUsers = () => {
  // Tab State
  const [activeTab, setActiveTab] = useState<"users" | "invitations">("users");

  // Users State
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit" | "view">("add");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | "user" | "staff">("all");
  
  // Password Visibility States
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);

  // Pagination/Lazy Loading State
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const observer = useRef<IntersectionObserver | null>(null);

  // User Logs State
  const [userLogs, setUserLogs] = useState<any[]>([]);
  const [isLoadingLogs, setIsLoadingLogs] = useState(false);

  const [formData, setFormData] = useState({
    fullname: "",
    username: "",
    email: "",
    role: "user",
    password: "",
    password_confirmation: "",
    current_password: ""
  });

  // -------------------------------------------------------------
  // Invitations State
  // -------------------------------------------------------------
  const [invitations, setInvitations] = useState<UserInvitation[]>([]);
  const [isLoadingInvitations, setIsLoadingInvitations] = useState(false);
  const [invitationStatusFilter, setInvitationStatusFilter] = useState<string>("all");
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [isGeneratingInvite, setIsGeneratingInvite] = useState(false);
  const [inviteForm, setInviteForm] = useState<{
    email: string;
    role: "user" | "staff";
    expires_in_hours: number;
  }>({
    email: "",
    role: "user",
    expires_in_hours: 48,
  });
  const [generatedLinkData, setGeneratedLinkData] = useState<{
    url: string;
    token: string;
    expires_at: string;
    role: string;
    email: string | null;
  } | null>(null);

  // Check current session to see if Admin
  const currentUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  })();
  const isAdmin = currentUser?.role === "admin" || !currentUser?.role;

  // Infinite Scroll Trigger for Users
  const lastUserElementRef = useCallback((node: HTMLTableRowElement) => {
    if (isLoading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        setPage(prevPage => prevPage + 1);
      }
    });
    if (node) observer.current.observe(node);
  }, [isLoading, hasMore]);

  // Initial load and Search/Filter reset
  useEffect(() => {
    if (activeTab === "users") {
      setPage(1);
      setUsers([]);
      setHasMore(true);
      fetchUsers(1, true, searchQuery, roleFilter);
    } else {
      fetchInvitations();
    }
  }, [activeTab, searchQuery, roleFilter, invitationStatusFilter]);

  // Load more pages for users
  useEffect(() => {
    if (page > 1 && activeTab === "users") {
      fetchUsers(page, false, searchQuery, roleFilter);
    }
  }, [page]);

  const fetchUsers = async (
    pageNum: number,
    isInitial: boolean = false,
    search: string = "",
    role: string = roleFilter
  ) => {
    setIsLoading(true);
    try {
      const response = await UserServices.getAll(pageNum, 15, search, role);
      
      setUsers(prev => {
        const newData = isInitial ? response.data : [...prev, ...response.data];
        const uniqueData = Array.from(new Map(newData.map(item => [item.id, item])).values());
        return uniqueData;
      });
      
      setHasMore(response.current_page < response.last_page);
    } catch (error) {
      console.error("Failed to fetch users", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchInvitations = async () => {
    setIsLoadingInvitations(true);
    try {
      const response = await InvitationService.getAll(invitationStatusFilter, 1, 50);
      setInvitations(response.data);
    } catch (error) {
      console.error("Failed to fetch invitations", error);
    } finally {
      setIsLoadingInvitations(false);
    }
  };

  const fetchUserLogs = async (userId: number) => {
    setIsLoadingLogs(true);
    try {
      const response = await UserServices.getLogs(userId);
      setUserLogs(response.data);
    } catch (error) {
      console.error("Failed to fetch user logs", error);
    } finally {
      setIsLoadingLogs(false);
    }
  };

  const openModal = (mode: "add" | "edit" | "view", user: User | null = null) => {
    setModalMode(mode);
    setSelectedUser(user);
    setShowPassword(false);
    setShowConfirmPassword(false);
    setShowCurrentPassword(false);

    if (user) {
      setFormData({
        fullname: user.fullname,
        username: user.username,
        email: user.email,
        role: user.role,
        password: "",
        password_confirmation: "",
        current_password: ""
      });
      
      if (mode === "view") {
        fetchUserLogs(user.id);
      }
    } else {
      setFormData({
        fullname: "",
        username: "",
        email: "",
        role: "user",
        password: "",
        password_confirmation: "",
        current_password: ""
      });
      setUserLogs([]);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
    setUserLogs([]);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === "fullname") {
      const filteredValue = value.replace(/[^a-zA-Z\s]/g, "");
      setFormData(prev => ({ ...prev, [name]: filteredValue }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  // Password Strength Evaluation Helper
  const evaluatePasswordStrength = (pass: string) => {
    if (!pass) return { score: 0, label: "", color: "", bg: "", barPercent: 0, hasLength: false, hasUpper: false, hasLower: false, hasNumber: false, hasSpecial: false };

    const hasLength = pass.length >= 8;
    const hasUpper = /[A-Z]/.test(pass);
    const hasLower = /[a-z]/.test(pass);
    const hasNumber = /[0-9]/.test(pass);
    const hasSpecial = /[^A-Za-z0-9]/.test(pass);

    let score = 0;
    if (hasLength) score += 1;
    if (hasUpper && hasLower) score += 1;
    if (hasNumber) score += 1;
    if (hasSpecial) score += 1;

    if (score <= 1) {
      return { score, label: "Weak", color: "text-red-600", bg: "bg-red-500", barPercent: 25, hasLength, hasUpper, hasLower, hasNumber, hasSpecial };
    } else if (score === 2 || score === 3) {
      return { score, label: "Medium", color: "text-amber-600", bg: "bg-amber-500", barPercent: 65, hasLength, hasUpper, hasLower, hasNumber, hasSpecial };
    } else {
      return { score, label: "Strong", color: "text-emerald-600", bg: "bg-emerald-500", barPercent: 100, hasLength, hasUpper, hasLower, hasNumber, hasSpecial };
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (modalMode !== "view" && formData.password !== formData.password_confirmation) {
      notify.error("Password Mismatch", "The passwords you entered do not match.");
      return;
    }

    if (modalMode !== "view" && (modalMode === "add" || formData.password !== "")) {
      const strength = evaluatePasswordStrength(formData.password);
      if (strength.score < 2) {
        notify.warning("Weak Password", "Please choose a stronger password matching the security criteria.");
        return;
      }
    }

    setIsSubmitting(true);
    try {
      if (modalMode === "add") {
        await UserServices.create(formData);
      } else if (modalMode === "edit" && selectedUser) {
        const { password, password_confirmation, current_password, ...updateData } = formData;
        const payload = password ? { ...updateData, password, password_confirmation, current_password } : updateData;
        await UserServices.update(selectedUser.id, payload);
      }
      setPage(1);
      setUsers([]);
      fetchUsers(1, true, searchQuery, roleFilter);
      closeModal();
    } catch (error) {
      console.error("Submission failed", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await UserServices.delete(id);
        setUsers(prev => prev.filter(u => u.id !== id));
      } catch (error) {
        console.error("Delete failed", error);
      }
    }
  };

  // -------------------------------------------------------------
  // Invitations Actions
  // -------------------------------------------------------------
  const openInviteModal = () => {
    setInviteForm({
      email: "",
      role: "user",
      expires_in_hours: 48,
    });
    setGeneratedLinkData(null);
    setIsInviteModalOpen(true);
  };

  const closeInviteModal = () => {
    setIsInviteModalOpen(false);
    setGeneratedLinkData(null);
  };

  const handleGenerateLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGeneratingInvite(true);
    try {
      const payload: { email?: string; role: "user" | "staff"; expires_in_hours: number } = {
        role: inviteForm.role,
        expires_in_hours: Number(inviteForm.expires_in_hours) || 48,
      };
      if (inviteForm.email.trim()) {
        payload.email = inviteForm.email.trim();
      }

      const res = await InvitationService.generate(payload);
      setGeneratedLinkData({
        url: res.registration_url,
        token: res.invitation.token,
        expires_at: res.invitation.expires_at,
        role: res.invitation.role,
        email: res.invitation.email,
      });
      fetchInvitations();
    } catch (error) {
      console.error("Failed to generate link", error);
    } finally {
      setIsGeneratingInvite(false);
    }
  };

  const handleRevokeInvitation = async (id: number) => {
    if (window.confirm("Are you sure you want to revoke this registration link? Anyone with this link will no longer be able to register.")) {
      try {
        await InvitationService.revoke(id);
        fetchInvitations();
      } catch (error) {
        console.error("Failed to revoke link", error);
      }
    }
  };

  const handleCopyLink = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      notify.success("Link Copied!", "Registration link copied to clipboard.");
    } catch {
      notify.info("Registration URL", url);
    }
  };

  const pendingInvitationsCount = invitations.filter(
    (i) => i.status === "pending" && new Date(i.expires_at) > new Date()
  ).length;

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Manage Users</h1>
            <p className="text-muted-foreground">Manage your database portal users, their accounts, and invitation links.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              onClick={openInviteModal}
              variant="outline"
              className="border-primary/30 text-primary hover:bg-primary/10 shadow-xs cursor-pointer font-bold"
            >
              <Icons.Link2 className="mr-2 h-4 w-4 text-primary" /> Generate Registration Link
            </Button>
            <Button onClick={() => openModal("add")} className="w-fit cursor-pointer font-bold">
              <Icons.Plus className="mr-2 h-4 w-4" /> Add New User
            </Button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 border-b border-border pb-2">
          <button
            onClick={() => setActiveTab("users")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer ${
              activeTab === "users"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            }`}
          >
            <Icons.Users className="w-4 h-4" />
            <span>User Directory</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
              activeTab === "users" ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"
            }`}>
              {users.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("invitations")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer ${
              activeTab === "invitations"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            }`}
          >
            <Icons.KeyRound className="w-4 h-4" />
            <span>Registration Links & Invitations</span>
            {pendingInvitationsCount > 0 && (
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                activeTab === "invitations" ? "bg-white/20 text-white" : "bg-emerald-100 text-emerald-800"
              }`}>
                {pendingInvitationsCount} Active
              </span>
            )}
          </button>
        </div>

        {/* ========================================================= */}
        {/* TAB 1: USERS DIRECTORY                                    */}
        {/* ========================================================= */}
        {activeTab === "users" && (
          <>
            {/* Filters and Search */}
            <Card>
              <CardContent className="p-4 flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Icons.Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search users by name, username, or email..."
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="sm:w-52">
                  <select
                    aria-label="Filter by role"
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value as "all" | "user" | "staff")}
                    className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer"
                  >
                    <option value="all">All Roles</option>
                    <option value="staff">PEDIPO Staff</option>
                    <option value="user">Portal Users</option>
                  </select>
                </div>
              </CardContent>
            </Card>

            {/* Users Table */}
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle>User Directory</CardTitle>
                <CardDescription>
                  {users.length > 0 ? `Showing ${users.length} registered users in the database.` : "A list of all registered users."}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-y-auto max-h-[600px] custom-scrollbar">
                  <style>{`
                    .custom-scrollbar::-webkit-scrollbar { width: 6px; }
                    .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                    .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(var(--primary), 0.1); border-radius: 10px; }
                    .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(var(--primary), 0.3); }
                    .custom-scrollbar { scrollbar-width: thin; scrollbar-color: rgba(var(--primary), 0.1) transparent; }
                  `}</style>
                  <table className="w-full text-left border-collapse min-w-[800px]">
                    <thead className="sticky top-0 z-10 bg-background border-b shadow-xs">
                      <tr className="bg-muted/50">
                        <th className="p-4 font-medium text-muted-foreground text-xs uppercase tracking-wider">Full Name</th>
                        <th className="p-4 font-medium text-muted-foreground text-xs uppercase tracking-wider">Username</th>
                        <th className="p-4 font-medium text-muted-foreground text-xs uppercase tracking-wider">Email Address</th>
                        <th className="p-4 font-medium text-muted-foreground text-xs uppercase tracking-wider">Role</th>
                        <th className="p-4 font-medium text-right text-muted-foreground text-xs uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.length > 0 ? (
                        users.map((user, index) => {
                          const isLast = users.length === index + 1;
                          return (
                            <tr 
                              key={user.id} 
                              ref={isLast ? lastUserElementRef : null}
                              className="border-b hover:bg-muted/30 transition-colors"
                            >
                              <td className="p-4 font-semibold text-sm">{user.fullname}</td>
                              <td className="p-4 text-sm text-muted-foreground font-mono">@{user.username}</td>
                              <td className="p-4 text-sm text-muted-foreground">{user.email}</td>
                              <td className="p-4">
                                <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                  user.role === 'staff' 
                                    ? 'bg-amber-100 text-amber-800 border border-amber-300' 
                                    : 'bg-blue-100 text-blue-800 border border-blue-200'
                                }`}>
                                  {user.role === 'staff' ? 'PEDIPO Staff' : 'Portal User'}
                                </span>
                              </td>
                              <td className="p-4 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  <Button 
                                    variant="ghost" 
                                    size="icon-sm" 
                                    onClick={() => openModal("view", user)}
                                    title="View User Logs"
                                    className="cursor-pointer hover:bg-muted"
                                  >
                                    <Icons.Eye className="h-4 w-4 text-muted-foreground" />
                                  </Button>
                                  <Button 
                                    variant="ghost" 
                                    size="icon-sm" 
                                    onClick={() => openModal("edit", user)}
                                    title="Edit User"
                                    className="cursor-pointer hover:bg-muted"
                                  >
                                    <Icons.Pencil className="h-4 w-4 text-muted-foreground" />
                                  </Button>
                                  <Button 
                                    variant="ghost" 
                                    size="icon-sm" 
                                    onClick={() => handleDelete(user.id)}
                                    title="Delete User"
                                    className="cursor-pointer hover:bg-red-50 text-red-500 hover:text-red-700"
                                  >
                                    <Icons.Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      ) : !isLoading ? (
                        <tr>
                          <td colSpan={5} className="p-8 text-center text-muted-foreground text-sm">
                            No users found matching your search criteria.
                          </td>
                        </tr>
                      ) : null}
                      {isLoading && (
                        <LoadingState variant="table" colSpan={5} message="Loading users..." />
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {/* ========================================================= */}
        {/* TAB 2: INVITATIONS & REGISTRATION LINKS                   */}
        {/* ========================================================= */}
        {activeTab === "invitations" && (
          <div className="space-y-6">
            {/* Explanatory Banner */}
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 flex items-start gap-3">
              <Icons.ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs">
                <span className="font-extrabold uppercase tracking-wide block">Anti-Unauthorized Registration Protocol</span>
                <p className="text-blue-700 leading-relaxed">
                  Public open registration is restricted. Only users with a valid, single-use registration link generated by PEDIPO administrators can register. Once an account is created, the link is permanently invalidated.
                </p>
              </div>
            </div>

            {/* Filter and Action Bar */}
            <Card>
              <CardContent className="p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Status:</label>
                  <select
                    value={invitationStatusFilter}
                    onChange={(e) => setInvitationStatusFilter(e.target.value)}
                    className="px-3 py-1.5 rounded-lg border border-input bg-background text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer"
                  >
                    <option value="all">All Invitations</option>
                    <option value="pending">Active / Pending Only</option>
                    <option value="completed">Completed (Registered)</option>
                    <option value="expired">Expired</option>
                    <option value="revoked">Revoked</option>
                  </select>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <Button
                    onClick={fetchInvitations}
                    variant="ghost"
                    size="sm"
                    className="text-xs cursor-pointer"
                  >
                    <Icons.RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${isLoadingInvitations ? "animate-spin" : ""}`} />
                    Refresh
                  </Button>
                  <Button
                    onClick={openInviteModal}
                    size="sm"
                    className="text-xs cursor-pointer font-bold"
                  >
                    <Icons.Plus className="w-3.5 h-3.5 mr-1.5" /> Generate New Link
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Invitations Table */}
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle>Generated Registration Links</CardTitle>
                <CardDescription>
                  List of single-use registration links generated for authorized partners and staff.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[900px]">
                    <thead className="bg-muted/50 border-b">
                      <tr>
                        <th className="p-3.5 font-medium text-muted-foreground text-xs uppercase tracking-wider">Target / Recipient</th>
                        <th className="p-3.5 font-medium text-muted-foreground text-xs uppercase tracking-wider">Assigned Role</th>
                        <th className="p-3.5 font-medium text-muted-foreground text-xs uppercase tracking-wider">Status</th>
                        <th className="p-3.5 font-medium text-muted-foreground text-xs uppercase tracking-wider">Expires At</th>
                        <th className="p-3.5 font-medium text-muted-foreground text-xs uppercase tracking-wider">Registered Account</th>
                        <th className="p-3.5 font-medium text-muted-foreground text-xs uppercase tracking-wider">Generated</th>
                        <th className="p-3.5 font-medium text-right text-muted-foreground text-xs uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {invitations.length > 0 ? (
                        invitations.map((inv) => {
                          const isExpired = new Date(inv.expires_at) < new Date() && inv.status === "pending";
                          const displayStatus = isExpired ? "expired" : inv.status;

                          return (
                            <tr key={inv.id} className="border-b hover:bg-muted/30 transition-colors">
                              {/* Target / Recipient */}
                              <td className="p-3.5 text-xs font-semibold">
                                {inv.email ? (
                                  <div className="flex items-center gap-1.5 text-foreground">
                                    <Icons.Mail className="w-3.5 h-3.5 text-primary" />
                                    <span>{inv.email}</span>
                                  </div>
                                ) : (
                                  <span className="text-muted-foreground italic font-normal">
                                    Open single-use link
                                  </span>
                                )}
                              </td>

                              {/* Role */}
                              <td className="p-3.5">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                  inv.role === 'staff' 
                                    ? 'bg-amber-100 text-amber-800 border border-amber-300' 
                                    : 'bg-blue-100 text-blue-800 border border-blue-200'
                                }`}>
                                  {inv.role === 'staff' ? 'PEDIPO Staff' : 'Portal User'}
                                </span>
                              </td>

                              {/* Status */}
                              <td className="p-3.5">
                                {displayStatus === 'pending' && (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-300">
                                    <Icons.Clock className="w-3 h-3 text-emerald-700" /> Active / Pending
                                  </span>
                                )}
                                {displayStatus === 'completed' && (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-800 border border-blue-300">
                                    <Icons.CheckCircle2 className="w-3 h-3 text-blue-700" /> Registered
                                  </span>
                                )}
                                {displayStatus === 'expired' && (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-300">
                                    <Icons.AlertTriangle className="w-3 h-3 text-amber-700" /> Expired
                                  </span>
                                )}
                                {displayStatus === 'revoked' && (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-300">
                                    <Icons.Ban className="w-3 h-3 text-slate-600" /> Revoked
                                  </span>
                                )}
                              </td>

                              {/* Expiry */}
                              <td className="p-3.5 text-xs text-muted-foreground font-mono">
                                {format(new Date(inv.expires_at), "MMM dd, yyyy • hh:mm a")}
                              </td>

                              {/* Registered Account */}
                              <td className="p-3.5 text-xs">
                                {inv.used_by_user ? (
                                  <div className="space-y-0.5">
                                    <span className="font-bold text-foreground block">{inv.used_by_user.fullname}</span>
                                    <span className="text-[11px] text-muted-foreground font-mono">@{inv.used_by_user.username}</span>
                                  </div>
                                ) : (
                                  <span className="text-muted-foreground/60">—</span>
                                )}
                              </td>

                              {/* Generated When */}
                              <td className="p-3.5 text-xs text-muted-foreground">
                                {format(new Date(inv.created_at), "MMM dd, yyyy")}
                              </td>

                              {/* Actions */}
                              <td className="p-3.5 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  {inv.registration_url && displayStatus === "pending" && (
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => handleCopyLink(inv.registration_url!)}
                                      className="text-xs h-8 cursor-pointer font-bold border-primary/30 text-primary hover:bg-primary/10"
                                      title="Copy Registration Link"
                                    >
                                      <Icons.Copy className="w-3.5 h-3.5 mr-1" /> Copy Link
                                    </Button>
                                  )}

                                  {displayStatus === "pending" && (
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={() => handleRevokeInvitation(inv.id)}
                                      className="text-xs h-8 text-red-500 hover:text-red-700 hover:bg-red-50 cursor-pointer"
                                      title="Revoke Link"
                                    >
                                      <Icons.Ban className="w-3.5 h-3.5 mr-1" /> Revoke
                                    </Button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      ) : !isLoadingInvitations ? (
                        <tr>
                          <td colSpan={7} className="p-8 text-center text-muted-foreground text-sm">
                            No invitation links generated yet. Click "Generate Registration Link" to create one.
                          </td>
                        </tr>
                      ) : null}
                      {isLoadingInvitations && (
                        <LoadingState variant="table" colSpan={7} message="Loading invitations..." />
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* ========================================================= */}
        {/* MODAL: GENERATE REGISTRATION LINK                         */}
        {/* ========================================================= */}
        {isInviteModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <Card className="w-full max-w-lg shadow-2xl border-slate-200 animate-in fade-in zoom-in-95 duration-200">
              <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Icons.KeyRound className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg">Generate Registration Link</CardTitle>
                  </div>
                  <CardDescription className="text-xs">
                    Create a secure, single-use link for onboarding an authorized partner or staff member.
                  </CardDescription>
                </div>
                <Button type="button" variant="ghost" size="icon-sm" onClick={closeInviteModal}>
                  <Icons.X className="h-4 w-4" />
                </Button>
              </CardHeader>

              {!generatedLinkData ? (
                /* Generator Form */
                <form onSubmit={handleGenerateLink}>
                  <CardContent className="pt-6 space-y-4">
                    {/* Recipient Email */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-foreground flex items-center justify-between">
                        <span>Recipient Email Address (Optional)</span>
                        <span className="text-[10px] text-muted-foreground font-normal">Leave blank for open single-use token</span>
                      </label>
                      <div className="relative">
                        <Icons.Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                          type="email"
                          placeholder="e.g. partner@enterprise.com"
                          value={inviteForm.email}
                          onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })}
                          className="w-full pl-9 pr-3 py-2 rounded-lg border border-input bg-background text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                        />
                      </div>
                      <p className="text-[10px] text-muted-foreground">
                        If specified, only this email address will be allowed to complete registration using the link.
                      </p>
                    </div>

                    {/* Role Selection */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-foreground flex items-center gap-1.5">
                        <Icons.ShieldCheck className="w-4 h-4 text-primary" />
                        <span>Account Role to Grant</span>
                      </label>
                      <select
                        value={inviteForm.role}
                        onChange={(e) => setInviteForm({ ...inviteForm, role: e.target.value as "user" | "staff" })}
                        disabled={!isAdmin}
                        className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer"
                      >
                        <option value="user">Portal User (Investor / MSME / Partner)</option>
                        {isAdmin && <option value="staff">PEDIPO Staff (Management Dashboard Access)</option>}
                      </select>
                      {!isAdmin && (
                        <p className="text-[10px] text-muted-foreground">
                          Staff accounts can only be authorized and created by Administrators.
                        </p>
                      )}
                    </div>

                    {/* Expiration Window */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-foreground flex items-center gap-1.5">
                        <Icons.Clock className="w-4 h-4 text-muted-foreground" />
                        <span>Link Expiration Window</span>
                      </label>
                      <select
                        value={inviteForm.expires_in_hours}
                        onChange={(e) => setInviteForm({ ...inviteForm, expires_in_hours: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer"
                      >
                        <option value={24}>24 Hours (1 Day)</option>
                        <option value={48}>48 Hours (2 Days - Recommended)</option>
                        <option value={168}>7 Days (1 Week)</option>
                      </select>
                    </div>

                    {/* Security Notice */}
                    <div className="p-3 bg-muted/40 rounded-xl border border-border text-[11px] text-muted-foreground flex items-start gap-2">
                      <Icons.Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>
                        The invitee will choose their own username and private password upon opening the link. The link automatically expires once used.
                      </span>
                    </div>
                  </CardContent>

                  <div className="flex items-center justify-end gap-3 p-5 border-t bg-muted/20">
                    <Button type="button" variant="outline" onClick={closeInviteModal} disabled={isGeneratingInvite}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={isGeneratingInvite} className="font-bold">
                      {isGeneratingInvite && <Icons.Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Generate Link
                    </Button>
                  </div>
                </form>
              ) : (
                /* Success Result View with Copy Button */
                <div className="p-6 space-y-5">
                  <div className="text-center space-y-2">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <Icons.CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-extrabold text-foreground">Registration Link Ready!</h3>
                    <p className="text-xs text-muted-foreground">
                      Share this unique link with the invitee. It is valid for {inviteForm.expires_in_hours} hours.
                    </p>
                  </div>

                  {/* Copy Link Input Box */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-wider block">
                      Registration Link:
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        readOnly
                        value={generatedLinkData.url}
                        className="flex-1 px-3 py-2 text-xs font-mono rounded-lg border border-input bg-muted/50 select-all outline-none"
                      />
                      <Button
                        type="button"
                        onClick={() => handleCopyLink(generatedLinkData.url)}
                        className="shrink-0 font-bold"
                      >
                        <Icons.Copy className="w-4 h-4 mr-1.5" /> Copy
                      </Button>
                    </div>
                  </div>

                  {/* Metadata Chips */}
                  <div className="grid grid-cols-2 gap-2 p-3.5 bg-muted/30 rounded-xl border text-xs">
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-bold block">Assigned Role</span>
                      <span className="font-bold text-primary uppercase">
                        {generatedLinkData.role === "staff" ? "PEDIPO Staff" : "Portal User"}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground uppercase font-bold block">Target Recipient</span>
                      <span className="font-semibold text-foreground">
                        {generatedLinkData.email || "Anyone with link"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setGeneratedLinkData(null)}
                      className="text-xs cursor-pointer"
                    >
                      Generate Another
                    </Button>
                    <Button
                      size="sm"
                      onClick={closeInviteModal}
                      className="text-xs font-bold cursor-pointer"
                    >
                      Done
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          </div>
        )}

        {/* ========================================================= */}
        {/* EXISTING USER ADD / EDIT / VIEW MODAL                     */}
        {/* ========================================================= */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl border-border">
              <form onSubmit={handleSubmit}>
                <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
                  <div>
                    <CardTitle>
                      {modalMode === "add" && "Add New User Account"}
                      {modalMode === "edit" && "Edit User Account"}
                      {modalMode === "view" && "User Details & Activity"}
                    </CardTitle>
                    <CardDescription>
                      {modalMode === "add" && "Enter the user details to create a new account directly."}
                      {modalMode === "edit" && "Update the information for this user account."}
                      {modalMode === "view" && "Detailed view of the user's profile and activity."}
                    </CardDescription>
                  </div>
                  <Button type="button" variant="ghost" size="icon-sm" onClick={closeModal}>
                    <Icons.X className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent className="pt-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center gap-2">
                        <Icons.User className="h-4 w-4 text-muted-foreground" /> Full Name
                      </label>
                      <input
                        type="text"
                        name="fullname"
                        value={formData.fullname}
                        onChange={handleInputChange}
                        disabled={modalMode === "view" || isSubmitting}
                        required
                        className="w-full px-3 py-2 rounded-md border border-input bg-background focus:ring-2 focus:ring-primary/20 outline-none disabled:opacity-50"
                        placeholder="Enter full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center gap-2">
                        <Icons.UserPlus className="h-4 w-4 text-muted-foreground" /> Username
                      </label>
                      <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleInputChange}
                        disabled={modalMode === "view" || isSubmitting}
                        required
                        className="w-full px-3 py-2 rounded-md border border-input bg-background focus:ring-2 focus:ring-primary/20 outline-none disabled:opacity-50"
                        placeholder="username"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center gap-2">
                        <Icons.Mail className="h-4 w-4 text-muted-foreground" /> Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        disabled={modalMode === "view" || isSubmitting}
                        required
                        className="w-full px-3 py-2 rounded-md border border-input bg-background focus:ring-2 focus:ring-primary/20 outline-none disabled:opacity-50"
                        placeholder="email@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center gap-2">
                        <Icons.ShieldCheck className="h-4 w-4 text-muted-foreground" /> Account Role
                      </label>
                      {modalMode === "view" ? (
                        <div className="px-3 py-2 rounded-md bg-muted border border-input text-sm">
                          {formData.role === "staff" ? "PEDIPO Staff" : "Portal User (Investor / MSME)"}
                        </div>
                      ) : (
                        <select
                          name="role"
                          value={formData.role}
                          onChange={handleInputChange}
                          disabled={isSubmitting}
                          className="w-full px-3 py-2 rounded-md border border-input bg-background focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer"
                        >
                          <option value="user">Portal User (Investor / MSME)</option>
                          <option value="staff">PEDIPO Staff (CMS, MSMEs, Data Entry, Investments)</option>
                        </select>
                      )}
                    </div>
                  </div>

                  {modalMode === "edit" && (
                    <div className="space-y-2 border-t border-border pt-4">
                      <label className="text-sm font-bold flex items-center gap-2 text-primary">
                        <Icons.Lock className="h-4 w-4" /> Verify Current Password
                      </label>
                      <div className="relative">
                        <input
                          type={showCurrentPassword ? "text" : "password"}
                          name="current_password"
                          value={formData.current_password}
                          onChange={handleInputChange}
                          disabled={isSubmitting}
                          required={formData.password !== ""}
                          placeholder="Enter the user's current password to make changes"
                          className="w-full px-3 py-2 pr-10 rounded-md border border-input bg-background focus:ring-2 focus:ring-primary/20 outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showCurrentPassword ? <Icons.EyeOff size={16} /> : <Icons.Eye size={16} />}
                        </button>
                      </div>
                      <p className="text-[10px] text-muted-foreground">
                        Required only if you are changing to a new password.
                      </p>
                    </div>
                  )}

                  {modalMode !== "view" && (() => {
                    const pwdStrength = evaluatePasswordStrength(formData.password);
                    return (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">New Password</label>
                          <div className="relative">
                            <input
                              type={showPassword ? "text" : "password"}
                              name="password"
                              value={formData.password}
                              onChange={handleInputChange}
                              disabled={isSubmitting}
                              required={modalMode === "add"}
                              placeholder="••••••••"
                              className="w-full px-3 py-2 pr-10 rounded-md border border-input bg-background focus:ring-2 focus:ring-primary/20 outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            >
                              {showPassword ? <Icons.EyeOff size={16} /> : <Icons.Eye size={16} />}
                            </button>
                          </div>
                          
                          {formData.password ? (
                            <div className="space-y-2 mt-2 pt-1.5 border-t border-slate-100 animate-in fade-in duration-200">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-slate-500 font-medium">Password Strength:</span>
                                <span className={`font-extrabold ${pwdStrength.color}`}>{pwdStrength.label}</span>
                              </div>
                              <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                                <div
                                  className={`h-1.5 transition-all duration-300 rounded-full ${pwdStrength.bg}`}
                                  style={{ width: `${pwdStrength.barPercent}%` }}
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-1.5 pt-1 text-[11px]">
                                <span className={`flex items-center gap-1 font-medium ${pwdStrength.hasLength ? "text-emerald-600 font-semibold" : "text-slate-400"}`}>
                                  {pwdStrength.hasLength ? <Icons.CheckCircle2 className="w-3 h-3 text-emerald-600" /> : <Icons.Circle className="w-3 h-3 text-slate-300" />}
                                  8+ characters
                                </span>
                                <span className={`flex items-center gap-1 font-medium ${pwdStrength.hasUpper && pwdStrength.hasLower ? "text-emerald-600 font-semibold" : "text-slate-400"}`}>
                                  {pwdStrength.hasUpper && pwdStrength.hasLower ? <Icons.CheckCircle2 className="w-3 h-3 text-emerald-600" /> : <Icons.Circle className="w-3 h-3 text-slate-300" />}
                                  Upper & lower
                                </span>
                                <span className={`flex items-center gap-1 font-medium ${pwdStrength.hasNumber ? "text-emerald-600 font-semibold" : "text-slate-400"}`}>
                                  {pwdStrength.hasNumber ? <Icons.CheckCircle2 className="w-3 h-3 text-emerald-600" /> : <Icons.Circle className="w-3 h-3 text-slate-300" />}
                                  Number (0-9)
                                </span>
                                <span className={`flex items-center gap-1 font-medium ${pwdStrength.hasSpecial ? "text-emerald-600 font-semibold" : "text-slate-400"}`}>
                                  {pwdStrength.hasSpecial ? <Icons.CheckCircle2 className="w-3 h-3 text-emerald-600" /> : <Icons.Circle className="w-3 h-3 text-slate-300" />}
                                  Special symbol
                                </span>
                              </div>
                            </div>
                          ) : (
                            <p className="text-[10px] text-muted-foreground">
                              {modalMode === "edit" ? "Leave blank to keep current password." : "Minimum 8 characters required."}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-medium">Confirm New Password</label>
                          <div className="relative">
                            <input
                              type={showConfirmPassword ? "text" : "password"}
                              name="password_confirmation"
                              value={formData.password_confirmation}
                              onChange={handleInputChange}
                              disabled={isSubmitting}
                              required={modalMode === "add" || formData.password !== ""}
                              placeholder="••••••••"
                              className="w-full px-3 py-2 pr-10 rounded-md border border-input bg-background focus:ring-2 focus:ring-primary/20 outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            >
                              {showConfirmPassword ? <Icons.EyeOff size={16} /> : <Icons.Eye size={16} />}
                            </button>
                          </div>

                          {formData.password_confirmation ? (
                            <div className="mt-2 text-xs animate-in fade-in duration-200">
                              {formData.password === formData.password_confirmation ? (
                                <span className="flex items-center gap-1.5 text-emerald-600 font-bold">
                                  <Icons.CheckCircle2 className="w-3.5 h-3.5" />
                                  Passwords match
                                </span>
                              ) : (
                                <span className="flex items-center gap-1.5 text-red-500 font-bold">
                                  <Icons.XCircle className="w-3.5 h-3.5" />
                                  Passwords do not match
                                </span>
                              )}
                            </div>
                          ) : null}
                        </div>
                      </div>
                    );
                  })()}

                  {/* Activity Logs Section */}
                  {modalMode === "view" && (
                    <div className="space-y-3 pt-4 border-t border-border">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold flex items-center gap-2">
                          <Icons.History className="h-4 w-4 text-primary" />
                          Recent Activity Logs
                        </h3>
                      </div>
                      <div className="rounded-lg border border-border overflow-hidden bg-muted/20">
                        <div className="max-h-[250px] overflow-y-auto">
                          <table className="w-full text-xs text-left border-collapse">
                            <thead className="sticky top-0 bg-background border-b z-10">
                              <tr className="bg-muted/50">
                                <th className="p-2 font-medium">Action</th>
                                <th className="p-2 font-medium">IP Address</th>
                                <th className="p-2 font-medium">Date & Time</th>
                              </tr>
                            </thead>
                            <tbody>
                              {isLoadingLogs ? (
                                <LoadingState variant="table" colSpan={3} message="Loading logs..." />
                              ) : userLogs.length > 0 ? (
                                userLogs.map((log) => (
                                  <tr key={log.id} className="border-b last:border-0 hover:bg-muted/40 transition-colors">
                                    <td className="p-2">
                                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                        log.action === 'login' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                      }`}>
                                        {log.action}
                                      </span>
                                    </td>
                                    <td className="p-2 text-muted-foreground font-mono">{log.ip_address}</td>
                                    <td className="p-2 text-muted-foreground">
                                      {format(new Date(log.created_at), "MMM dd, yyyy • hh:mm a")}
                                    </td>
                                  </tr>
                                ))
                              ) : (
                                <tr>
                                  <td colSpan={3} className="p-4 text-center text-muted-foreground">
                                    No activity logs found for this user.
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
                <div className="flex items-center justify-end gap-3 p-6 border-t bg-muted/30">
                  <Button type="button" variant="outline" onClick={closeModal} disabled={isSubmitting}>
                    {modalMode === "view" ? "Close" : "Cancel"}
                  </Button>
                  {modalMode !== "view" && (
                    <Button type="submit" disabled={isSubmitting}>
                      {isSubmitting && <Icons.Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {modalMode === "add" ? "Create User" : "Save Changes"}
                    </Button>
                  )}
                </div>
              </form>
            </Card>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default ManageUsers;
