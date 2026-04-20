import gleam/io
import gleam/int

pub type User {
  User(name: String, age: Int)
}

pub fn greet(user: User) -> String {
  let User(name, age) = user
  "Hello, " <> name <> "! You are " <> int.to_string(age) <> "."
}

pub fn add(a: Int, b: Int) -> Int {
  a + b
}

pub fn main() {
  let user = User("Ricky", 30)
  io.println(greet(user))
}
