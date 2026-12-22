import {z} from "zod";
const text = (min:number,max:number)=>z.string().trim().min(min).max(max);
export const equipment=["Laser printer","Inkjet printer","Multifunction printer / copier","Thermal printer","Label / barcode printer","Wide-format printer","Other commercial equipment"] as const;
export const enquirySchema=z.object({
name:text(2,100),company:text(2,160),email:z.email().max(254),phone:z.string().trim().regex(/^[+\d(). -]{10,22}$/).refine(x=>x.replace(/\D/g,"").length>=10&&x.replace(/\D/g,"").length<=15),
zip:z.string().regex(/^\d{5}(-\d{4})?$/),equipment:z.enum(equipment),issue:text(10,1500),businessOnly:z.literal(true),consent:z.literal(true),website:z.string().max(100).optional(),token:z.string().max(2048).optional(),
attribution:z.object({gclid:z.string().max(250).optional(),gbraid:z.string().max(250).optional(),wbraid:z.string().max(250).optional(),utm_source:z.string().max(150).optional(),utm_medium:z.string().max(150).optional(),utm_campaign:z.string().max(150).optional(),utm_term:z.string().max(150).optional(),utm_content:z.string().max(150).optional()}).default({})
}).strict();
