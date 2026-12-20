import SummaryCard from "./SummaryCard";


function SummarySection({ slots }) {

    const total = slots.length;

    const available = slots.filter(
        slot => slot.status === "Available"
    ).length;

    const reserved = slots.filter(
        slot => slot.status === "Reserved"
    ).length;

    const occupied = slots.filter(
        slot => slot.status === "Occupied"
    ).length;

    return (

        <div className="grid md:grid-cols-4 gap-6 mb-10">

            <SummaryCard

                title="Total Slots"

                value={total}

                color="bg-blue-600"

            />

            <SummaryCard

                title="Available"

                value={available}

                color="bg-green-600"

            />

            <SummaryCard

                title="Reserved"

                value={reserved}

                color="bg-yellow-500"

            />

            <SummaryCard

                title="Occupied"

                value={occupied}

                color="bg-red-600"

            />

        </div>

    );

}

export default SummarySection;