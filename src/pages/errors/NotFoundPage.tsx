import { Link } from 'react-router-dom';

export function NotFoundPage() {
    return (
        <main className="grid min-h-screen place-items-center bg-base-200 px-4 py-10">
            <section className="card w-full max-w-md bg-base-100 shadow-xl">
                <div className="card-body text-center">
                    <h1 className="text-4xl font-bold">
                        404
                    </h1>

                    <p>
                        La página no existe.
                    </p>

                    <Link to="/login" className="btn btn-primary mt-4">
                        Volver al login
                    </Link>
                </div>
            </section>
        </main>
    );
}
