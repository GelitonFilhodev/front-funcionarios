import Link from "next/link"

export default function Header() {
    return (
        <header className="flex items-center gap-6 bg-slate-900 px-6 py-4 shadow-md">
            <Link
                href="/Cadastro"
                className="text-slate-100 font-medium hover:text-emerald-400 transition-colors"
            >
                Cadastro
            </Link>

            <Link
                href="/Funcionario"
                className="text-slate-100 font-medium hover:text-emerald-400 transition-colors"
            >
                Funcionario
            </Link>
        </header>
    )
}