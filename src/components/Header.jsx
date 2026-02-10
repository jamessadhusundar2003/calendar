
export default function Header() {
    return(
        <div className="bg-gray-950 flex justify-between p-2.5 pl-12 pr-12">

            <h1 className="gradient-text text-4xl font-bold cursor-default">
                Hello James!
            </h1>

            <span className="flex">
                <span>
                    <input className="bg-gray-300 p-2.5 focus:outline-none" type="text" placeholder="Looking for someone?" />

                    <button className="bg-linear-to-br from-pink-500 to-blue-500 text-white font-bold p-2.5 cursor-pointer">
                        Search
                    </button>
                </span>

                <img src="calendar.png" alt="user icon" className="h-11 w-11 ml-18 rounded-full" />
            </span>

        </div>
    )
}