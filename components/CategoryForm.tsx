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
        <form action={formAction} className="flex max-w-md flex-col gap-4 rounded-lg border border-violet-100 bg-white p-6">
            <div>
                <label htmlFor="name" className="mb-1 block text-sm font-medium text-zinc-700">name</label>
                <input
                    id="name"
                    name="name"
                    required className="w-full rounded-md border border-zinc-300 bg-white p-2 text-zinc-900 focus:border-violet-600 focus:outline-none focus:ring-2 focus:ring-violet-600/30"
                    aria-describedby="name-error"
                    defaultValue={category?.name}
                />
                <div id="name-error" aria-live="polite" aria-atomic="true">
                    {state.errors?.name?.map((error) => (
                        <p key={error} className="mt-1 text-sm text-red-700">
                            {error}
                        </p>
                    ))}
                </div>
            </div>
        </form>
    )
}