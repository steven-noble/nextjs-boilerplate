interface Props {
    prop?: unknown;
}

const Search = ({ prop }: Props) => {
    console.log(prop)
    return (
        <div className="">Search</div>
    );
}

export default Search