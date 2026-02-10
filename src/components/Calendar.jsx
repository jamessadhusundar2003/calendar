import DateTile from "./DateTile";
import { useState } from "react";

export default function Calendar() {

    const days = [
        {
            id : 1,
            day : "Mon"
        },
        {
            id : 2,
            day : "Tue"
        },
        {
            id : 3,
            day : "Wed"
        },
        {
            id : 4,
            day : "Thu"
        },
        {
            id : 5,
            day : "Fri"
        },
        {
            id : 6,
            day : "Sat"
        },
        {
            id : 7,
            day : "Sun"
        }
    ]

    const monthsString = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

    const [month, setMonth] = useState(new Date().getMonth());

    let firstDayOfThisMonth = new Date(new Date().getFullYear(), month, 1).getDay();
    if(firstDayOfThisMonth === 0) firstDayOfThisMonth = 7

    const daysInThisMonth = new Date(new Date().getFullYear(), month + 1, 0).getDate();
    const dateTiles = [];

    for(let i = 1; i <= 42; i++) {

        if(i < firstDayOfThisMonth || i > (daysInThisMonth + firstDayOfThisMonth - 1)) {
            dateTiles.push({id : i})
        }
        else{
            dateTiles.push(
                {
                    id : i,
                    date : (i - firstDayOfThisMonth + 1)
                }
            )
        }
    }

    return(
        <div className="color-shadow rounded-4xl w-2xl m-5 p-2.5">

            {/* DAY ROW */}
            <div className="flex justify-center mt-2.5 mb-2.5">
                {days.map(day => (<div className="bg-neutral-800 text-white font-bold rounded-sm h-20 w-20 m-1 p-1" key={day.id}>{day.day}</div>))}
            </div>

            {/* FIRST ROW */}
            <div className="flex justify-center mt-2.5 mb-2.5">
                {dateTiles.filter(dateTile => (dateTile.id <= 7)).map(dateTile => (<DateTile key={dateTile.id} date={dateTile.date} />))}
            </div>

            {/* SECOND ROW */}
            <div className="flex justify-center mt-2.5 mb-2.5">
                {dateTiles.filter(dateTile => (dateTile.id > 7 && dateTile.id <= 14)).map(dateTile => (<DateTile key={dateTile.id} date={dateTile.date} />))}
            </div>
            
            {/* THIRD ROW */}
            <div className="flex justify-center mt-2.5 mb-2.5">
                {dateTiles.filter(dateTile => (dateTile.id > 14 && dateTile.id <= 21)).map(dateTile => (<DateTile key={dateTile.id} date={dateTile.date} />))}
            </div>

            {/* FOURTH ROW */}
            <div className="flex justify-center mt-2.5 mb-2.5">
                {dateTiles.filter(dateTile => (dateTile.id > 21 && dateTile.id <= 28)).map(dateTile => (<DateTile key={dateTile.id} date={dateTile.date} />))}
            </div>
            
            {/* FIFTH ROW */}
            <div className="flex justify-center mt-2.5 mb-2.5">
                {dateTiles.filter(dateTile => (dateTile.id > 28 && dateTile.id <= 35)).map(dateTile => (<DateTile key={dateTile.id} date={dateTile.date} />))}
            </div>
            
            {/* SIXTH ROW */}
            <div className="flex justify-center mt-2.5 mb-2.5">
                {dateTiles.filter(dateTile => (dateTile.id > 35 && dateTile.id <= 42)).map(dateTile => (<DateTile key={dateTile.id} date={dateTile.date} />))}
            </div>

            {/* CALENDAR CTRL ROW */}
            <div className="flex justify-between font-bold">
                <h2 className="text-white">{`${monthsString[month]} ${new Date().getFullYear()}`}</h2>

                <span>
                    <button className="bg-white m-3 p-3 cursor-pointer" onClick={() => (setMonth(prev => (prev-1)))}>&lt;</button>
                    <button className="bg-white m-3 p-3 cursor-pointer" onClick={() => (setMonth(prev => (prev+1)))}>&gt;</button>
                </span>
            </div>
        </div>
    )
}