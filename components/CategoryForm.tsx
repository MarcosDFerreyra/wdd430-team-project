"use client"
import { type State } from "@/lib/action";
import { useActionState } from 'react';

const initialState: State = { message: null, errors: {} }


export default function CategoryForm({ action, category }: {
    action: (prevState: State, formData: FormData) => Promise<State>;
    category?: { name: string };
}) {
    const [state, formAction, isPending] = useActionState(action, initialState);

    return (
        <form action={formAction} className="flex max-w-md flex-col gap-6 rounded-xl border border-violet-100 bg-white p-5 sm:p-8">
            <div>
                <label htmlFor="name" className="mb-2 block text-base font-medium text-zinc-700">Name</label>
                <input
                    id="name"
                    name="name"
                    required className="w-full rounded-lg border border-zinc-300 bg-white p-3 text-lg text-zinc-900 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/30"
                    aria-describedby="name-error"
                    defaultValue={category?.name}
                />
                <div id="name-error" aria-live="polite" aria-atomic="true">
                    {state.errors?.name?.map((error) => (
                        <p key={error} className="mt-2 text-base text-red-700">
                            {error}
                        </p>
                    ))}
                </div>
            </div>
            {state.message ? (
                <p className="rounded-lg bg-red-50 p-3 text-base text-red-700">{state.message}</p>
            ) : null}

            <div className="flex items-center gap-4">
                <button
                    type="submit"
                    disabled={isPending}
                    className="flex-1 rounded-lg bg-zinc-800 px-8 py-3 text-lg font-medium text-zinc-50 transition-colors hover:bg-zinc-700 disabled:opacity-60 sm:flex-none"
                >
                    {isPending ? "Saving..." : category ? "Update category" : "Save category"}
                </button>
                <a href="/categories" className="text-lg text-zinc-600 hover:underline">Cancel</a>
            </div>
        </form>
    )
}