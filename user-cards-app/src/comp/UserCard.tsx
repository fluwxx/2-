import React from "react";
import { Card, Avatar, Tag } from "antd";

interface User {
    name: string;
    age: number;
    city: string;
    active: boolean;
    img: string;
}

interface UserCardProps {
    user: User;
}

const UserCard: React.FC<UserCardProps> = ({ user }) => {
    if (!user.active) return null; // показываем только активных пользователей

    return (
        <Card
            hoverable
            style={{ width: 300, margin: "10px" }}
            cover={
                <img
                    alt={user.name}
                    src={user.img}
                    style={{ height: 200, objectFit: "cover" }}
                />
            }
        >
            <Card.Meta
                avatar={<Avatar src={user.img} />}
                title={user.name}
                description={
                    <div>
                        <p>Возраст: {user.age}</p>
                        <p>Город: {user.city}</p>
                        <Tag color={user.active ? "green" : "red"}>
                            {user.active ? "Активен" : "Не активен"}
                        </Tag>
                    </div>
                }
            />
        </Card>
    );
};

export default UserCard;
