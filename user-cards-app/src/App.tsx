import React from "react";
import { Layout, Typography } from "antd";
import "antd/dist/reset.css";
import UserList from "./comp/UserList";

const { Header, Content } = Layout;
const { Title } = Typography;

function App() {
    return (
        <Layout style={{ minHeight: "100vh" }}>
            <Header style={{ background: "#001529" }}>
                <Title style={{ color: "#fff", margin: 0 }} level={3}>
                    Список пользователей
                </Title>
            </Header>
            <Content style={{ padding: "20px", background: "#f0f2f5" }}>
                <UserList />
            </Content>
        </Layout>
    );
}

export default App;
