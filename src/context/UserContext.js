// for keeping info of a logged in user

import { createContext } from "react";

const UserContext = createContext({
  loggedInUser: "Abhishek Tiwari",
});

export default UserContext;
