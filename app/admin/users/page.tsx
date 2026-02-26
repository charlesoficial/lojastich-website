'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    Trash2,
    User,
    Shield,
    ShieldAlert,
    Mail,
    Calendar,
    Loader2,
    Check,
    X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

interface User {
    id: string;
    name: string | null;
    email: string;
    role: 'ADMIN' | 'USER';
    createdAt: string;
}

export default function UsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await fetch('/api/auth/users'); // I'll need to create this route
            const data = await res.json();
            setUsers(data);
        } catch (error) {
            toast.error('Erro ao carregar usuários');
        } finally {
            setLoading(false);
        }
    };

    const toggleRole = async (user: User) => {
        const newRole = user.role === 'ADMIN' ? 'USER' : 'ADMIN';
        try {
            const res = await fetch('/api/auth/users', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id: user.id, role: newRole }),
            });

            if (res.ok) {
                setUsers(users.map(u =>
                    u.id === user.id ? { ...u, role: newRole } : u
                ));
                toast.success(`Usuário ${user.name || user.email} agora é ${newRole}`);
            }
        } catch (error) {
            toast.error('Erro ao atualizar cargo');
        }
    };

    const deleteUser = async (id: string) => {
        if (!confirm('Tem certeza que deseja excluir este usuário?')) return;

        try {
            const res = await fetch(`/api/auth/users?id=${id}`, {
                method: 'DELETE',
            });

            if (res.ok) {
                setUsers(users.filter(u => u.id !== id));
                toast.success('Usuário excluído');
            }
        } catch (error) {
            toast.error('Erro ao excluir usuário');
        }
    };

    const filteredUsers = users.filter(user =>
        user.name?.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="p-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Usuários & Acesso</h1>
                <p className="text-muted-foreground">Gerencie as permissões e contas de usuários do sistema.</p>
            </div>

            <div className="flex items-center space-x-2 bg-card p-4 rounded-xl border border-white/10 shadow-sm">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Buscar por nome ou email..."
                    className="border-none focus-visible:ring-0 bg-transparent text-white"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                    {loading ? (
                        Array(6).fill(0).map((_, i) => (
                            <Card key={i} className="animate-pulse bg-card/20 border-white/10">
                                <div className="p-6 h-32" />
                            </Card>
                        ))
                    ) : filteredUsers.length === 0 ? (
                        <div className="col-span-full py-12 text-center text-muted-foreground bg-card/10 rounded-2xl border border-dashed border-white/20">
                            Nenhum usuário encontrado.
                        </div>
                    ) : (
                        filteredUsers.map((user) => (
                            <motion.div
                                key={user.id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                            >
                                <Card className="overflow-hidden group border-white/10 shadow-lg bg-card/50 backdrop-blur-md hover:border-primary/50 transition-colors">
                                    <CardContent className="p-6 space-y-4">
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary border border-primary/30">
                                                    <User className="h-5 w-5" />
                                                </div>
                                                <div className="space-y-0.5">
                                                    <h3 className="font-semibold text-white truncate max-w-[150px]">
                                                        {user.name || 'Sem nome'}
                                                    </h3>
                                                    <div className="flex items-center text-xs text-muted-foreground italic">
                                                        <Mail className="h-3 w-3 mr-1" /> {user.email}
                                                    </div>
                                                </div>
                                            </div>
                                            <Badge
                                                className={`${user.role === 'ADMIN' ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'}`}
                                            >
                                                {user.role}
                                            </Badge>
                                        </div>

                                        <div className="flex items-center text-xs text-muted-foreground gap-3 py-3 border-y border-white/5">
                                            <div className="flex items-center">
                                                <Calendar className="h-3 w-3 mr-1" />
                                                {new Date(user.createdAt).toLocaleDateString('pt-BR')}
                                            </div>
                                            <div className="flex items-center ml-auto">
                                                {user.role === 'ADMIN' ? (
                                                    <Shield className="h-3 w-3 mr-1 text-primary" />
                                                ) : (
                                                    <ShieldAlert className="h-3 w-3 mr-1" />
                                                )}
                                                Prioridade: {user.role === 'ADMIN' ? 'Alta' : 'Básica'}
                                            </div>
                                        </div>

                                        <div className="flex gap-2 pt-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="flex-1 border-white/10 hover:bg-white/5 text-xs text-white"
                                                onClick={() => toggleRole(user)}
                                            >
                                                {user.role === 'ADMIN' ? 'Remover Admin' : 'Tornar Admin'}
                                            </Button>
                                            <Button
                                                size="icon"
                                                variant="destructive"
                                                className="h-9 w-9"
                                                onClick={() => deleteUser(user.id)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
