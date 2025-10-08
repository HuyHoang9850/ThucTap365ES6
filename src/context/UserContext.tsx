import React, { createContext, useReducer, useContext, ReactNode } from "react";
import { User } from "../types";

type Action =
  | { type: "ADD_USER"; payload: Omit<User, "id"> }
  | { type: "DELETE_USER"; payload: number };

type State = {
  users: User[];
  nextId: number;
};

const initialState: State = {
  users: [
    { id: 1, name: "Nguyễn Huy Hoàng", email: "hoangna0982@gmail.com", role: "admin" },
    { id: 2, name: "Bùi Thu Thúy", email: "b@gmail.com", role: "user" },
  ],
  nextId: 3,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD_USER":
      return {
        ...state,
        users: [...state.users, { id: state.nextId, ...action.payload }],
        nextId: state.nextId + 1,
      };
    case "DELETE_USER":
      return {
        ...state,
        users: state.users.filter((u) => u.id !== action.payload),
      };
    default:
      return state;
  }
}

const UserContext = createContext<
  | {
      state: State;
      dispatch: React.Dispatch<Action>;
    }
  | undefined
>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <UserContext.Provider value={{ state, dispatch }}>{children}</UserContext.Provider>;
};

export const useUsers = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUsers must be used inside UserProvider");
  return context;
};
