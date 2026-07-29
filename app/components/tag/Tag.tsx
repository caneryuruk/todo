import { TagProps } from "./Tag.types"

const Tag = (props: TagProps) => {
    const { name, color } = props;

    return (
        <div style={{ backgroundColor: color }}>
            {name}
        </div>
    );
}

export default Tag;