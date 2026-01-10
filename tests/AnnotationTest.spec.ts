import {chromium, test} from "@playwright/test"

test.describe("Smoke Test cases",async()=>{
test.skip(({browserName})=> browserName==="chromium")
test("Practice test 1", async({})=>{
    console.log("Starting Practice Test 1");
    console.log("Closing Practice Test 1");
})
test.describe("Hemant Test cases",async()=>{
test("Practice test 2", async({})=>{
    console.log("Starting Practice Test 2");
    console.log("Closing Practice Test 2");
})
})
test("Practice test 3", async({})=>{
    //test.slow(browserName==="chromium");
    console.log("Starting Practice Test 3");
    console.log("Closing Practice Test 3");
})
})
test("Practice test 4", async({})=>{
    test.fail()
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

