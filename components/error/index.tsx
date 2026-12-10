interface Props {
    prop?: unknown;
}

const Error = ({ prop }: Props) => {
    console.log(prop)
    return (
        <div className="">Error</div>
    );
}

export default Error