import type { TagProps } from "./Tag.type";
import styles from "./Tag.module.scss";

const Tag = (props: TagProps) => {
  const { label, color } = props;

  return (
    <span style={{ backgroundColor: color }} className={styles.tag}>
      {label}
    </span>
  );
};

export default Tag;
