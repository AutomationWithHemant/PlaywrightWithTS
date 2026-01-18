import {chromium, test} from "@playwright/test"

test.beforeAll("practice of beforeAll",async()=>{
    console.log("Executing before all")
})
test("Practice test 1", async({})=>{
    console.log("Starting Practice Test 1");
    console.log("Closing Practice Test 1");
})
/*test.afterEach(async()=>{
    console.log("Executing after each 1");
})

test.afterEach(async()=>{
    console.log("Executing after each 2");
})
test.afterEach(async()=>{
    console.log("Executing after each 3");
})
test.afterEach(async()=>{
    console.log("Executing after each 4");
})*/


test.describe("Hemant Test cases",async()=>{

   /* test.beforeEach("Executing before each",async()=>{
    console.log("Executing BeforeEach block")
})
/*test.afterEach(async()=>{
    console.log("Only made for describe block");
})*/
test("Practice test 2", async({})=>{
    console.log("Starting Practice Test 2");
    console.log("Closing Practice Test 2");
})
//})
test("Practice test 3", async({})=>{
    //test.slow(browserName==="chromium");
    console.log("Starting Practice Test 3");
    console.log("Closing Practice Test 3");
})
test.afterAll("Learning afterAll",async()=>{
     console.log("Executing before all")
})
})
test("Practice test 4", async({})=>{
    console.log("we are learning playwright");
    console.log("Starting Practice Test 4");
    console.log("Closing Practice Test 4");
})
test("Practice test 5", async({})=>{
    console.log("Starting Practice Test 5");
    console.log("Closing Practice Test 5");
})
test("Practice test 6", async({})=>{
    console.log("Starting Practice Test 6");
    console.log("Closing Practice Test 6");
})
