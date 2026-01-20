import Image from "next/image";



export default async function Post(
    {params}:
      {params: Promise<{id: string}>}
) {
  const {id} = await params;
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <p>Hello Haris!</p>
        <p>Post ID: {id}</p>
    </div>
  );
}
