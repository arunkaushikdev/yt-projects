type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

type User = {
  id: number;
  name: string;
};

const getters: Getters<User> = {
  getId: () => 1,
  getName: () => "Sam",
};
console.log(getters.getName());
