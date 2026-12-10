interface Props {
    prop?: unknown;
}

const Tabs = ({ prop }: Props) => {
    console.log(prop)
    return (
        <div className="">Tabs</div>
    );
}

export default Tabs