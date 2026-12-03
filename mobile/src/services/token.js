//Here to save the tocken of a user
let token = null;

export const saveToken = ((value) => {
  token = value;
});
export const getToken = (() => token);
export const removeToken = (() => {
  token = null;
});