import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface LoginFormState {
    email: string;
    password: string;
}

export function LoginPage() {
    const navigate = useNavigate();

    const [form, setForm] = useState<LoginFormState>({
        email: '',
        password: '',
    });

    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!form.email.trim() || !form.password.trim()) {
            setMessage('Correo y contraseña son obligatorios.');
            return;
        }

        try {
            setIsLoading(true);
            setMessage('');

            console.log('Login:', {
                email: form.email.trim(),
                password: form.password.trim(),
            });

            // Después aquí conectamos Supabase:
            // await loginUser({
            //     email: form.email.trim(),
            //     password: form.password.trim(),
            // });

            navigate('/dashboard');
        } catch (error) {
            const errorMessage =
                error instanceof Error
                    ? error.message
                    : 'Error al iniciar sesión.';

            setMessage(errorMessage);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <section className="grid min-h-screen place-items-center bg-base-200 px-4 py-10">
            <div className="card w-full max-w-md bg-base-100 shadow-xl">
                <div className="card-body gap-6">
                    <header className="text-center">
                        <div className="avatar placeholder mb-5">
                            <div className="w-16 rounded-2xl bg-primary text-primary-content">
                                <span className="text-2xl font-bold">L</span>
                            </div>
                        </div>

                        <h1 className="text-3xl font-bold">
                            Iniciar sesión
                        </h1>

                        <p className="mt-2 text-sm text-base-content/60">
                            Accede con tu correo y contraseña.
                        </p>
                    </header>

                    <form className="grid gap-4" onSubmit={handleSubmit}>
                        <label className="form-control w-full">
                            <span className="label">
                                <span className="label-text">
                                    Correo electrónico
                                </span>
                            </span>

                            <input
                                type="email"
                                className="input input-bordered w-full"
                                placeholder="correo@ejemplo.com"
                                autoComplete="email"
                                value={form.email}
                                onChange={(event) =>
                                    setForm((currentForm) => ({
                                        ...currentForm,
                                        email: event.target.value,
                                    }))
                                }
                            />
                        </label>

                        <label className="form-control w-full">
                            <span className="label">
                                <span className="label-text">
                                    Contraseña
                                </span>
                            </span>

                            <input
                                type="password"
                                className="input input-bordered w-full"
                                placeholder="••••••••"
                                autoComplete="current-password"
                                value={form.password}
                                onChange={(event) =>
                                    setForm((currentForm) => ({
                                        ...currentForm,
                                        password: event.target.value,
                                    }))
                                }
                            />
                        </label>

                        <button
                            type="submit"
                            className="btn btn-primary mt-2 w-full"
                            disabled={isLoading}
                        >
                            {isLoading && (
                                <span className="loading loading-spinner loading-sm" />
                            )}

                            {isLoading ? 'Entrando...' : 'Entrar'}
                        </button>

                        {message && (
                            <div className="alert alert-error">
                                <span>{message}</span>
                            </div>
                        )}

                        <div className="text-center text-sm">
                            <Link
                                to="/forgot-password"
                                className="link link-primary"
                            >
                                ¿Olvidaste tu contraseña?
                            </Link>
                        </div>

                        <div className="text-center text-sm text-base-content/70">
                            ¿No tienes cuenta?{' '}
                            <Link to="/register" className="link link-primary">
                                Crear cuenta
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
