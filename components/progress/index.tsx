interface Props {
    prop?: unknown;
}

const Progress = ({ prop }: Props) => {
    console.log(prop)
    return (
        <div className="">Progress</div>
    );
}

export default Progress