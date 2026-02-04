import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploseBtn";
import Image from "next/image";

const events = [
  { image: "/images/event1.png", title: "Event 1", slug: "event-1", location: "Location 1", date: "2026-02-10", time: "10:00 AM" },
  { image: "/images/event2.png", title: "Event 2", slug: "event-2", location: "Location 2", date: "2026-02-12", time: "2:00 PM" },
  { image: "/images/event3.png", title: "Event 3", slug: "event-3", location: "Location 3", date: "2026-02-15", time: "6:30 PM" },
  { image: "/images/event4.png", title: "Event 4", slug: "event-4", location: "Location 4", date: "2026-02-18", time: "11:00 AM" },
  { image: "/images/event5.png", title: "Event 5", slug: "event-5", location: "Location 5", date: "2026-02-20", time: "4:00 PM" },
  { image: "/images/event6.png", title: "Event 6", slug: "event-6", location: "Location 6", date: "2026-02-25", time: "7:00 PM" },
];


export default function Home() {
  return (
    <section>
        <h1 className="text-center"> The Hub for Every Dev <br/> The event you cant miss</h1>
        <p className="text-center mt-5">Hacakathon, Meetups, Confrences, All in one place</p>

        <ExploreBtn/>

        <div className="mt-20 space-y-7">
           <h3>Feature Events</h3>

           <ul className="events">
            {events.map((event)=>(
                <li key={event.title}>
                   <EventCard {...event}/>
                </li>
            ))}
           </ul>
        </div>
    </section>
  ); 
}
