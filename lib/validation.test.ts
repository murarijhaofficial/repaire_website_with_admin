import test from "node:test";
import assert from "node:assert/strict";
import {enquirySchema} from "./validation";
const sample={name:"Jane Smith",company:"Sample Office",email:"jane@example.com",phone:"+13075550100",zip:"82801",equipment:"Laser printer",issue:"Recurring paper jams on every print.",businessOnly:true,consent:true,attribution:{gclid:"test"}};
test("valid business request",()=>assert.equal(enquirySchema.safeParse(sample).success,true));
test("refuses consumer requests and missing consent",()=>{assert.equal(enquirySchema.safeParse({...sample,businessOnly:false}).success,false);assert.equal(enquirySchema.safeParse({...sample,consent:false}).success,false)});
test("rejects invalid ZIP/email/phone and unknown fields",()=>{for(const value of [{zip:"xyz"},{email:"bad"},{phone:"111"},{unexpected:"x"}])assert.equal(enquirySchema.safeParse({...sample,...value}).success,false)});

test("accepts formatted phone numbers and rejects text or invalid digit counts", () => {
  for (const phone of ["8562062151", "+1 (856) 206-2151", "+123456789012345"]) {
    assert.equal(enquirySchema.safeParse({ ...sample, phone }).success, true, phone);
  }

  for (const phone of ["8562062151abc", "856+2062151", "++18562062151", "123456789", "+1234567890123456"]) {
    assert.equal(enquirySchema.safeParse({ ...sample, phone }).success, false, phone);
  }
});
