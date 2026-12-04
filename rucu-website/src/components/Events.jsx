import React from "react";
import "./Events.css";

const events = [
    {
        day:"MONDAY",
        title:"Monday Service",
        time:"6:00PM - 8:00PM",
        description:"Start your week in God's presence through worship , prayer and encouragement .",
        venue:"Chapel",
    },

    {
        day:"TUESDAY",
        title:"Bible Study or BEST P CLASSES",
        time:"6:00PM - 8;00PM",
        description:"Explore God's Word , share insights and grow together in faith",
        venue:"Chapel",
    },

    {
        day:"THURSDAY",
        title:"Midweek Service",
        time:"6:00PM - 8:00PM",
        description:"Reconnect with God through worship , teaching and fellowship.",
        venue:"Chapel"
    },

    {
        day:"FRIDAY",
        title:"Kesha",
        time:"9:00PM TILL LATE",
        description:"An overnight gathering dedicated to prayer , worship and seeking God's presence",
        venue:"Chapel",
    },

    {
        day:"SUNDAY",
        title:"Sunday Service",
        time:"7:00AM - 11:00AM",
        description:"Come together for worship , prayer , God's Word and spiritual growth .",
        venue:"Multipurpose Hall"
    },
];



function Events(){
    return(
        <section id="events" className="events">
            <div className="events-container">
                <div className="events-heading">
                    <span>OUR WEEKLY PROGRAMME</span>
                    <h2>What's Happening at RUCU-MC?</h2>
                    <p>
                        Worship , learning , prayer and serving together.
                        Join us as we grow in faith and fellowship.
                    </p>
                </div>

                <div className="events-grid">
                    {events.map((event,index)=>(
                        <div className="event-card" key={index}>
                            <div className="event-day">{event.day}</div>

                            <div className="event-card-content">
                                <h3>{event.title}</h3>
                                <p>{event.description}</p>
                                    <h3>{event.time}</h3>
                                <div className="event-venue">
                                    <span>Venue:</span>{event.venue}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Events;