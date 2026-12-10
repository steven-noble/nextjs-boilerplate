interface Props {
    prop?: unknown;
}

const Video = ({ prop }: Props) => {
    console.log(prop)
    return (
        <div className="">Video</div>
    );
}

export default Video