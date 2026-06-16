import { createContext, useState, useRef, useEffect } from "react";
import { io } from "socket.io-client";

export const AccountContext = createContext(null);

const AccountProvider = ({ children }) => {

    const [account, setAccount] = useState();
    const [person, setPerson] = useState({});
    const [activeUsers, setActiveUsers] = useState([]);

    const socket = useRef();

    useEffect(() => {

    socket.current = io("http://localhost:9000");

    socket.current.on("connect", () => {
        console.log(
            "Connected:",
            socket.current.id
        );
    });

    socket.current.on("getUsers", (users) => {
        setActiveUsers(users);
    });

}, []);

    useEffect(() => {

        if (account) {
            socket.current.emit("addUsers", account);
        }

    }, [account]);

    return (
        <AccountContext.Provider
            value={{
                account,
                setAccount,
                person,
                setPerson,
                socket,
                activeUsers,
                setActiveUsers
            }}
        >
            {children}
        </AccountContext.Provider>
    );
};

export default AccountProvider;