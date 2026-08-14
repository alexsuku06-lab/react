import React from "react";

export default function Card() {
    const [isFlipped, setIsFlipped] = React.useState(false);

    const menuArray = [
        {
            name: "student",
            id: 5042,
            age: 20,
        }
    ];

    return (
        <div className="flex border-2 bg-amber-200">
            {menuArray.map((item, idx) => (
                <div key={i} className="flex flex-col border-2 bg-blue-700 h-20 w-60">
                    <div className="flex-1">
                        <p className="text-white">{item.name}</p>
                        <p className="text-white">ID: {item.id}</p>
                        <p className="text-white">Age: {item.age}</p>np
                    </div>
                    <div className="flex gap-3">
                        <button className="border-2 bg-green-200">Details</button>
                    </div>
                </div>
            ))}
        </div>
    );
}
