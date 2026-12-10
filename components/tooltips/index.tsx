interface Props {
    prop?: unknown;
}

const Tooltips = ({ prop }: Props) => {
    console.log(prop)
    return (
        <div className="">Tooltips</div>
    );
}

export default Tooltips