import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function AuthenticatedLayout({ header, children }) {
    // Ambil data user dan flash message dari props
    const { auth, flash } = usePage().props;

    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);
    
    // State untuk mengontrol visibilitas pop-up flash message
    const [showMessage, setShowMessage] = useState(false);

    // Efek untuk memunculkan pop-up lalu menghilangkannya setelah 3 detik
    useEffect(() => {
        if (flash.message) {
            setShowMessage(true);
            const timer = setTimeout(() => setShowMessage(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [flash.message]);

    return (
        <div className="min-h-screen bg-gray-100 relative">
            
            {/* --- KOMPONEN FLASH MESSAGE (POP-UP) --- */}
            {showMessage && (
                <div className="fixed top-20 right-6 z-50 flex items-center p-4 mb-4 text-sm text-emerald-800 border border-emerald-300 rounded-lg bg-emerald-50 shadow-lg animate-bounce" role="alert">
                    <svg className="flex-shrink-0 inline w-5 h-5 me-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z"/>
                    </svg>
                    <span className="sr-only">Sukses</span>
                    <div>
                        <span className="font-bold text-base">Berhasil!</span> {flash.message}
                    </div>
                    <button 
                        onClick={() => setShowMessage(false)}
                        className="ms-auto -mx-1.5 -my-1.5 bg-emerald-50 text-emerald-500 rounded-lg focus:ring-2 focus:ring-emerald-400 p-1.5 hover:bg-emerald-200 inline-flex items-center justify-center h-8 w-8 ml-4"
                    >
                        <span className="sr-only">Tutup</span>
                        <svg className="w-3 h-3" aria-hidden="true" fill="none" viewBox="0 0 14 14">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
                        </svg>
                    </button>
                </div>
            )}
            {/* --- END FLASH MESSAGE --- */}

            <nav className="border-b border-gray-100 bg-white shadow-sm sticky top-0 z-40">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 justify-between">
                        <div className="flex">
                            <div className="flex shrink-0 items-center">
                                <Link href="/">
                                    {/* Logo Navbar */}
                                    <img src="/images/logo.png" alt="Logo" className="block h-10 w-auto object-contain" />
                                </Link>
                            </div>

                            {/* Menu Desktop */}
                            <div className="hidden space-x-8 sm:-my-px sm:ms-10 sm:flex">
                                <NavLink href={route('dashboard')} active={route().current('dashboard')}>
                                    Dashboard
                                </NavLink>
                                <NavLink href={route('admin.kunjungan')} active={route().current('admin.kunjungan')}>
                                    Data Kunjungan
                                </NavLink>
                                <NavLink href={route('admin.buku')} active={route().current('admin.buku')}>
                                    Manajemen Buku
                                </NavLink>
                                <NavLink href={route('admin.kategori')} active={route().current('admin.kategori')}>
                                    Kategori
                                </NavLink>
                                <NavLink href={route('admin.berita')} active={route().current('admin.berita')}>
                                    Berita
                                </NavLink>
                                {/* Tambahan Menu Peminjaman Desktop */}
                                <NavLink href={route('admin.peminjaman')} active={route().current('admin.peminjaman')}>
                                    Peminjaman
                                </NavLink>
                            </div>
                        </div>

                        <div className="hidden sm:ms-6 sm:flex sm:items-center">
                            <div className="relative ms-3">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <span className="inline-flex rounded-md">
                                            <button
                                                type="button"
                                                className="inline-flex items-center rounded-md border border-transparent bg-white px-3 py-2 text-sm font-medium leading-4 text-emerald-700 transition duration-150 ease-in-out hover:text-emerald-900 focus:outline-none"
                                            >
                                                {auth.user.name}

                                                <svg className="-me-0.5 ms-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                                </svg>
                                            </button>
                                        </span>
                                    </Dropdown.Trigger>

                                    <Dropdown.Content>
                                        <Dropdown.Link href={route('profile.edit')}>Profile</Dropdown.Link>
                                        <Dropdown.Link href={route('logout')} method="post" as="button">Log Out</Dropdown.Link>
                                    </Dropdown.Content>
                                </Dropdown>
                            </div>
                        </div>

                        <div className="-me-2 flex items-center sm:hidden">
                            <button
                                onClick={() => setShowingNavigationDropdown((previousState) => !previousState)}
                                className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 transition duration-150 ease-in-out hover:bg-gray-100 hover:text-gray-500 focus:bg-gray-100 focus:text-gray-500 focus:outline-none"
                            >
                                <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                    <path className={!showingNavigationDropdown ? 'inline-flex' : 'hidden'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                    <path className={showingNavigationDropdown ? 'inline-flex' : 'hidden'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                <div className={(showingNavigationDropdown ? 'block' : 'hidden') + ' sm:hidden'}>
                    {/* Menu Mobile */}
                    <div className="space-y-1 pb-3 pt-2">
                        <ResponsiveNavLink href={route('dashboard')} active={route().current('dashboard')}>Dashboard</ResponsiveNavLink>
                        <ResponsiveNavLink href={route('admin.kunjungan')} active={route().current('admin.kunjungan')}>Data Kunjungan</ResponsiveNavLink>
                        <ResponsiveNavLink href={route('admin.buku')} active={route().current('admin.buku')}>Manajemen Buku</ResponsiveNavLink>
                        <ResponsiveNavLink href={route('admin.kategori')} active={route().current('admin.kategori')}>Kategori</ResponsiveNavLink>
                        <ResponsiveNavLink href={route('admin.berita')} active={route().current('admin.berita')}>Berita</ResponsiveNavLink>
                        {/* Tambahan Menu Peminjaman Mobile */}
                        <ResponsiveNavLink href={route('admin.peminjaman')} active={route().current('admin.peminjaman')}>Peminjaman</ResponsiveNavLink>
                    </div>

                    <div className="border-t border-gray-200 pb-1 pt-4">
                        <div className="px-4">
                            <div className="text-base font-medium text-gray-800">{auth.user.name}</div>
                            <div className="text-sm font-medium text-gray-500">{auth.user.email}</div>
                        </div>
                        <div className="mt-3 space-y-1">
                            <ResponsiveNavLink href={route('profile.edit')}>Profile</ResponsiveNavLink>
                            <ResponsiveNavLink method="post" href={route('logout')} as="button">Log Out</ResponsiveNavLink>
                        </div>
                    </div>
                </div>
            </nav>

            {header && (
                <header className="bg-white shadow">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        {header}
                    </div>
                </header>
            )}

            <main>{children}</main>
        </div>
    );
}