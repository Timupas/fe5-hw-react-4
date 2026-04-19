import styles from "./Friends.module.css";

function FriendList({ props }) {
  return (
    <ul className={styles.friendList}>
      {props.map(({ avatar, name, isOnline, id }) => (
        <li key={id} className={styles.item}>
          <span
            className={`${styles.status} ${
              isOnline ? styles.online : styles.offline
            }`}
          />
          <img className={styles.avatar} src={avatar} alt={name} width="48" />
          <p className={styles.name}>{name}</p>
        </li>
      ))}
    </ul>
  );
}

export default FriendList;