interface Props {
    prop?: unknown;
}

const CalendarPicker = ({ prop }: Props) => {
    console.log(prop)
    return (
        <div className="">CalendarPicker</div>
    );
}

export default CalendarPicker