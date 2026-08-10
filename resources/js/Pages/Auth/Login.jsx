import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="min-h-screen flex flex-col sm:justify-center items-center pt-6 sm:pt-0 bg-gray-50 selection:bg-emerald-500 selection:text-white relative overflow-hidden">
            {/* Ornamen Background */}
            <div className="absolute top-0 left-0 w-full h-96 bg-emerald-800 transform -skew-y-6 origin-top-left -z-10 shadow-lg"></div>

            <Head title="Log in Admin" />

            <div className="w-full sm:max-w-md mt-6 px-8 py-10 bg-white shadow-xl overflow-hidden sm:rounded-2xl border border-emerald-100 z-10">
                
                {/* Header & Logo */}
                <div className="flex flex-col items-center mb-8">
                    <Link href="/">
                        <img 
                            src="/images/logo.png" 
                            alt="Logo Yayasan" 
                            className="w-24 h-24 object-contain drop-shadow-md mb-4 hover:scale-105 transition-transform"
                        />
                    </Link>
                    <h2 className="text-2xl font-extrabold text-emerald-800 tracking-tight">Login Administrator</h2>
                    <p className="text-sm text-gray-500 mt-1">Sistem Informasi Perpustakaan</p>
                </div>

                {status && (
                    <div className="mb-4 text-sm font-medium text-emerald-600 bg-emerald-50 p-3 rounded-lg border border-emerald-200 text-center">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="space-y-5">
                    <div>
                        <InputLabel htmlFor="email" value="Email Administrator" className="text-gray-700 font-semibold" />

                        <TextInput
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            className="mt-1 block w-full border-gray-300 focus:border-emerald-500 focus:ring-emerald-500 rounded-lg shadow-sm px-4 py-2"
                            autoComplete="username"
                            isFocused={true}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="admin@perpustakaan.com"
                        />

                        <InputError message={errors.email} className="mt-2" />
                    </div>

                    <div>
                        <InputLabel htmlFor="password" value="Password" className="text-gray-700 font-semibold" />

                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            value={data.password}
                            className="mt-1 block w-full border-gray-300 focus:border-emerald-500 focus:ring-emerald-500 rounded-lg shadow-sm px-4 py-2"
                            autoComplete="current-password"
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="••••••••"
                        />

                        <InputError message={errors.password} className="mt-2" />
                    </div>

                    <div className="flex items-center justify-between mt-4">
                        <label className="flex items-center cursor-pointer">
                            <Checkbox
                                name="remember"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                                className="text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded cursor-pointer"
                            />
                            <span className="ms-2 text-sm text-gray-600 select-none">Ingat Saya</span>
                        </label>

                        {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="text-sm text-emerald-600 hover:text-emerald-800 font-medium hover:underline"
                            >
                                Lupa password?
                            </Link>
                        )}
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full flex justify-center items-center bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-bold shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {processing ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Memproses...
                                </>
                            ) : 'Masuk ke Dashboard'}
                        </button>
                    </div>
                </form>

                <div className="mt-8 text-center">
                    <Link href="/" className="text-sm text-gray-500 hover:text-emerald-700 font-medium transition-colors">
                        &larr; Kembali ke Beranda
                    </Link>
                </div>
            </div>
            
            <div className="mt-8 text-center text-xs text-gray-400 z-10">
                &copy; {new Date().getFullYear()} Yayasan Ash-Shiddiqin Syahdan. Hak Cipta Dilindungi.
            </div>
        </div>
    );
}
