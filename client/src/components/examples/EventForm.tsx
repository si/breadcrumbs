import EventForm from '../EventForm';

export default function EventFormExample() {
  return (
    <div className="p-6 bg-background min-h-screen">
      <EventForm onEventAdded={() => console.log('Event added!')} />
    </div>
  );
}