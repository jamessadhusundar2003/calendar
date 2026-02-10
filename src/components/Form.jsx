
export default function Form() {

    return(
        <div>
            <form action="">
                <input className="bg-white" type="text" placeholder="Name"/>

                <label className="text-white" for="event">Event : </label>
                <select className="text-white" id="event">
                    <option value="birthday">Birthday</option>
                    <option value="anniversary">Anniversary</option>
                    <option value="deathAnniversary">Death Anniversary</option>
                    <option value="other">Other</option>
                </select>
            </form>
        </div>
    )
}