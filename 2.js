var person={
    name:'arjun',
    city:"vizagg",
    cgpa:8.2
}
console.log(person.city)
console.log(person['name'])

person['college']='RCE'
console.log(person['college'])
person['city']='eluru'
console.log(person)
delete person.cgpa
console.log(person)

for(let keys in person){
    console.log(keys,person[keys])
}