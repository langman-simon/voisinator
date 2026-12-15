import { createSlice } from "@reduxjs/toolkit";

const roleSlice = createSlice({
    name: "role",
    initialState: {
        roles: [],
    },
    reducers: {
        setRoles: (state, action) => {
            state.roles = action.payload;
        },
        clearRoles: (state) => {
            state.roles = [];
        },
    },
});

export const { setRoles, clearRoles } = roleSlice.actions;

export default roleSlice.reducer;