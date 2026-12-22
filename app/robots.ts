import {business} from "../lib/business";
import type {MetadataRoute} from "next";
export default function robots():MetadataRoute.Robots{return business.ready?{rules:{userAgent:"*",allow:"/",disallow:["/api/","/thank-you"]},sitemap:business.url+"/sitemap.xml"}:{rules:{userAgent:"*",disallow:"/"}}}
