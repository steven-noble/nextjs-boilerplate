interface Props {
    prop?: unknown;
}

const Pagination = ({ prop }: Props) => {
    console.log(prop)
    return (
        <div className="">Pagination</div>
    );
}

export default Pagination