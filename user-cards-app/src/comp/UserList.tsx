import React from "react";
import { Row, Col } from "antd";
import UserCard from "./UserCard";

const users = [
    {
        name: "Алексей",
        age: 25,
        city: "Москва",
        active: true,
        img: "https://i.pravatar.cc/300?img=1",
    },
    {
        name: "Мария",
        age: 30,
        city: "Санкт-Петербург",
        active: false,
        img: "https://i.pravatar.cc/300?img=2",
    },
    {
        name: "Иван",
        age: 22,
        city: "Казань",
        active: true,
        img: "https://i.pravatar.cc/300?img=3",
    },
    {
        name: "Ольга",
        age: 27,
        city: "Новосибирск",
        active: true,
        img: "https://i.pravatar.cc/300?img=4",
    },
];

const UserList: React.FC = () => {
    return (
        <Row gutter={[16, 16]}>
            {users.map((user, index) => (
                <Col key={index}>
                    <UserCard user={user} />
                </Col>
            ))}
        </Row>
    );
};

export default UserList;
