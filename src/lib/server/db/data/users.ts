import { hashPassword } from "$lib/utils"

const data = [
  {
    email: 'csirt@mojokertokota.go.id',
    password: 'Ad3m@yem',
    role: 'admin',
  }, {
    email: 'team1@mojokertokota.go.id',
    password: 'Team@123'
  }, {
    email: 'team2@mojokertokota.go.id',
    password: 'Team@123'
  }, {
    email: 'team3@mojokertokota.go.id',
    password: 'Team@123'
  }, {
    email: 'team4@mojokertokota.go.id',
    password: 'Team@123'
  }, {
    email: 'team5@mojokertokota.go.id',
    password: 'Team@123'
  }, {
    email: 'team6@mojokertokota.go.id',
    password: 'Team@123'
  }, {
    email: 'team7@mojokertokota.go.id',
    password: 'Team@123'
  }, {
    email: 'team8@mojokertokota.go.id',
    password: 'Team@123'
  }, {
    email: 'team9@mojokertokota.go.id',
    password: 'Team@123'
  }, {
    email: 'team10@mojokertokota.go.id',
    password: 'Team@123'
  }, {
    email: 'team11@mojokertokota.go.id',
    password: 'Team@123'
  }, {
    email: 'team12@mojokertokota.go.id',
    password: 'Team@123'
  }, {
    email: 'team13@mojokertokota.go.id',
    password: 'Team@123'
  }, {
    email: 'team14@mojokertokota.go.id',
    password: 'Team@123'
  }, {
    email: 'team15@mojokertokota.go.id',
    password: 'Team@123'
  }, {
    email: 'team16@mojokertokota.go.id',
    password: 'Team@123'
  }, {
    email: 'team17@mojokertokota.go.id',
    password: 'Team@123'
  }, {
    email: 'team18@mojokertokota.go.id',
    password: 'Team@123'
  }, {
    email: 'team19@mojokertokota.go.id',
    password: 'Team@123'
  }, {
    email: 'team20@mojokertokota.go.id',
    password: 'Team@123'
  }
]
// export default data
export const users = Promise.all(data.map(async (item) => ({
  ...item,
  password: await hashPassword(item.password),
})))