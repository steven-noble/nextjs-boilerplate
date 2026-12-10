interface Props {
    prop?: unknown;
}

const Card = ({ prop }: Props) => {
    console.log(prop)
    return (
        <div className="">Card</div>
    );
}

export default Card