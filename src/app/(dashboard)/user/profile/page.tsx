export default function Page({
    params,
}: {
    params: { id: string }
}) {
    return (
        <div>
            <h1>User Profile Page</h1>
            <p>User ID: {params.id}</p>
        </div>
    )
}