

function Works() {

    const worklist = ["Painting", "Software Development", "Cooking", "3D Designing"]

    return (
        <>
            <h2 className="text-center">Works</h2>
            <div className="p-5">
                <ul>
                    {worklist.map(item => (
                        <li>{item}</li>
                    ))}
                </ul>
            </div>
        </>
    )
}


export default Works