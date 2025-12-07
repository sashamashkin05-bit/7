import React from "react";
import styles from "./UserCard.module.css";

type UserCardProps = {
  // string
  firstName: string;

  // string
  lastName: string;

  // number
  age: number;

  // boolean
  isOnline: boolean;

  // null / undefined
  description?: string | null;

  // any
  data: any;

  // unknown
  info: unknown;

  // array
  tags: string[];

  // tuple
  position: [number, number];

  // object
  profile: { id: number; active: boolean };

  // union
  status: "active" | "inactive" | number;

  // literal
  direction: "left" | "right";
};

const UserCard: React.FC<UserCardProps> = ({
  firstName,
  lastName,
  age,
  isOnline,
  description,
  data,
  info,
  tags,
  position,
  profile,
  status,
  direction,
}) => {
  // Проверка типа unknown перед использованием
  let infoText = "Нет данных";
  if (typeof info === "string") infoText = info;

  return (
    <div className={styles.card}>
      <h2 className={styles.name}>
        {firstName} {lastName}
      </h2>

      <p className={styles.text}>Возраст: {age}</p>
      <p className={styles.text}>
        Статус: {isOnline ? "Онлайн" : "Оффлайн"}
      </p>

      {description && (
        <p className={styles.text}>Описание: {description}</p>
      )}

      <p className={styles.text}>Инфо: {infoText}</p>
      <p className={styles.text}>Теги: {tags.join(", ")}</p>

      <p className={styles.text}>
        Координаты (tuple): {position[0]}, {position[1]}
      </p>

      <p className={styles.text}>
        Объект: id={profile.id}, active={profile.active ? "да" : "нет"}
      </p>

      <p className={styles.text}>Union статус: {status}</p>
      <p className={styles.text}>Literal направление: {direction}</p>

      <div className={styles.badge}>
        {isOnline ? "🟢 Онлайн" : "🔴 Оффлайн"}
      </div>
    </div>
  );
};

export default UserCard;
